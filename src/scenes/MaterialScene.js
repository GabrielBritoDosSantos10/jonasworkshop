
import Phaser from 'phaser';
import { getCurrentCase } from '../data/CurrentCase.js';

export default class MaterialsScene extends Phaser.Scene {
    constructor() {
        super('MaterialsScene');
    }

    init(data) {
        this.atendimento = data?.atendimento || getCurrentCase();
        this.diagnosisErrors = data?.diagnosisErrors || 0;
    }

    create() {
        if (!this.atendimento) {
            this.scene.start('WorkshopScene');
            return;
        }

        this.questions = this.atendimento.repair.materialQuestions;
        this.currentQuestion = 0;
        this.selectedMaterial = null;
        this.materialAnswers = [];
        this.materialErrors = 0;
        this.confirmed = false;
        this.materialCards = [];
        this.shuffledOptions = [];

        this.createBackground();
        this.createHeader();
        this.createMaterialsPanel();
        this.createDetailsPanel();
        this.createFeedback();
        this.createConfirmButton();

        this.showQuestion();

        this.cameras.main.fadeIn(400, 0, 0, 0);
    }

    // EMBARALHAR ALTERNATIVAS
    shuffleOptions(options) {
        const shuffled = [...options];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Phaser.Math.Between(0, i);

            [shuffled[i], shuffled[j]] = [
                shuffled[j],
                shuffled[i]
            ];
        }

        return shuffled;
    }

    // FUNDO
    createBackground() {
        const bg = this.add.graphics();

        bg.fillStyle(0xF5E8C7);
        bg.fillRect(0, 0, 1280, 720);

        // Parede
        bg.fillStyle(0xEBDDBB);
        bg.fillRect(0, 0, 1280, 690);

        // Linhas decorativas
        bg.lineStyle(2, 0xD2BE96, 0.3);

        for (let x = 0; x < 1280; x += 110) {
            bg.lineBetween(x, 110, x, 690);
        }

        bg.lineStyle(2, 0xD2BE96, 0.35);
        bg.lineBetween(0, 220, 1280, 220);

        // Piso
        bg.fillStyle(0xC9A878);
        bg.fillRect(0, 690, 1280, 30);

        bg.fillStyle(0xA88758);
        bg.fillRect(0, 690, 1280, 4);

        // Detalhes
        this.add.circle(1190, 120, 45, 0xDCCBA8)
            .setAlpha(0.2);

        this.add.rectangle(
            640, 220, 1150, 2, 0xD2BE96, 0.5
        );
    }

    // CABEÇALHO
    createHeader() {
        const brand = this.add.text(
            50, 30, 'JONAS WORKSHOP', {
                fontFamily: 'Arial',
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#8B6B45',
                letterSpacing: 1
            }
        );

        this.add.rectangle(
            105, 60, 100, 4, 0xE8A45B
        );

        this.add.text(
            640, 35, 'SELEÇÃO DE MATERIAIS', {
                fontFamily: 'Arial',
                fontSize: '31px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        this.add.text(
            640, 78,
            `Materiais para: ${this.atendimento.repair.name}`,
            {
                fontFamily: 'Arial',
                fontSize: '15px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        // Etapas
        const steps = [
            'RECEPÇÃO',
            'DIAGNÓSTICO',
            'MATERIAIS'
        ];

        steps.forEach((step, index) => {
            const x = 890 + index * 130;
            const active = index === 2;

            const circle = this.add.circle(
                x, 112, 7,
                active ? 0x5C8D45 : 0xBBA98A
            );

            const label = this.add.text(
                x, 135, step, {
                    fontFamily: 'Arial',
                    fontSize: '10px',
                    fontStyle: 'bold',
                    color: active ? '#477A35' : '#A08A6B'
                }
            ).setOrigin(0.5);

            if (active) {
                circle.setStrokeStyle(3, 0xDCEBCC);
                label.setColor('#344E41');
            }
        });

        this.tweens.add({
            targets: brand,
            alpha: { from: 0, to: 1 },
            duration: 500
        });
    }

    // PAINEL DE MATERIAIS
    createMaterialsPanel() {
        this.questionTitle = this.add.text(
            640, 175, '',
            {
                fontSize: '20px',
                fontStyle: 'bold',
                color: '#3B2B20',
                align: 'center',
                wordWrap: { width: 1100 }
            }
        ).setOrigin(0.5);

        this.questionCounter = this.add.text(
            640, 207, '',
            {
                fontSize: '13px',
                fontStyle: 'bold',
                color: '#8B6B45',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        // Barra de progresso
        this.add.rectangle(
            640, 232, 420, 7, 0xD6C39F
        );

        this.progressBar = this.add.rectangle(
            430, 232, 0, 7, 0x5C8D45
        ).setOrigin(0, 0.5);

        this.materialCards = [];

        const positions = [230, 640, 1050];

        positions.forEach((x, index) => {
            this.createMaterialCard(x, 365, index);
        });
    }

    // ILUSTRAÇÃO DOS MATERIAIS
    createMaterialIcon(x, y, index) {
        const icon = this.add.container(x, y);

        const colors = [
            0x527A5B,
            0xD97742,
            0x6F8FA3
        ];

        const color = colors[index % colors.length];

        if (index === 0) {
            // Ícone de fita
            const roll = this.add.circle(
                0, 0, 25, color
            );

            roll.setStrokeStyle(4, 0x344E41);

            const center = this.add.circle(
                0, 0, 10, 0xF0E3C8
            );

            center.setStrokeStyle(2, 0x344E41);

            const strip = this.add.rectangle(
                20, -15, 17, 9, 0xE8A45B
            );

            strip.setAngle(-35);

            icon.add([roll, center, strip]);
        } else if (index === 1) {
            // Ícone de bateria
            const battery = this.add.rectangle(
                0, 0, 38, 25, color
            );

            battery.setStrokeStyle(3, 0x344E41);

            const tip = this.add.rectangle(
                22, 0, 5, 11, 0x344E41
            );

            const symbol = this.add.text(
                0, 0, '+', {
                    fontSize: '22px',
                    fontStyle: 'bold',
                    color: '#FFFFFF'
                }
            ).setOrigin(0.5);

            icon.add([battery, tip, symbol]);
        } else {
            // Ícone de ferramenta
            const handle = this.add.rectangle(
                0, 10, 12, 35, color
            );

            handle.setStrokeStyle(2, 0x344E41);
            handle.setAngle(35);

            const head = this.add.rectangle(
                0, -10, 32, 10, 0x6F8FA3
            );

            head.setStrokeStyle(2, 0x344E41);

            icon.add([handle, head]);
        }

        return icon;
    }

    // CARDS
    createMaterialCard(x, y, index) {
        const shadow = this.add.rectangle(
            x + 5, y + 7, 360, 220, 0x75542D, 0.16
        );

        const card = this.add.rectangle(
            x, y, 360, 220, 0xFFF8E8
        )
        .setStrokeStyle(2, 0xD0B58A)
        .setInteractive({ useHandCursor: true });

        // Barra superior
        const accent = this.add.rectangle(
            x, y - 105, 350, 7, 0xD6B879
        );

        const illustrationBackground = this.add.circle(
            x, y - 45, 45, 0xF0E3C8
        );

        const icon = this.createMaterialIcon(
            x, y - 45, index
        );

        const title = this.add.text(
            x, y + 35, '',
            {
                fontSize: '19px',
                fontStyle: 'bold',
                color: '#3B2B20',
                align: 'center',
                wordWrap: { width: 300 }
            }
        ).setOrigin(0.5);

        const description = this.add.text(
            x, y + 72, '',
            {
                fontSize: '13px',
                color: '#80674B',
                align: 'center'
            }
        ).setOrigin(0.5);

        const selectedIcon = this.add.circle(
            x + 155, y - 90, 15, 0x5C8D45
        ).setVisible(false);

        const check = this.add.text(
            x + 155, y - 90, '✓',
            {
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5).setVisible(false);

        card.on('pointerover', () => {
            if (
                this.selectedMaterial !== index &&
                !this.confirmed
            ) {
                card.setFillStyle(0xF1E4C9);
                accent.setFillStyle(0xE8A45B);
            }
        });

        card.on('pointerout', () => {
            if (
                this.selectedMaterial !== index &&
                !this.confirmed
            ) {
                card.setFillStyle(0xFFF8E8);
                accent.setFillStyle(0xD6B879);
            }
        });

        card.on('pointerdown', () => {
            if (!this.confirmed) {
                this.selectMaterial(index);
            }
        });

        this.materialCards.push({
            card,
            shadow,
            accent,
            title,
            description,
            illustrationBackground,
            icon,
            selectedIcon,
            check
        });
    }

    // PAINEL DE INFORMAÇÕES
    createDetailsPanel() {
        this.add.text(
            640, 505,
            'INFORMAÇÕES DO MATERIAL',
            {
                fontSize: '18px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        // Fundo e sombra
        this.add.rectangle(
            645, 590, 1160, 125, 0x75542D, 0.12
        );

        this.add.rectangle(
            640, 585, 1160, 125, 0xFFF8E8
        ).setStrokeStyle(2, 0xD0B58A);

        // Detalhe lateral
        this.add.rectangle(
            68, 585, 8, 115, 0xD6B879
        );

        this.detailName = this.add.text(
            640, 550,
            'Nenhum material selecionado',
            {
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#477A35'
            }
        ).setOrigin(0.5);

        this.detailDescription = this.add.text(
            640, 605,
            'Selecione uma alternativa para consultar sua explicação.',
            {
                fontSize: '14px',
                color: '#3B2B20',
                align: 'center',
                wordWrap: { width: 950 }
            }
        ).setOrigin(0.5);
    }

    // FEEDBACK
    createFeedback() {
        this.feedbackBackground = this.add.rectangle(
            390, 655, 650, 42, 0xE5D2AD
        ).setStrokeStyle(1, 0xD0B58A);

        this.feedbackText = this.add.text(
            390, 655,
            'Escolha uma alternativa para continuar.',
            {
                fontSize: '13px',
                color: '#80674B',
                align: 'center',
                wordWrap: { width: 610 }
            }
        ).setOrigin(0.5);
    }

    // BOTÃO
    createConfirmButton() {
        this.confirmButtonShadow = this.add.rectangle(
            1033, 660, 306, 56, 0x344E41, 0.2
        );

        this.confirmButton = this.add.rectangle(
            1030, 655, 300, 52, 0x5C8D45
        )
        .setStrokeStyle(2, 0x3B5F2B)
        .setInteractive({ useHandCursor: true });

        this.confirmLabel = this.add.text(
            1030, 655,
            'CONFIRMAR ESCOLHA',
            {
                fontSize: '16px',
                fontStyle: 'bold',
                color: '#FFFFFF',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        this.confirmButton.on('pointerover', () => {
            if (!this.confirmed) {
                this.confirmButton.setFillStyle(0x729F57);
            }
        });

        this.confirmButton.on('pointerout', () => {
            if (!this.confirmed) {
                this.confirmButton.setFillStyle(0x5C8D45);
            }
        });

        this.confirmButton.on('pointerdown', () => {
            this.confirmAnswer();
        });
    }

    // MOSTRAR PERGUNTA
    showQuestion() {
        const question = this.questions[this.currentQuestion];

        this.selectedMaterial = null;
        this.confirmed = false;

        // Embaralha as alternativas desta pergunta
        this.shuffledOptions = this.shuffleOptions(
            question.options
        );

        this.questionTitle.setText(question.question);

        this.questionCounter.setText(
            `PERGUNTA ${this.currentQuestion + 1} DE ${this.questions.length}`
        );

        // Progresso
        const progress = (
            (this.currentQuestion + 1) / this.questions.length
        );

        this.tweens.add({
            targets: this.progressBar,
            width: 420 * progress,
            duration: 400,
            ease: 'Sine.easeOut'
        });

        this.detailName.setText('Nenhum material selecionado');

        this.detailDescription.setText(
            'Selecione uma alternativa para consultar sua explicação.'
        );

        this.materialCards.forEach((card, index) => {
            // Agora utiliza a lista embaralhada
            const option = this.shuffledOptions[index];

            card.card.setVisible(true);
            card.card.setFillStyle(0xFFF8E8);
            card.card.setStrokeStyle(2, 0xD0B58A);
            card.card.setScale(1);

            card.accent.setFillStyle(0xD6B879);

            card.title.setText(option.name);
            card.description.setText('Clique para selecionar');

            card.selectedIcon.setVisible(false);
            card.check.setVisible(false);

            card.title.setVisible(true);
            card.description.setVisible(true);
            card.illustrationBackground.setVisible(true);
            card.icon.setVisible(true);

            card.card.setInteractive({
                useHandCursor: true
            });
        });

        this.feedbackText.setText(
            'Escolha o material mais adequado para a pergunta.'
        );

        this.feedbackText.setColor('#80674B');
        this.feedbackBackground.setFillStyle(0xE5D2AD);

        this.confirmButton.setInteractive({
            useHandCursor: true
        });

        this.confirmButton.setFillStyle(0x5C8D45);
        this.confirmLabel.setText('CONFIRMAR ESCOLHA');

        this.confirmButtonShadow.setVisible(true);

        // Entrada suave dos cards
        this.materialCards.forEach((card, index) => {
            card.card.setAlpha(0);
            card.card.y = 380;

            this.tweens.add({
                targets: card.card,
                alpha: 1,
                y: 365,
                duration: 350,
                delay: index * 100,
                ease: 'Back.easeOut'
            });
        });
    }

    // SELECIONAR MATERIAL
    selectMaterial(index) {
        if (this.confirmed) return;

        this.selectedMaterial = index;

        // Busca a alternativa na ordem embaralhada
        const option = this.shuffledOptions[index];

        this.materialCards.forEach((card, i) => {
            const selected = i === index;

            card.card.setFillStyle(
                selected ? 0xDCEBCC : 0xFFF8E8
            );

            card.card.setStrokeStyle(
                selected ? 3 : 2,
                selected ? 0x5C8D45 : 0xD0B58A
            );

            card.accent.setFillStyle(
                selected ? 0x5C8D45 : 0xD6B879
            );

            card.selectedIcon.setVisible(selected);
            card.check.setVisible(selected);
        });

        this.detailName.setText(option.name);

        this.detailDescription.setText(
            'Material selecionado. Confirme sua resposta para verificar.'
        );

        this.feedbackText.setText(
            `${option.name} selecionado.`
        );

        this.feedbackText.setColor('#477A35');
        this.feedbackBackground.setFillStyle(0xDCEBCC);
    }

    // ATUALIZAR FEEDBACK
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

    // CONFIRMAR RESPOSTA
    confirmAnswer() {
        if (this.confirmed) return;

        if (this.selectedMaterial === null) {
            this.showFeedback(
                'Selecione um material antes de confirmar.',
                '#B44A3A',
                0xF2D8C8
            );
            return;
        }

        const question = this.questions[this.currentQuestion];

        // Confere utilizando a mesma ordem embaralhada
        const selectedOption = this.shuffledOptions[
            this.selectedMaterial
        ];

        const correct =
            selectedOption.id === question.correctMaterialId;

        if (!correct) {
            this.materialErrors++;

            this.showFeedback(
                'Resposta incorreta! Tente novamente.',
                '#B44A3A',
                0xF2D8C8
            );

            this.detailName.setText('Resposta incorreta');

            this.detailDescription.setText(
                'Revise as alternativas e tente novamente.'
            );

            this.cameras.main.shake(150, 0.002);

            return;
        }

        this.confirmed = true;

        this.materialAnswers.push({
            question: question.question,
            material: selectedOption
        });

        this.showFeedback(
            'Resposta correta! Muito bem!',
            '#477A35',
            0xDCEBCC
        );

        this.detailName.setText('Resposta correta!');

        this.detailDescription.setText(
            question.explanation
        );

        this.confirmButton.disableInteractive();
        this.confirmButton.setFillStyle(0x477A35);
        this.confirmLabel.setText('RESPOSTA CONFIRMADA');

        this.time.delayedCall(1400, () => {
            this.currentQuestion++;

            if (this.currentQuestion < this.questions.length) {
                this.showQuestion();
            } else {
                this.finishMaterials();
            }
        });
    }

    // FINALIZAÇÃO
    finishMaterials() {
        this.showFeedback(
            'Excelente! Você concluiu a seleção de materiais.',
            '#477A35',
            0xDCEBCC
        );

        this.confirmLabel.setText('MATERIAIS CONFIRMADOS');
        this.confirmButton.disableInteractive();

        this.time.delayedCall(1200, () => {
            this.scene.start('RepairGameScene', {
                atendimento: this.atendimento,
                materialAnswers: this.materialAnswers,
                diagnosisErrors: this.diagnosisErrors,
                materialErrors: this.materialErrors
            });
        });
    }
}
