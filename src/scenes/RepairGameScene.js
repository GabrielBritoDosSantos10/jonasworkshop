
import Phaser from 'phaser';
import { getCurrentCase } from '../data/CurrentCase.js';

export default class RepairGameScene extends Phaser.Scene {
    constructor() {
        super('RepairGameScene');
    }

    init(data) {
        this.atendimento = data?.atendimento || getCurrentCase();
        this.materialAnswers = data?.materialAnswers || [];

        this.diagnosisErrors = data?.diagnosisErrors || 0;
        this.materialErrors = data?.materialErrors || 0;
    }

    create() {
        if (!this.atendimento) {
            this.scene.start('WorkshopScene');
            return;
        }

        this.progress = 0;
        this.totalSteps = 3;
        this.repairErrors = 0;
        this.repairCompleted = false;
        this.isAnimatingProgress = false;

        this.component = this.atendimento.component;

        this.componentNames = {
            screen: 'TELA DO APARELHO',
            battery: 'BATERIA DO APARELHO',
            charging_port: 'CONECTOR DE CARGA'
        };

        this.createBackground();
        this.createHeader();
        this.createInstructions();
        this.createDamagedComponent();
        this.createProgressBar();
        this.createFeedback();
        this.createInteractionPoints();
        this.createBackHint();

        this.cameras.main.fadeIn(400, 0, 0, 0);
    }

    // FUNDO
    createBackground() {
        const bg = this.add.graphics();

        // Parede
        bg.fillStyle(0xEBDDBB);
        bg.fillRect(0, 0, 1280, 690);

        // Área principal
        bg.fillStyle(0xF5E8C7);
        bg.fillRect(0, 220, 1280, 470);

        // Detalhes da parede
        bg.lineStyle(2, 0xD2BE96, 0.3);

        for (let x = 80; x < 1280; x += 140) {
            bg.lineBetween(x, 0, x, 220);
        }

        bg.lineStyle(2, 0xD2BE96, 0.5);
        bg.lineBetween(0, 220, 1280, 220);

        // Piso
        bg.fillStyle(0xC9A878);
        bg.fillRect(0, 690, 1280, 30);

        bg.fillStyle(0xA88758);
        bg.fillRect(0, 690, 1280, 4);

        // Bancada de trabalho
        this.add.rectangle(
            640, 420, 780, 330, 0xE8D8B8, 0.35
        ).setStrokeStyle(2, 0xD0B58A, 0.5);

        this.add.ellipse(
            640, 510, 390, 55, 0x8B6B45, 0.12
        );

        // Luz de destaque
        this.add.circle(640, 405, 190, 0xFFFFFF)
            .setAlpha(0.12);

        // Detalhes decorativos
        this.add.circle(1190, 120, 45, 0xDCCBA8)
            .setAlpha(0.2);
    }

    // CABEÇALHO
    createHeader() {
        this.add.text(
            50, 30, 'JONAS WORKSHOP', {
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#8B6B45',
                letterSpacing: 1
            }
        );

        this.add.rectangle(
            105, 59, 100, 4, 0xE8A45B
        );

        this.add.text(
            640, 35, 'REPARO DO APARELHO', {
                fontSize: '32px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        this.add.text(
            640, 78,
            'Realize as etapas para concluir o reparo', {
                fontSize: '15px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        // Indicador das etapas
        const steps = [
            'RECEPÇÃO',
            'DIAGNÓSTICO',
            'MATERIAIS',
            'REPARO'
        ];

        steps.forEach((step, index) => {
            const x = 820 + index * 125;
            const active = index === 3;

            this.add.circle(
                x, 115, 6,
                active ? 0x5C8D45 : 0xBBA98A
            );

            this.add.text(
                x, 135, step, {
                    fontSize: '10px',
                    fontStyle: 'bold',
                    color: active ? '#477A35' : '#A08A6B'
                }
            ).setOrigin(0.5);
        });
    }

    // INSTRUÇÕES
    createInstructions() {
        // Sombra
        this.add.rectangle(
            644, 165, 854, 59, 0x75542D, 0.12
        );

        this.add.rectangle(
            640, 160, 850, 55, 0xFFF8E8
        ).setStrokeStyle(2, 0xD0B58A);

        this.add.circle(
            245, 160, 13, 0xE8A45B
        );

        this.add.text(
            245, 160, '!', {
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5);

        this.add.text(
            665, 160,
            'Clique ou toque nos pontos destacados na sequência.', {
                fontSize: '16px',
                color: '#3B2B20',
                fontStyle: 'bold',
                align: 'center'
            }
        ).setOrigin(0.5);
    }

    // COMPONENTE DANIFICADO
    createDamagedComponent() {
        this.add.text(
            640, 245, 'COMPONENTE DANIFICADO', {
                fontSize: '19px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        // Sombra do componente
        this.add.ellipse(
            640, 520, 370, 42, 0x000000
        ).setAlpha(0.13);

        if (this.component === 'screen') {
            this.drawScreen();
        } else if (this.component === 'battery') {
            this.drawBattery();
        } else if (this.component === 'charging_port') {
            this.drawChargingPort();
        }

        this.add.text(
            640, 530,
            this.componentNames[this.component] || 'COMPONENTE', {
                fontSize: '15px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        this.add.text(
            640, 552,
            'Interaja com os pontos indicados', {
                fontSize: '12px',
                color: '#80674B'
            }
        ).setOrigin(0.5);
    }

    // DESENHO DA TELA
    drawScreen() {
        const screen = this.add.graphics();

        // Estrutura do aparelho
        screen.fillStyle(0x343B40);
        screen.fillRoundedRect(535, 285, 210, 235, 22);

        screen.lineStyle(4, 0x65747C);
        screen.strokeRoundedRect(535, 285, 210, 235, 22);

        // Tela
        screen.fillStyle(0xB9C9CE);
        screen.fillRoundedRect(550, 305, 180, 195, 10);

        // Reflexo
        screen.fillStyle(0xD9E4EA);
        screen.fillTriangle(550, 305, 680, 305, 550, 430);

        // Câmera frontal
        screen.fillStyle(0x65747C);
        screen.fillCircle(640, 294, 4);

        // Marcas de dano
        screen.lineStyle(3, 0xB44A3A);

        screen.beginPath();
        screen.moveTo(625, 330);
        screen.lineTo(645, 370);
        screen.lineTo(620, 395);
        screen.lineTo(650, 425);
        screen.strokePath();

        screen.beginPath();
        screen.moveTo(645, 370);
        screen.lineTo(680, 355);
        screen.lineTo(700, 375);
        screen.strokePath();

        screen.beginPath();
        screen.moveTo(620, 395);
        screen.lineTo(590, 415);
        screen.lineTo(600, 450);
        screen.strokePath();
    }

    // DESENHO DA BATERIA
    drawBattery() {
        const battery = this.add.graphics();

        // Corpo externo
        battery.fillStyle(0x343B40);
        battery.fillRoundedRect(490, 305, 300, 205, 20);

        battery.lineStyle(4, 0x65747C);
        battery.strokeRoundedRect(490, 305, 300, 205, 20);

        // Terminal
        battery.fillStyle(0x65747C);
        battery.fillRoundedRect(600, 288, 80, 20, 5);

        // Parte interna
        battery.fillStyle(0xD9E4EA);
        battery.fillRoundedRect(510, 325, 260, 165, 12);

        battery.fillStyle(0xB9C9CE);
        battery.fillRoundedRect(530, 345, 220, 120, 8);

        // Símbolo da bateria
        battery.lineStyle(5, 0x65747C);
        battery.strokeRect(605, 370, 70, 55);

        battery.fillStyle(0x65747C);
        battery.fillRect(675, 385, 10, 25);
        battery.fillRect(635, 380, 10, 35);
        battery.fillRect(622, 392, 35, 10);

        // Marcas de dano
        battery.lineStyle(3, 0xB44A3A);

        battery.beginPath();
        battery.moveTo(545, 350);
        battery.lineTo(570, 375);
        battery.lineTo(555, 400);
        battery.strokePath();

        battery.beginPath();
        battery.moveTo(730, 420);
        battery.lineTo(710, 445);
        battery.lineTo(735, 465);
        battery.strokePath();
    }

    // DESENHO DO CONECTOR
    drawChargingPort() {
        const port = this.add.graphics();

        // Estrutura do módulo
        port.fillStyle(0x343B40);
        port.fillRoundedRect(485, 330, 310, 145, 18);

        port.lineStyle(4, 0x65747C);
        port.strokeRoundedRect(485, 330, 310, 145, 18);

        // Placa interna
        port.fillStyle(0xB9C9CE);
        port.fillRoundedRect(510, 350, 260, 105, 10);

        // Conector central
        port.fillStyle(0x343B40);
        port.fillRoundedRect(585, 380, 110, 42, 12);

        port.lineStyle(3, 0xD9B45A);
        port.strokeRoundedRect(585, 380, 110, 42, 12);

        // Contatos
        port.fillStyle(0xD9B45A);

        for (let i = 0; i < 5; i++) {
            port.fillRoundedRect(
                602 + i * 17, 391, 9, 20, 3
            );
        }

        // Marcas de dano
        port.lineStyle(3, 0xB44A3A);

        port.beginPath();
        port.moveTo(540, 365);
        port.lineTo(555, 380);
        port.lineTo(545, 395);
        port.strokePath();

        port.beginPath();
        port.moveTo(735, 420);
        port.lineTo(720, 435);
        port.lineTo(740, 445);
        port.strokePath();
    }

    // POSIÇÕES DOS PONTOS
    getInteractionPositions() {
        const positions = {
            screen: [
                { x: 575, y: 355 },
                { x: 640, y: 395 },
                { x: 705, y: 450 }
            ],

            battery: [
                { x: 545, y: 350 },
                { x: 640, y: 395 },
                { x: 730, y: 445 }
            ],

            charging_port: [
                { x: 550, y: 390 },
                { x: 640, y: 390 },
                { x: 730, y: 390 }
            ]
        };

        return positions[this.component] || positions.battery;
    }

    // PONTOS INTERATIVOS
    createInteractionPoints() {
        const positions = this.getInteractionPositions();

        this.interactionPoints = [];

        positions.forEach((position, index) => {
            // Brilho externo
            const glow = this.add.circle(
                position.x,
                position.y,
                30,
                0xE7B84B
            ).setAlpha(0.2);

            // Ponto clicável
            const circle = this.add.circle(
                position.x,
                position.y,
                22,
                0xE7B84B
            )
            .setStrokeStyle(3, 0x9A7130)
            .setInteractive({ useHandCursor: true });

            const number = this.add.text(
                position.x,
                position.y,
                String(index + 1), {
                    fontSize: '17px',
                    fontStyle: 'bold',
                    color: '#3B2B20'
                }
            ).setOrigin(0.5);

            circle.on('pointerover', () => {
                if (
                    index === this.progress &&
                    !this.repairCompleted &&
                    !this.isAnimatingProgress
                ) {
                    circle.setFillStyle(0xF5D47A);
                    circle.setScale(1.12);
                }
            });

            circle.on('pointerout', () => {
                if (
                    index === this.progress &&
                    !this.repairCompleted
                ) {
                    circle.setFillStyle(0xE7B84B);
                    circle.setScale(1);
                }
            });

            circle.on('pointerdown', () => {
                this.handleInteraction(index);
            });

            this.interactionPoints.push({
                circle,
                number,
                glow
            });
        });

        this.highlightCurrentPoint();
    }

    // INTERAÇÃO COM OS PONTOS
    handleInteraction(index) {
        if (
            this.repairCompleted ||
            this.isAnimatingProgress
        ) return;

        // Verifica a sequência
        if (index !== this.progress) {
            this.repairErrors++;

            this.feedbackText.setText(
                'Sequência incorreta! Observe o próximo ponto indicado.'
            );

            this.feedbackText.setColor('#B44A3A');

            this.feedbackBackground.setFillStyle(0xF8E1D9);
            this.feedbackBackground.setStrokeStyle(2, 0xB44A3A);

            const wrongPoint = this.interactionPoints[index];
            const originalX = wrongPoint.circle.x;

            this.tweens.add({
                targets: wrongPoint.circle,
                x: originalX - 7,
                duration: 45,
                yoyo: true,
                repeat: 3,
                onComplete: () => {
                    wrongPoint.circle.x = originalX;
                }
            });

            this.cameras.main.shake(180, 0.003);

            return;
        }

        this.isAnimatingProgress = true;

        this.progress++;

        const point = this.interactionPoints[index];

        this.tweens.killTweensOf(point.circle);
        this.tweens.killTweensOf(point.glow);

        point.circle.disableInteractive();

        point.circle.setFillStyle(0x5C8D45);
        point.circle.setStrokeStyle(3, 0x3B5F2B);
        point.circle.setScale(1);

        point.glow.setFillStyle(0x5C8D45);
        point.glow.setAlpha(0.15);

        point.number.setText('✓');
        point.number.setColor('#FFFFFF');

        this.feedbackText.setColor('#477A35');
        this.feedbackBackground.setFillStyle(0xE4F0DC);
        this.feedbackBackground.setStrokeStyle(2, 0x5C8D45);

        // Animação de confirmação
        this.tweens.add({
            targets: point.circle,
            scaleX: 1.25,
            scaleY: 1.25,
            duration: 150,
            yoyo: true
        });

        if (this.progress === this.totalSteps) {
            this.feedbackText.setText(
                'Excelente! Finalizando o reparo...'
            );

            this.updateProgressBar(() => {
                this.isAnimatingProgress = false;
                this.completeRepair();
            });
        } else {
            this.feedbackText.setText(
                'Muito bem! Etapa concluída. Continue para a próxima.'
            );

            this.updateProgressBar(() => {
                this.isAnimatingProgress = false;
                this.highlightCurrentPoint();
            });
        }
    }

    // DESTAQUE DO PRÓXIMO PONTO
    highlightCurrentPoint() {
        if (this.progress >= this.totalSteps) return;

        const point = this.interactionPoints[this.progress];

        this.tweens.killTweensOf(point.circle);
        this.tweens.killTweensOf(point.glow);

        this.tweens.add({
            targets: point.circle,
            scaleX: 1.2,
            scaleY: 1.2,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.tweens.add({
            targets: point.glow,
            alpha: { from: 0.15, to: 0.55 },
            scale: { from: 0.9, to: 1.2 },
            duration: 650,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    // BARRA DE PROGRESSO
    createProgressBar() {
        this.add.text(
            640, 620, 'PROGRESSO DO REPARO', {
                fontSize: '15px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        this.progressBackground = this.add.rectangle(
            640, 652, 500, 20, 0xD0B58A
        ).setStrokeStyle(2, 0xA88758);

        this.progressFill = this.add.rectangle(
            393, 652, 0, 12, 0x5C8D45
        ).setOrigin(0, 0.5);

        this.progressText = this.add.text(
            640, 679, '0%', {
                fontSize: '14px',
                fontStyle: 'bold',
                color: '#3B2B20'
            }
        ).setOrigin(0.5);
    }

    updateProgressBar(onComplete = null) {
        const percentage = this.progress / this.totalSteps;

        this.tweens.add({
            targets: this.progressFill,
            width: 494 * percentage,
            duration: 500,
            ease: 'Sine.easeOut',
            onComplete: () => {
                if (onComplete) {
                    onComplete();
                }
            }
        });

        this.progressText.setText(
            `${Math.round(percentage * 100)}%`
        );
    }

    // FEEDBACK
    createFeedback() {
        this.feedbackBackground = this.add.rectangle(
            640, 585, 850, 38, 0xFFF8E8
        )
        .setStrokeStyle(2, 0xD0B58A)
        .setAlpha(0.98);

        this.feedbackText = this.add.text(
            640, 585,
            'Clique ou toque no primeiro ponto para começar.', {
                fontSize: '14px',
                fontStyle: 'bold',
                color: '#80674B',
                align: 'center',
                wordWrap: { width: 800 }
            }
        ).setOrigin(0.5);
    }

    // REPARO CONCLUÍDO
    completeRepair() {
        this.repairCompleted = true;

        this.feedbackText.setText(
            'REPARO CONCLUÍDO COM SUCESSO!'
        );

        this.feedbackText.setColor('#477A35');

        this.feedbackBackground.setFillStyle(0xE4F0DC);
        this.feedbackBackground.setStrokeStyle(2, 0x5C8D45);

        this.progressText.setText('100%');

        // Para as animações dos pontos
        this.interactionPoints.forEach(point => {
            this.tweens.killTweensOf(point.circle);
            this.tweens.killTweensOf(point.glow);
        });

        // Escurece o cenário
        const overlay = this.add.rectangle(
            640, 360, 1280, 720, 0x000000
        ).setAlpha(0).setDepth(10);

        const panel = this.add.rectangle(
            640, 360, 500, 250, 0xFFF8E8
        )
        .setStrokeStyle(4, 0x5C8D45)
        .setDepth(11)
        .setAlpha(0);

        // Ícone de sucesso
        const successCircle = this.add.circle(
            640, 275, 28, 0x5C8D45
        ).setDepth(12).setAlpha(0);

        const successCheck = this.add.text(
            640, 275, '✓', {
                fontSize: '34px',
                fontStyle: 'bold',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5).setDepth(13).setAlpha(0);

        const title = this.add.text(
            640, 325, 'REPARO CONCLUÍDO!', {
                fontSize: '28px',
                fontStyle: 'bold',
                color: '#477A35'
            }
        ).setOrigin(0.5).setDepth(12).setAlpha(0);

        const description = this.add.text(
            640, 375,
            'O componente foi reparado com sucesso.', {
                fontSize: '16px',
                color: '#3B2B20',
                align: 'center'
            }
        ).setOrigin(0.5).setDepth(12).setAlpha(0);

        const button = this.add.rectangle(
            640, 440, 240, 48, 0x5C8D45
        )
        .setInteractive({ useHandCursor: true })
        .setDepth(12)
        .setAlpha(0);

        const buttonText = this.add.text(
            640, 440, 'CONTINUAR', {
                fontSize: '16px',
                fontStyle: 'bold',
                color: '#FFFFFF'
            }
        ).setOrigin(0.5).setDepth(13).setAlpha(0);

        button.on('pointerover', () => {
            button.setFillStyle(0x729F57);
        });

        button.on('pointerout', () => {
            button.setFillStyle(0x5C8D45);
        });

        button.on('pointerdown', () => {
            button.disableInteractive();

            this.cameras.main.fadeOut(400, 0, 0, 0);

            this.cameras.main.once(
                'camerafadeoutcomplete',
                () => {
                    this.scene.start('FinalTestScene', {
                        atendimento: this.atendimento,
                        materialAnswers: this.materialAnswers,

                        diagnosisErrors: this.diagnosisErrors,
                        materialErrors: this.materialErrors,
                        repairErrors: this.repairErrors
                    });
                }
            );
        });

        // Entrada suave do painel
        this.tweens.add({
            targets: overlay,
            alpha: 0.55,
            duration: 250
        });

        this.tweens.add({
            targets: [
                panel,
                successCircle,
                successCheck,
                title,
                description,
                button,
                buttonText
            ],
            alpha: 1,
            duration: 400,
            ease: 'Sine.easeOut'
        });

        this.tweens.add({
            targets: panel,
            scale: { from: 0.9, to: 1 },
            duration: 400,
            ease: 'Back.easeOut'
        });
    }

    // RODAPÉ
    createBackHint() {
        this.add.text(
            50, 680,
            'JONAS WORKSHOP  •  ÁREA DE REPARO', {
                fontSize: '10px',
                color: '#80674B',
                letterSpacing: 1
            }
        );
    }
}
