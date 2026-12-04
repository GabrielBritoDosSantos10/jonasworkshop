
import Phaser from 'phaser';
import { getCurrentCase } from '../data/CurrentCase.js';

export default class FinalTestScene extends Phaser.Scene {
    constructor() {
        super('FinalTestScene');
    }

    init(data) {
        this.atendimento = data?.atendimento || getCurrentCase();
        this.materialAnswers = data?.materialAnswers || [];

        this.diagnosisErrors = data?.diagnosisErrors || 0;
        this.materialErrors = data?.materialErrors || 0;
        this.repairErrors = data?.repairErrors || 0;
    }

    create() {
        if (!this.atendimento) {
            this.scene.start('WorkshopScene');
            return;
        }

        this.testCompleted = false;
        this.testing = false;
        this.disposalCompleted = false;
        this.disposalErrors = 0;

        this.component = this.atendimento.component;
        this.device = this.atendimento.device;

        this.componentInfo = {
            screen: {
                name: 'Tela',
                description: 'Tela substituída',
                disposal: 'Ponto de coleta de eletrônicos',
                explanation: 'Componentes eletrônicos devem ser encaminhados para locais especializados em coleta e reciclagem.'
            },

            battery: {
                name: 'Bateria',
                description: 'Bateria substituída',
                disposal: 'Ponto de coleta de baterias',
                explanation: 'Baterias devem ser encaminhadas a pontos de coleta apropriados, nunca ao lixo comum.'
            },

            charging_port: {
                name: 'Conector de carga',
                description: 'Conector substituído',
                disposal: 'Ponto de coleta de eletrônicos',
                explanation: 'Componentes eletrônicos devem ser destinados a pontos de coleta especializados.'
            }
        };

        this.info = this.componentInfo[this.component];

        this.createBackground();
        this.createHeader();
        this.createTestPanel();
        this.createDisposalPanel();
        this.createFeedback();

        this.cameras.main.fadeIn(400, 0, 0, 0);
    }

    // FUNDO
    createBackground() {
        this.add.rectangle(640, 360, 1280, 720, 0xF5E8C7);
        this.add.rectangle(640, 112, 1280, 224, 0xEBDDBB);

        const graphics = this.add.graphics();

        graphics.lineStyle(2, 0xD2BE96, 0.3);

        for (let x = 80; x < 1280; x += 140) {
            graphics.lineBetween(x, 0, x, 215);
        }

        graphics.lineStyle(2, 0xD2BE96, 0.6);
        graphics.lineBetween(0, 215, 1280, 215);

        this.add.rectangle(
            640, 705, 1280, 30, 0xC9A878
        );

        this.add.rectangle(
            640, 690, 1280, 3, 0xA88758
        );

        this.add.circle(70, 600, 100, 0xFFFFFF)
            .setAlpha(0.08);

        this.add.circle(1200, 280, 130, 0xFFFFFF)
            .setAlpha(0.08);

        this.add.rectangle(
            640, 185, 1150, 2, 0xD2BE96
        ).setAlpha(0.5);
    }

    // CABEÇALHO
    createHeader() {
        this.add.text(50, 30, 'JONAS WORKSHOP', {
            fontSize: '16px',
            fontStyle: 'bold',
            color: '#8B6B45',
            letterSpacing: 1
        });

        this.add.rectangle(
            105, 59, 100, 4, 0xE8A45B
        );

        this.add.text(640, 42, 'CONTROLE DE QUALIDADE', {
            fontSize: '31px',
            fontStyle: 'bold',
            color: '#3B2B20'
        }).setOrigin(0.5);

        this.add.text(
            640, 83,
            'Última etapa: teste do aparelho e descarte responsável',
            {
                fontSize: '15px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        this.add.rectangle(
            640, 145, 230, 34, 0x5C8D45
        ).setStrokeStyle(1, 0x3B5F2B);

        this.add.text(640, 145, 'ETAPA FINAL DO ATENDIMENTO', {
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#FFFFFF'
        }).setOrigin(0.5);

        const steps = [
            'RECEPÇÃO',
            'DIAGNÓSTICO',
            'MATERIAIS',
            'REPARO',
            'TESTE'
        ];

        steps.forEach((step, index) => {
            const x = 810 + index * 105;
            const active = index === 4;

            this.add.circle(
                x, 195, 5,
                active ? 0x5C8D45 : 0xBBA98A
            );

            this.add.text(
                x, 208, step, {
                    fontSize: '9px',
                    fontStyle: 'bold',
                    color: active ? '#477A35' : '#A08A6B'
                }
            ).setOrigin(0.5);
        });
    }

    // PAINÉIS
    createPanel(x, y, width, height) {
        this.add.rectangle(
            x + 4, y + 5, width, height, 0x75542D
        ).setAlpha(0.12);

        this.add.rectangle(
            x, y, width, height, 0xFFF8E8
        ).setStrokeStyle(2, 0xD0B58A);

        this.add.rectangle(
            x, y - height / 2 + 3,
            width - 4, 5, 0xC9A878
        );
    }

    // PAINEL DE TESTE
    createTestPanel() {
        this.createPanel(325, 420, 550, 480);

        this.add.text(325, 242, '01  •  TESTE DO APARELHO', {
            fontSize: '20px',
            fontStyle: 'bold',
            color: '#3B2B20'
        }).setOrigin(0.5);

        this.add.text(325, 270, 'Verifique se o reparo funcionou', {
            fontSize: '14px',
            color: '#80674B'
        }).setOrigin(0.5);

        this.add.text(
            325, 295,
            `${this.device.brand} ${this.device.model}`,
            {
                fontSize: '13px',
                fontStyle: 'bold',
                color: '#8B6B45'
            }
        ).setOrigin(0.5);

        // Aparelho
        this.add.ellipse(
            325, 475, 190, 25, 0x000000
        ).setAlpha(0.12);

        this.phoneBody = this.add.rectangle(
            325, 375, 155, 185, 0x343B40
        ).setStrokeStyle(4, 0x65747C);

        this.phoneScreen = this.add.rectangle(
            325, 375, 137, 165, 0xD9E4EA
        );

        this.add.triangle(
            290, 330, 0, 0, 70, 0, 0, 90, 0xFFFFFF
        ).setAlpha(0.16);

        this.phoneSpeaker = this.add.rectangle(
            325, 295, 35, 4, 0x65747C
        );

        this.phoneHome = this.add.circle(
            325, 455, 5, 0x65747C
        );

        this.drawComponentIndicator();

        this.phoneIcon = this.add.text(
            325, 375, '✓', {
                fontSize: '58px',
                fontStyle: 'bold',
                color: '#5C8D45'
            }
        ).setOrigin(0.5);

        // Elementos da animação de escaneamento
        this.scanLineGlow = this.add.rectangle(
            325, 320, 125, 13, 0x8ACB72, 0.2
        ).setVisible(false);

        this.scanLine = this.add.rectangle(
            325, 320, 115, 3, 0x5C8D45
        ).setVisible(false);

        this.phoneStatus = this.add.text(
            325, 495, 'APARELHO REPARADO', {
                fontSize: '14px',
                fontStyle: 'bold',
                color: '#477A35'
            }
        ).setOrigin(0.5);

        this.add.text(
            325, 530,
            `Componente: ${this.info.name}\nInicie o teste de funcionamento.`,
            {
                fontSize: '14px',
                color: '#80674B',
                align: 'center',
                lineSpacing: 5
            }
        ).setOrigin(0.5);

        this.testBarBackground = this.add.rectangle(
            325, 585, 370, 18, 0xD0B58A
        ).setStrokeStyle(2, 0xA88758);

        this.testBarFill = this.add.rectangle(
            140, 585, 0, 12, 0x5C8D45
        ).setOrigin(0, 0.5);

        this.testStatus = this.add.text(
            325, 610, 'Aguardando início do teste...', {
                fontSize: '13px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        this.createTestButton();
    }

    // INDICADOR DO COMPONENTE
    drawComponentIndicator() {
        const graphics = this.add.graphics();

        if (this.component === 'screen') {
            graphics.lineStyle(4, 0x5C8D45);
            graphics.strokeRoundedRect(275, 325, 100, 100, 8);

            graphics.lineStyle(2, 0xA8C99A);
            graphics.beginPath();
            graphics.moveTo(290, 345);
            graphics.lineTo(360, 405);
            graphics.strokePath();

        } else if (this.component === 'battery') {
            graphics.fillStyle(0x5C8D45);
            graphics.fillRoundedRect(290, 345, 70, 55, 8);

            graphics.fillStyle(0xDCEAD5);
            graphics.fillRoundedRect(300, 355, 50, 35, 5);

            graphics.fillStyle(0x5C8D45);
            graphics.fillRect(360, 365, 6, 15);

        } else if (this.component === 'charging_port') {
            graphics.fillStyle(0x5C8D45);
            graphics.fillRoundedRect(290, 355, 70, 40, 8);

            graphics.lineStyle(3, 0xDCEAD5);
            graphics.strokeRoundedRect(305, 365, 40, 20, 5);
        }
    }

    // BOTÃO DE TESTE
    createTestButton() {
        this.add.rectangle(
            325, 654, 268, 48, 0x3B5F2B
        ).setAlpha(0.15);

        const button = this.add.rectangle(
            325, 650, 260, 42, 0x5C8D45
        )
        .setStrokeStyle(2, 0x3B5F2B)
        .setInteractive({ useHandCursor: true });

        const label = this.add.text(
            325, 650, 'INICIAR TESTE', {
                fontSize: '15px',
                fontStyle: 'bold',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5);

        this.testButton = button;
        this.testButtonLabel = label;

        button.on('pointerover', () => {
            if (!this.testing && !this.testCompleted) {
                button.setFillStyle(0x729F57);
                button.setScale(1.03);
                label.setScale(1.03);
            }
        });

        button.on('pointerout', () => {
            if (!this.testing && !this.testCompleted) {
                button.setFillStyle(0x5C8D45);
                button.setScale(1);
                label.setScale(1);
            }
        });

        button.on('pointerdown', () => {
            if (this.testing || this.testCompleted) return;

            this.startDeviceTest();
        });
    }

    // INICIAR TESTE
    startDeviceTest() {
        this.testing = true;

        this.testButton.disableInteractive();
        this.testButton.setFillStyle(0xA88758);
        this.testButtonLabel.setText('TESTANDO...');

        // Prepara o aparelho para o escaneamento
        this.phoneScreen.setFillStyle(0xDCEAD5);

        this.phoneIcon.setText('◉');
        this.phoneIcon.setColor('#5C8D45');
        this.phoneIcon.setScale(1);

        this.phoneStatus.setText('VERIFICANDO APARELHO');
        this.phoneStatus.setColor('#A88758');

        this.testStatus.setText('Iniciando diagnóstico...');
        this.testStatus.setColor('#80674B');

        this.showFeedback(
            'Teste iniciado! Aguarde a verificação.',
            true
        );

        // Ativa a linha de escaneamento
        this.scanLine.setVisible(true);
        this.scanLineGlow.setVisible(true);

        this.scanLine.y = 320;
        this.scanLineGlow.y = 320;

        // Animação de leitura da tela
        this.scanTween = this.tweens.add({
            targets: [this.scanLine, this.scanLineGlow],
            y: 430,
            duration: 700,
            repeat: 2,
            ease: 'Sine.easeInOut'
        });

        // Indicador pulsante
        this.tweens.add({
            targets: this.phoneIcon,
            scale: { from: 1, to: 1.18 },
            alpha: { from: 1, to: 0.55 },
            duration: 350,
            yoyo: true,
            repeat: 2,
            ease: 'Sine.easeInOut'
        });

        // Etapas da verificação
        this.time.delayedCall(650, () => {
            if (!this.testing) return;

            this.testStatus.setText('Verificando componente...');
            this.phoneStatus.setText('ANÁLISE DO COMPONENTE');
        });

        this.time.delayedCall(1350, () => {
            if (!this.testing) return;

            this.testStatus.setText('Analisando funcionamento...');
            this.phoneStatus.setText('TESTANDO SISTEMA');
        });

        // Barra de progresso
        this.tweens.add({
            targets: this.testBarFill,
            width: 366,
            duration: 2200,
            ease: 'Sine.easeInOut',

            onComplete: () => {
                this.testCompleted = true;
                this.testing = false;

                // Finaliza animações
                if (this.scanTween) {
                    this.scanTween.stop();
                }

                this.tweens.killTweensOf(this.phoneIcon);

                this.scanLine.setVisible(false);
                this.scanLineGlow.setVisible(false);

                this.phoneIcon.setScale(1);
                this.phoneIcon.setAlpha(1);
                this.phoneIcon.setText('✓');
                this.phoneIcon.setColor('#477A35');

                this.testButton.setFillStyle(0x477A35);
                this.testButtonLabel.setText('TESTE CONCLUÍDO');

                this.phoneStatus.setText('FUNCIONAMENTO APROVADO');
                this.phoneStatus.setColor('#477A35');

                this.testStatus.setText(
                    'Verificação concluída com sucesso!'
                );
                this.testStatus.setColor('#477A35');

                this.phoneScreen.setFillStyle(0xDCEAD5);

                this.showFeedback(
                    'Aparelho aprovado! Agora escolha o destino do componente antigo.',
                    true
                );

                this.unlockDisposalPanel();
            }
        });
    }

    // PAINEL DE DESCARTE
    createDisposalPanel() {
        this.createPanel(955, 420, 550, 480);

        this.add.text(955, 242, '02  •  DESCARTE RESPONSÁVEL', {
            fontSize: '20px',
            fontStyle: 'bold',
            color: '#3B2B20'
        }).setOrigin(0.5);

        this.add.text(
            955, 270,
            'Escolha a destinação do componente substituído',
            {
                fontSize: '13px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        this.drawOldComponent();

        this.add.text(
            955, 355,
            this.info.description.toUpperCase(),
            {
                fontSize: '14px',
                fontStyle: 'bold',
                color: '#3B2B20'
            }
        ).setOrigin(0.5);

        this.disposalStatus = this.add.text(
            955, 392,
            'Conclua o teste para liberar as opções.',
            {
                fontSize: '13px',
                color: '#80674B',
                align: 'center',
                wordWrap: { width: 460 }
            }
        ).setOrigin(0.5);

        this.createDisposalOptions();
    }

    // COMPONENTE ANTIGO
    drawOldComponent() {
        const graphics = this.add.graphics();

        if (this.component === 'battery') {
            graphics.fillStyle(0x343B40);
            graphics.fillRoundedRect(910, 285, 90, 55, 8);

            graphics.fillStyle(0xD9E4EA);
            graphics.fillRoundedRect(920, 293, 70, 39, 5);

            graphics.fillStyle(0x65747C);
            graphics.fillRect(1000, 300, 8, 22);

            graphics.lineStyle(3, 0xB44A3A);
            graphics.beginPath();
            graphics.moveTo(940, 297);
            graphics.lineTo(960, 325);
            graphics.strokePath();

        } else if (this.component === 'screen') {
            graphics.fillStyle(0x343B40);
            graphics.fillRoundedRect(910, 280, 90, 65, 8);

            graphics.fillStyle(0xB9C9CE);
            graphics.fillRoundedRect(918, 288, 74, 49, 5);

            graphics.lineStyle(3, 0xB44A3A);
            graphics.beginPath();
            graphics.moveTo(950, 290);
            graphics.lineTo(965, 310);
            graphics.lineTo(950, 330);
            graphics.strokePath();

        } else {
            graphics.fillStyle(0x343B40);
            graphics.fillRoundedRect(910, 290, 90, 50, 8);

            graphics.fillStyle(0xB9C9CE);
            graphics.fillRoundedRect(920, 300, 70, 30, 5);

            graphics.fillStyle(0xB44A3A);
            graphics.fillRoundedRect(945, 306, 20, 18, 4);
        }
    }

    // OPÇÕES DE DESCARTE
    createDisposalOptions() {
        const correctOption = this.info.disposal;

        const options = [
            {
                icon: '♻',
                text: correctOption,
                correct: true
            },
            {
                icon: '✕',
                text: 'Lixo comum',
                correct: false
            },
            {
                icon: '!',
                text: 'Recicláveis comuns',
                correct: false
            }
        ];

        this.disposalOptions = [];

        options.forEach((option, index) => {
            const y = 475 + index * 60;

            const card = this.add.rectangle(
                955, y, 450, 48, 0xEBDDBB
            ).setStrokeStyle(2, 0xD0B58A);

            const icon = this.add.text(
                765, y, option.icon, {
                    fontSize: '23px',
                    fontStyle: 'bold',
                    color: option.correct ? '#477A35' : '#A66B48'
                }
            ).setOrigin(0.5);

            const label = this.add.text(
                970, y, option.text, {
                    fontSize: '14px',
                    fontStyle: 'bold',
                    color: '#3B2B20',
                    align: 'center'
                }
            ).setOrigin(0.5);

            card.setAlpha(0.45);
            icon.setAlpha(0.45);
            label.setAlpha(0.45);

            this.disposalOptions.push({
                card,
                icon,
                label,
                correct: option.correct
            });
        });
    }

    // LIBERAR DESCARTE
    unlockDisposalPanel() {
        this.disposalStatus.setText(
            'Selecione uma opção para continuar:'
        );

        this.disposalStatus.setColor('#3B2B20');

        this.disposalOptions.forEach(option => {
            option.card.setAlpha(1);
            option.icon.setAlpha(1);
            option.label.setAlpha(1);

            option.card.setInteractive({
                useHandCursor: true
            });

            option.card.on('pointerover', () => {
                if (!this.disposalCompleted) {
                    option.card.setFillStyle(0xF5E8C7);
                    option.card.setScale(1.02);
                }
            });

            option.card.on('pointerout', () => {
                if (!this.disposalCompleted) {
                    option.card.setFillStyle(0xEBDDBB);
                    option.card.setScale(1);
                }
            });

            option.card.on('pointerdown', () => {
                this.handleDisposalChoice(option);
            });
        });
    }

    // ESCOLHA DE DESCARTE
    handleDisposalChoice(option) {
        if (!this.testCompleted || this.disposalCompleted) return;

        if (option.correct) {
            this.disposalCompleted = true;

            option.card.disableInteractive();
            option.card.setFillStyle(0xDDEBD5);
            option.card.setStrokeStyle(3, 0x477A35);

            option.icon.setText('✓');
            option.icon.setColor('#477A35');

            option.label.setText('DESTINAÇÃO CORRETA');
            option.label.setColor('#477A35');

            this.disposalOptions.forEach(item => {
                if (item !== option) {
                    item.card.disableInteractive();
                    item.card.setAlpha(0.55);
                    item.icon.setAlpha(0.55);
                    item.label.setAlpha(0.55);
                }
            });

            this.disposalStatus.setText(this.info.explanation);
            this.disposalStatus.setColor('#477A35');

            this.showFeedback(
                'Excelente! Você escolheu a destinação adequada.',
                true
            );

            this.createFinishButton();

        } else {
            this.disposalErrors++;

            option.card.setFillStyle(0xF8E1D9);
            option.card.setStrokeStyle(2, 0xB44A3A);

            this.showFeedback(
                'Essa opção não é adequada. Tente novamente!',
                false
            );

            this.cameras.main.shake(130, 0.002);

            this.time.delayedCall(650, () => {
                if (!this.disposalCompleted) {
                    option.card.setFillStyle(0xEBDDBB);
                    option.card.setStrokeStyle(2, 0xD0B58A);
                }
            });
        }
    }

    // FEEDBACK
    createFeedback() {
        this.feedbackBackground = this.add.rectangle(
            640, 705, 900, 30, 0xFFF8E8
        ).setStrokeStyle(2, 0xD0B58A);

        this.feedbackText = this.add.text(
            640, 705,
            'Realize o teste do aparelho para continuar.',
            {
                fontSize: '13px',
                fontStyle: 'bold',
                color: '#80674B',
                align: 'center'
            }
        ).setOrigin(0.5);
    }

    showFeedback(message, success) {
        this.feedbackText.setText(message);

        if (success) {
            this.feedbackText.setColor('#477A35');
            this.feedbackBackground.setFillStyle(0xE4F0DC);
            this.feedbackBackground.setStrokeStyle(2, 0x5C8D45);
        } else {
            this.feedbackText.setColor('#B44A3A');
            this.feedbackBackground.setFillStyle(0xF8E1D9);
            this.feedbackBackground.setStrokeStyle(2, 0xB44A3A);
        }

        this.tweens.killTweensOf(this.feedbackBackground);

        this.feedbackBackground.setScale(0.98);

        this.tweens.add({
            targets: this.feedbackBackground,
            scale: 1,
            duration: 180,
            ease: 'Back.easeOut'
        });
    }

    // BOTÃO DE FINALIZAÇÃO
    createFinishButton() {
        this.add.rectangle(
            955, 639, 268, 50, 0x3B5F2B
        ).setAlpha(0.15);

        const button = this.add.rectangle(
            955, 635, 260, 44, 0x5C8D45
        )
        .setStrokeStyle(2, 0x3B5F2B)
        .setInteractive({ useHandCursor: true });

        const label = this.add.text(
            955, 635, 'FINALIZAR ATENDIMENTO', {
                fontSize: '14px',
                fontStyle: 'bold',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5);

        button.on('pointerover', () => {
            button.setFillStyle(0x729F57);
            button.setScale(1.03);
            label.setScale(1.03);
        });

        button.on('pointerout', () => {
            button.setFillStyle(0x5C8D45);
            button.setScale(1);
            label.setScale(1);
        });

        button.on('pointerdown', () => {
            button.disableInteractive();

            this.cameras.main.fadeOut(400, 0, 0, 0);

            this.cameras.main.once(
                'camerafadeoutcomplete',
                () => {
                    this.scene.start('CompletionScene', {
                        atendimento: this.atendimento,
                        materialAnswers: this.materialAnswers,

                        diagnosisErrors: this.diagnosisErrors,
                        materialErrors: this.materialErrors,
                        repairErrors: this.repairErrors,
                        disposalErrors: this.disposalErrors,

                        testCompleted: this.testCompleted,
                        disposalCompleted: this.disposalCompleted
                    });
                }
            );
        });
    }
}
