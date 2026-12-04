
import Phaser from 'phaser';

export default class CompletionScene extends Phaser.Scene {
    constructor() {
        super('CompletionScene');
    }

    init(data) {
        this.atendimento = data?.atendimento;

        this.diagnosisErrors = data?.diagnosisErrors || 0;
        this.materialErrors = data?.materialErrors || 0;
        this.repairErrors = data?.repairErrors || 0;
        this.disposalErrors = data?.disposalErrors || 0;

        this.testCompleted = data?.testCompleted || false;
        this.disposalCompleted = data?.disposalCompleted || false;
    }

    create() {
        const calculatePoints = errors =>
            Math.max(0, 20 - errors * 2);

        this.categories = [
            {
                name: 'Diagnóstico',
                points: calculatePoints(this.diagnosisErrors)
            },
            {
                name: 'Escolha dos materiais',
                points: calculatePoints(this.materialErrors)
            },
            {
                name: 'Execução do reparo',
                points: calculatePoints(this.repairErrors)
            },
            {
                name: 'Teste do aparelho',
                points: this.testCompleted ? 20 : 0
            },
            {
                name: 'Descarte responsável',
                points: this.disposalCompleted
                    ? calculatePoints(this.disposalErrors)
                    : 0
            }
        ];

        this.categories.forEach(category => {
            category.max = 20;
        });

        this.score = this.categories.reduce(
            (total, category) => total + category.points,
            0
        );

        this.createBackground();
        this.createHeader();
        this.createResultPanel();
        this.createCategoryPanel();
        this.createPerformanceFeedback();
        this.createScientificPanel();
        this.createButtons();

        this.cameras.main.fadeIn(500, 0, 0, 0);
    }

    // FUNDO
    createBackground() {
        this.add.rectangle(
            640, 360, 1280, 720, 0xF5E8C7
        );

        this.add.rectangle(
            640, 110, 1280, 220, 0xEBDDBB
        );

        const graphics = this.add.graphics();

        graphics.lineStyle(2, 0xD2BE96, 0.3);

        for (let x = 80; x < 1280; x += 140) {
            graphics.lineBetween(x, 0, x, 190);
        }

        graphics.lineStyle(2, 0xD2BE96, 0.5);
        graphics.lineBetween(0, 190, 1280, 190);

        this.add.rectangle(
            640, 705, 1280, 30, 0xC9A878
        );

        this.add.rectangle(
            640, 690, 1280, 3, 0xA88758
        );

        this.add.circle(80, 570, 100, 0xFFFFFF)
            .setAlpha(0.08);

        this.add.circle(1200, 350, 130, 0xFFFFFF)
            .setAlpha(0.08);

        // Detalhes decorativos
        this.add.circle(1150, 110, 45, 0xFFFFFF)
            .setAlpha(0.12);

        this.add.circle(1150, 110, 30, 0xDCCBA8)
            .setAlpha(0.2);
    }

    // CABEÇALHO
    createHeader() {
        this.add.text(50, 25, 'JONAS WORKSHOP', {
            fontSize: '16px',
            fontStyle: 'bold',
            color: '#8B6B45',
            letterSpacing: 1
        });

        this.add.rectangle(
            105, 54, 100, 4, 0xE8A45B
        );

        this.add.text(
            640, 48,
            'ATENDIMENTO CONCLUÍDO!',
            {
                fontSize: '34px',
                fontStyle: 'bold',
                color: '#3B2B20'
            }
        ).setOrigin(0.5);

        this.add.text(
            640, 98,
            'Confira seu desempenho e veja o que você aprendeu.',
            {
                fontSize: '16px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        // Selo de conclusão
        this.add.rectangle(
            640, 150, 280, 36, 0x5C8D45
        )
        .setStrokeStyle(2, 0x3B5F2B);

        this.add.text(
            640, 150,
            '✓  RELATÓRIO FINAL DO ATENDIMENTO',
            {
                fontSize: '13px',
                fontStyle: 'bold',
                color: '#FFFFFF',
                letterSpacing: 0.5
            }
        ).setOrigin(0.5);
    }

    // PAINÉIS
    createPanel(x, y, width, height) {
        // Sombra
        this.add.rectangle(
            x + 4, y + 5, width, height, 0x75542D
        ).setAlpha(0.12);

        // Corpo
        this.add.rectangle(
            x, y, width, height, 0xFFF8E8
        ).setStrokeStyle(2, 0xD0B58A);

        // Detalhe superior
        this.add.rectangle(
            x, y - height / 2 + 3,
            width - 4, 5, 0xC9A878
        );
    }

    // CLASSIFICAÇÃO
    getClassification() {
        if (this.score >= 90) {
            return {
                title: 'EXCELENTE',
                color: '#477A35',
                description: 'Desempenho excepcional!',
                icon: '★'
            };
        }

        if (this.score >= 70) {
            return {
                title: 'MUITO BOM',
                color: '#5C8D45',
                description: 'Você realizou um bom atendimento!',
                icon: '✓'
            };
        }

        if (this.score >= 50) {
            return {
                title: 'BOM',
                color: '#A88758',
                description: 'Você está evoluindo!',
                icon: '◆'
            };
        }

        return {
            title: 'PRECISA MELHORAR',
            color: '#B44A3A',
            description: 'Continue praticando e aprendendo!',
            icon: '!'
        };
    }

    // RESULTADO PRINCIPAL
    createResultPanel() {
        this.createPanel(250, 355, 400, 290);

        const classification = this.getClassification();

        this.add.text(
            250, 205,
            'SUA PONTUAÇÃO',
            {
                fontSize: '20px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        // Círculo externo
        this.add.circle(
            250, 330, 94, 0xEBDDBB
        ).setStrokeStyle(2, 0xD0B58A);

        // Círculo interno
        this.add.circle(
            250, 330, 85, 0xE4F0DC
        ).setStrokeStyle(5, 0x5C8D45);

        // Brilho decorativo
        this.add.circle(
            250, 330, 72, 0xFFFFFF
        ).setAlpha(0.18);

        this.scoreText = this.add.text(
            250, 320, '0',
            {
                fontSize: '65px',
                fontStyle: 'bold',
                color: '#477A35'
            }
        ).setOrigin(0.5);

        this.add.text(
            250, 375, 'PONTOS',
            {
                fontSize: '15px',
                fontStyle: 'bold',
                color: '#477A35',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        this.add.text(
            250, 445,
            classification.description,
            {
                fontSize: '15px',
                color: '#80674B',
                align: 'center',
                wordWrap: { width: 340 }
            }
        ).setOrigin(0.5);

        // Classificação
        this.add.rectangle(
            250, 490, 245, 32, 0xEBDDBB
        ).setStrokeStyle(1, 0xD0B58A);

        this.add.text(
            250, 490,
            `${classification.icon}  ${classification.title}`,
            {
                fontSize: '14px',
                fontStyle: 'bold',
                color: classification.color
            }
        ).setOrigin(0.5);

        // Animação da pontuação
        const counter = { value: 0 };

        this.tweens.add({
            targets: counter,
            value: this.score,
            duration: 1300,
            ease: 'Cubic.easeOut',

            onUpdate: () => {
                this.scoreText.setText(
                    Math.round(counter.value)
                );
            }
        });

        // Entrada do círculo
        this.scoreText.setScale(0.8);

        this.tweens.add({
            targets: this.scoreText,
            scale: 1,
            duration: 500,
            delay: 200,
            ease: 'Back.easeOut'
        });
    }

    // PONTUAÇÃO POR CATEGORIA
    createCategoryPanel() {
        this.createPanel(850, 355, 650, 290);

        this.add.text(
            850, 205,
            'PONTUAÇÃO POR CATEGORIA',
            {
                fontSize: '20px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 0.5
            }
        ).setOrigin(0.5);

        this.categories.forEach((category, index) => {
            const y = 260 + index * 45;

            // Nome da categoria
            this.add.text(
                555, y,
                category.name,
                {
                    fontSize: '13px',
                    fontStyle: 'bold',
                    color: '#3B2B20'
                }
            ).setOrigin(0, 0.5);

            // Fundo da barra
            this.add.rectangle(
                850, y, 270, 13, 0xD0B58A
            ).setStrokeStyle(1, 0xA88758);

            // Barra de preenchimento
            const fill = this.add.rectangle(
                716, y, 0, 9, 0x5C8D45
            ).setOrigin(0, 0.5);

            // Cor de acordo com a pontuação
            if (category.points < 10) {
                fill.setFillStyle(0xB44A3A);
            } else if (category.points < 14) {
                fill.setFillStyle(0xD49A45);
            }

            // Animação
            this.tweens.add({
                targets: fill,
                width: 266 * (category.points / 20),
                duration: 900,
                delay: 300 + index * 150,
                ease: 'Sine.easeOut'
            });

            // Pontuação
            this.add.text(
                1000, y,
                `${category.points}/20`,
                {
                    fontSize: '14px',
                    fontStyle: 'bold',
                    color: category.points >= 14
                        ? '#477A35'
                        : '#B44A3A'
                }
            ).setOrigin(0, 0.5);
        });

        this.add.text(
            850, 493,
            `TOTAL: ${this.score}/100`,
            {
                fontSize: '14px',
                fontStyle: 'bold',
                color: '#477A35'
            }
        ).setOrigin(0.5);
    }

    // AVALIAÇÃO DO DESEMPENHO
    createPerformanceFeedback() {
        this.createPanel(640, 550, 1150, 65);

        this.add.text(
            640, 525,
            'AVALIAÇÃO DO DESEMPENHO',
            {
                fontSize: '15px',
                fontStyle: 'bold',
                color: '#3B2B20',
                letterSpacing: 0.5
            }
        ).setOrigin(0.5);

        let message = '';

        const totalErrors =
            this.diagnosisErrors +
            this.materialErrors +
            this.repairErrors +
            this.disposalErrors;

        const allStepsCompleted =
            this.testCompleted && this.disposalCompleted;

        if (totalErrors === 0 && allStepsCompleted) {
            message = 'Incrível! Você concluiu todas as etapas sem cometer erros.';
        } else if (!allStepsCompleted) {
            message = 'Nem todas as etapas foram concluídas. Revise seu atendimento para alcançar a pontuação máxima.';
        } else {
            message = `Você concluiu o atendimento com ${totalErrors} erro(s).`;

            if (this.diagnosisErrors > 0) {
                message += ` Diagnóstico: ${this.diagnosisErrors}.`;
            }

            if (this.materialErrors > 0) {
                message += ` Materiais: ${this.materialErrors}.`;
            }

            if (this.repairErrors > 0) {
                message += ` Reparo: ${this.repairErrors}.`;
            }

            if (this.disposalErrors > 0) {
                message += ` Descarte: ${this.disposalErrors}.`;
            }
        }

        this.add.text(
            640, 555,
            message,
            {
                fontSize: '14px',
                color: '#80674B',
                align: 'center',
                wordWrap: { width: 1080 }
            }
        ).setOrigin(0.5);
    }

    // CURIOSIDADE CIENTÍFICA
    createScientificPanel() {
        this.createPanel(640, 625, 1150, 70);

        const component = this.atendimento?.component;

        const explanations = {
            screen: {
                title: 'VOCÊ SABIA? • TECNOLOGIA DAS TELAS',
                text: 'Telas de smartphones podem combinar vidro, camadas condutoras e painéis que transformam sinais elétricos em imagens.'
            },

            battery: {
                title: 'VOCÊ SABIA? • BATERIAS DE ÍONS DE LÍTIO',
                text: 'Baterias de íons de lítio armazenam energia pelo movimento de íons entre eletrodos. Com o envelhecimento, sua capacidade pode diminuir.'
            },

            charging_port: {
                title: 'VOCÊ SABIA? • CONECTORES DE CARGA',
                text: 'Conectores de carga possuem contatos metálicos que permitem a transferência de energia elétrica entre o carregador e o aparelho.'
            }
        };

        const info = explanations[component] || {
            title: 'VOCÊ SABIA? • MANUTENÇÃO ELETRÔNICA',
            text: 'A manutenção adequada ajuda a prolongar a vida útil dos equipamentos eletrônicos.'
        };

        this.add.text(
            640, 602,
            info.title,
            {
                fontSize: '14px',
                fontStyle: 'bold',
                color: '#3B2B20'
            }
        ).setOrigin(0.5);

        this.add.text(
            640, 635,
            info.text,
            {
                fontSize: '13px',
                color: '#80674B',
                align: 'center',
                wordWrap: { width: 1080 }
            }
        ).setOrigin(0.5);
    }

    // BOTÕES
    createButtons() {
        this.createButton(
            450, 685, 260,
            'REFAZER ATENDIMENTO',
            () => this.restartGame()
        );

        this.createButton(
            830, 685, 260,
            'VOLTAR À OFICINA',
            () => this.returnToWorkshop()
        );
    }

    createButton(x, y, width, text, callback) {
        // Sombra
        this.add.rectangle(
            x + 3, y + 4, width, 42, 0x75542D
        ).setAlpha(0.15);

        const button = this.add.rectangle(
            x, y, width, 42, 0x5C8D45
        )
        .setStrokeStyle(2, 0x3B5F2B)
        .setInteractive({ useHandCursor: true });

        const label = this.add.text(
            x, y, text,
            {
                fontSize: '14px',
                fontStyle: 'bold',
                color: '#FFFFFF',
                letterSpacing: 0.3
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
            callback();
        });
    }

    // REFAZER ATENDIMENTO
    restartGame() {
        this.cameras.main.fadeOut(400, 0, 0, 0);

        this.cameras.main.once(
            'camerafadeoutcomplete',
            () => {
                this.scene.start('RepairScene', {
                    atendimento: this.atendimento
                });
            }
        );
    }

    // VOLTAR À OFICINA
    returnToWorkshop() {
        this.cameras.main.fadeOut(400, 0, 0, 0);

        this.cameras.main.once(
            'camerafadeoutcomplete',
            () => {
                this.scene.start('WorkshopScene');
            }
        );
    }
}
