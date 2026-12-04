
import Phaser from 'phaser';
import { getCurrentCase } from '../data/CurrentCase.js';
import { repairs } from '../data/repairs.js';

export default class RepairScene extends Phaser.Scene {
    constructor() {
        super('RepairScene');
    }

    init(data) {
        this.atendimento = data?.atendimento || getCurrentCase();
    }

    create() {
        if (!this.atendimento) {
            this.scene.start('WorkshopScene');
            return;
        }

        this.selectedDiagnosis = null;
        this.optionCards = [];
        this.confirmed = false;
        this.diagnosisErrors = 0;

        this.createBackground();
        this.createHeader();
        this.createPhone();
        this.createProblemPanel();
        this.createDiagnosisPanel();
        this.createFeedback();
        this.createConfirmButton();

        this.cameras.main.fadeIn(400, 0, 0, 0);
    }

    // FUNDO
    createBackground() {
        const bg = this.add.graphics();

        bg.fillStyle(0xF5E8C7);
        bg.fillRect(0, 0, 1280, 720);

        // Parede
        bg.fillStyle(0xEBDDBB);
        bg.fillRect(0, 0, 1280, 650);

        // Detalhes da parede
        bg.lineStyle(2, 0xD2BE96, 0.3);

        for (let x = 0; x < 1280; x += 110) {
            bg.lineBetween(x, 110, x, 650);
        }

        bg.lineStyle(2, 0xD2BE96, 0.35);
        bg.lineBetween(0, 215, 1280, 215);

        // Piso
        bg.fillStyle(0xC9A878);
        bg.fillRect(0, 650, 1280, 70);

        bg.fillStyle(0xA88758);
        bg.fillRect(0, 650, 1280, 5);

        bg.lineStyle(2, 0xA88758, 0.25);

        for (let x = 80; x < 1280; x += 180) {
            bg.lineBetween(x, 655, x, 720);
        }

        // Decoração
        this.add.rectangle(
            640, 110, 1160, 2, 0xD2BE96, 0.5
        );
    }

    // CABEÇALHO
    createHeader() {
        const brand = this.add.text(
            55, 35, 'JONAS WORKSHOP', {
                fontFamily: 'Arial',
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#8B6B45',
                letterSpacing: 1
            }
        );

        this.add.rectangle(
            105, 64, 100, 4, 0xE8A45B
        );

        this.add.text(
            640, 40, 'DIAGNÓSTICO', {
                fontFamily: 'Arial',
                fontSize: '34px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 2
            }
        ).setOrigin(0.5);

        this.add.text(
            640, 82,
            'Analise o aparelho e identifique o problema',
            {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        // Indicador de etapas
        const steps = [
            'RECEPÇÃO',
            'DIAGNÓSTICO',
            'REPARO'
        ];

        steps.forEach((step, index) => {
            const x = 900 + index * 125;
            const active = index === 1;

            const circle = this.add.circle(
                x, 28, 7,
                active ? 0x5C8D45 : 0xBBA98A
            );

            const text = this.add.text(
                x, 48, step, {
                    fontFamily: 'Arial',
                    fontSize: '10px',
                    fontStyle: 'bold',
                    color: active ? '#477A35' : '#A08A6B'
                }
            ).setOrigin(0.5);

            if (active) {
                circle.setStrokeStyle(3, 0xDCEBCC);
                text.setColor('#344E41');
            }
        });

        this.tweens.add({
            targets: brand,
            alpha: { from: 0, to: 1 },
            duration: 500
        });
    }

    // APARELHO
    createPhone() {
        const device = this.atendimento.device;
        const component = this.atendimento.component;

        this.add.text(
            270, 155, 'APARELHO RECEBIDO', {
                fontSize: '19px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        // Fundo do aparelho
        this.add.ellipse(
            270, 535, 200, 30, 0x000000, 0.13
        );

        const phone = this.add.graphics();

        // Sombra da moldura
        phone.fillStyle(0x000000, 0.15);
        phone.fillRoundedRect(190, 190, 170, 345, 25);

        // Moldura externa
        phone.fillStyle(0x252525);
        phone.fillRoundedRect(185, 185, 170, 345, 25);

        phone.lineStyle(3, 0x666666);
        phone.strokeRoundedRect(185, 185, 170, 345, 25);

        // Tela
        phone.fillStyle(0x8B9AA5);
        phone.fillRoundedRect(197, 200, 146, 315, 17);

        phone.fillStyle(0xD9E4EA);
        phone.fillRoundedRect(204, 212, 132, 290, 12);

        // Reflexo da tela
        phone.fillStyle(0xFFFFFF, 0.18);
        phone.fillRoundedRect(211, 220, 24, 260, 8);

        // Defeito da tela
        if (component === 'screen') {
            phone.lineStyle(2, 0x78909C, 0.8);

            phone.beginPath();
            phone.moveTo(280, 215);
            phone.lineTo(258, 270);
            phone.lineTo(287, 288);
            phone.lineTo(265, 340);
            phone.strokePath();

            phone.beginPath();
            phone.moveTo(258, 270);
            phone.lineTo(230, 255);
            phone.strokePath();

            phone.beginPath();
            phone.moveTo(287, 288);
            phone.lineTo(315, 260);
            phone.strokePath();

            phone.beginPath();
            phone.moveTo(265, 340);
            phone.lineTo(235, 375);
            phone.strokePath();

            phone.beginPath();
            phone.moveTo(265, 340);
            phone.lineTo(305, 365);
            phone.strokePath();
        }

        // Defeito da bateria
        if (component === 'battery') {
            phone.fillStyle(0xD97742);
            phone.fillRoundedRect(230, 300, 80, 38, 8);

            phone.fillStyle(0xFFF4D6);
            phone.fillRect(240, 310, 60, 18);

            phone.fillStyle(0xD97742);
            phone.fillRect(300, 315, 8, 8);

            // Símbolo da bateria
            phone.fillStyle(0xFFFFFF);
            phone.fillRect(263, 315, 5, 10);
            phone.fillRect(260, 318, 11, 4);
        }

        // Defeito da entrada
        if (component === 'charging_port') {
            phone.fillStyle(0x444444);
            phone.fillRoundedRect(245, 495, 50, 10, 4);

            phone.lineStyle(3, 0xD97742);
            phone.strokeRoundedRect(238, 487, 64, 25, 7);
        }

        // Alto-falante e câmera
        phone.fillStyle(0x444444);
        phone.fillRoundedRect(245, 191, 50, 5, 3);

        phone.fillStyle(0x555555);
        phone.fillCircle(270, 521, 4);

        this.add.text(
            270, 555,
            device.name || 'Aparelho', {
                fontSize: '18px',
                fontStyle: 'bold',
                color: '#3B2B20'
            }
        ).setOrigin(0.5);

        this.add.text(
            270, 582,
            `${device.brand || ''} ${device.model || ''}`.trim(),
            {
                fontSize: '14px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        // Etiqueta
        this.add.rectangle(
            270, 615, 160, 26, 0xE5D2AD
        ).setStrokeStyle(1, 0xD0B58A);

        this.add.text(
            270, 615, 'EM ANÁLISE', {
                fontSize: '11px',
                fontStyle: 'bold',
                color: '#80674B',
                letterSpacing: 1
            }
        ).setOrigin(0.5);
    }

    // RELATO DO CLIENTE
    createProblemPanel() {
        // Sombra
        this.add.rectangle(
            600, 230, 310, 160, 0x75542D, 0.12
        );

        // Painel
        this.add.rectangle(
            600, 225, 300, 150, 0xFFF8E8
        ).setStrokeStyle(2, 0xD0B58A);

        // Cabeçalho
        this.add.rectangle(
            600, 171, 300, 40, 0xD6B879
        );

        this.add.circle(
            475, 171, 12, 0xB58B50
        );

        this.add.text(
            475, 171, 'i', {
                fontSize: '16px',
                fontStyle: 'bold',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5);

        this.add.text(
            610, 171, 'RELATO DO CLIENTE', {
                fontSize: '16px',
                fontStyle: 'bold',
                color: '#344E41',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        const customer = this.atendimento.customer;
        const repair = this.atendimento.repair;

        const dialogue = customer.dialogue || repair.description;

        this.add.text(
            600, 235,
            `"${dialogue}"`,
            {
                fontSize: '17px',
                color: '#3B2B20',
                align: 'center',
                wordWrap: { width: 255 },
                lineSpacing: 8
            }
        ).setOrigin(0.5);
    }

    // PAINEL DE DIAGNÓSTICO
    createDiagnosisPanel() {
        this.add.text(
            980, 155, 'POSSÍVEIS DIAGNÓSTICOS', {
                fontSize: '19px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        this.add.text(
            980, 185,
            'Selecione a causa mais provável',
            {
                fontSize: '14px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        const correctRepair = this.atendimento.repair;

        const otherRepairs = repairs.filter(
            repair => repair.id !== correctRepair.id
        );

        const shuffledOthers = Phaser.Utils.Array.Shuffle(
            [...otherRepairs]
        );

        const options = [
            correctRepair,
            ...shuffledOthers.slice(0, 2)
        ];

        Phaser.Utils.Array.Shuffle(options);

        this.diagnosisOptions = options;

        options.forEach((repair, index) => {
            this.createOptionCard({
                title: repair.title || repair.name,
                description: repair.description,
                icon: String(index + 1).padStart(2, '0'),
                repairId: repair.id
            }, index);
        });
    }

    // CARDS
    createOptionCard(option, index) {
        const x = 980;
        const y = 270 + index * 100;

        // Sombra
        const shadow = this.add.rectangle(
            x + 4, y + 5, 420, 82, 0x75542D, 0.16
        );

        // Fundo
        const card = this.add.rectangle(
            x, y, 420, 82, 0xFFF8E8
        )
        .setStrokeStyle(2, 0xD0B58A)
        .setInteractive({ useHandCursor: true });

        // Barra lateral
        const accent = this.add.rectangle(
            x - 207, y, 6, 72, 0xD6B879
        );

        // Número
        const number = this.add.circle(
            x - 165, y, 22, 0xE5D2AD
        );

        const numberText = this.add.text(
            x - 165, y,
            option.icon,
            {
                fontSize: '13px',
                fontStyle: 'bold',
                color: '#6D5335'
            }
        ).setOrigin(0.5);

        // Título
        const title = this.add.text(
            x - 125, y - 12,
            option.title,
            {
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#3B2B20',
                wordWrap: { width: 260 }
            }
        ).setOrigin(0, 0.5);

        // Descrição
        const description = this.add.text(
            x - 125, y + 15,
            option.description || '',
            {
                fontSize: '13px',
                color: '#80674B',
                wordWrap: { width: 260 }
            }
        ).setOrigin(0, 0.5);

        // Confirmação visual
        const check = this.add.text(
            x + 175, y,
            '✓',
            {
                fontSize: '24px',
                fontStyle: 'bold',
                color: '#477A35'
            }
        ).setOrigin(0.5).setVisible(false);

        card.on('pointerover', () => {
            if (this.selectedDiagnosis !== index && !this.confirmed) {
                card.setFillStyle(0xF1E4C9);
                accent.setFillStyle(0xE8A45B);
            }
        });

        card.on('pointerout', () => {
            if (this.selectedDiagnosis !== index) {
                card.setFillStyle(0xFFF8E8);
                accent.setFillStyle(0xD6B879);
            }
        });

        card.on('pointerdown', () => {
            if (!this.confirmed) {
                this.selectDiagnosis(index);
            }
        });

        this.optionCards.push({
            card,
            shadow,
            accent,
            number,
            numberText,
            title,
            description,
            check,
            repairId: option.repairId
        });
    }

    // SELEÇÃO
    selectDiagnosis(index) {
        this.selectedDiagnosis = index;

        this.optionCards.forEach((option, i) => {
            const selected = i === index;

            option.card.setFillStyle(
                selected ? 0xDCEBCC : 0xFFF8E8
            );

            option.card.setStrokeStyle(
                selected ? 3 : 2,
                selected ? 0x5C8D45 : 0xD0B58A
            );

            option.accent.setFillStyle(
                selected ? 0x5C8D45 : 0xD6B879
            );

            option.check.setVisible(selected);

            option.number.setFillStyle(
                selected ? 0x5C8D45 : 0xE5D2AD
            );

            option.numberText.setColor(
                selected ? '#FFFFFF' : '#6D5335'
            );
        });

        this.feedbackText.setText(
            'Hipótese selecionada. Confirme para verificar.'
        );

        this.feedbackText.setColor('#477A35');

        this.tweens.add({
            targets: this.optionCards[index].card,
            scaleX: 1.02,
            scaleY: 1.02,
            duration: 100,
            yoyo: true,
            ease: 'Sine.easeInOut'
        });
    }

    // FEEDBACK
    createFeedback() {
        this.feedbackBackground = this.add.rectangle(
            980, 565, 420, 45, 0xE5D2AD
        ).setStrokeStyle(1, 0xD0B58A);

        this.feedbackText = this.add.text(
            980, 565,
            'Escolha uma hipótese de diagnóstico.',
            {
                fontSize: '14px',
                color: '#80674B',
                align: 'center',
                wordWrap: { width: 390 }
            }
        ).setOrigin(0.5);
    }

    // BOTÃO
    createConfirmButton() {
        const button = this.add.rectangle(
            980, 625, 330, 55, 0x5C8D45
        )
        .setStrokeStyle(2, 0x3B5F2B)
        .setInteractive({ useHandCursor: true });

        const label = this.add.text(
            980, 625,
            'CONFIRMAR DIAGNÓSTICO',
            {
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#FFFFFF',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        button.on('pointerover', () => {
            if (!this.confirmed) {
                button.setFillStyle(0x729F57);
            }
        });

        button.on('pointerout', () => {
            if (!this.confirmed) {
                button.setFillStyle(0x5C8D45);
            }
        });

        button.on('pointerdown', () => {
            if (this.selectedDiagnosis === null) {
                this.showFeedback(
                    'Selecione uma hipótese antes de confirmar.',
                    '#B44A3A',
                    0xF2D8C8
                );
                return;
            }

            const selectedOption =
                this.optionCards[this.selectedDiagnosis];

            const correct =
                selectedOption.repairId === this.atendimento.repair.id;

            if (!correct) {
                this.diagnosisErrors++;

                this.showFeedback(
                    'Diagnóstico incorreto! Revise o relato e tente novamente.',
                    '#B44A3A',
                    0xF2D8C8
                );

                this.cameras.main.shake(180, 0.003);
                return;
            }

            this.confirmed = true;
            button.disableInteractive();

            this.showFeedback(
                'Diagnóstico correto! Preparando o reparo...',
                '#477A35',
                0xDCEBCC
            );

            label.setText('DIAGNÓSTICO CONFIRMADO');

            button.setFillStyle(0x477A35);

            this.tweens.add({
                targets: [button, label],
                scaleX: 0.96,
                scaleY: 0.96,
                duration: 100,
                yoyo: true
            });

            this.time.delayedCall(700, () => {
                this.scene.start('MaterialsScene', {
                    atendimento: this.atendimento,
                    diagnosis: this.atendimento.repair,
                    diagnosisErrors: this.diagnosisErrors
                });
            });
        });
    }

    // ATUALIZAÇÃO DO FEEDBACK
    showFeedback(message, color, backgroundColor) {
        this.feedbackText.setText(message);
        this.feedbackText.setColor(color);
        this.feedbackBackground.setFillStyle(backgroundColor);

        this.tweens.add({
            targets: this.feedbackBackground,
            scaleX: 1.02,
            duration: 100,
            yoyo: true
        });
    }
}
