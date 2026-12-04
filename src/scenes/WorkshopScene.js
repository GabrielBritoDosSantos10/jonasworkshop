
import Phaser from 'phaser';
import { generateRandomCase } from '../data/CurrentCase.js';

export default class WorkshopScene extends Phaser.Scene {
    constructor() {
        super('WorkshopScene');
        this.atendimentoIniciado = false;
    }

    create() {
        const width = this.scale.width;
        const height = this.scale.height;

        this.atendimentoIniciado = false;
        this.atendimento = generateRandomCase();

        this.createBackground(width, height);
        this.createTitle();
        this.createCounter();
        this.createMechanic();
        this.createCustomerArea();
        this.createOrderPanel();
        this.createCustomer();
        this.createStartButton();
    }

    // CENÁRIO
    createBackground(width, height) {
        const bg = this.add.graphics();

        // Fundo
        bg.fillStyle(0xF5E8C7);
        bg.fillRect(0, 0, width, height);

        // Parede
        bg.fillStyle(0xEBDDBB);
        bg.fillRect(0, 0, width, 535);

        // Linhas da parede
        bg.lineStyle(2, 0xD8C69C, 0.25);

        for (let x = 0; x < width; x += 100) {
            bg.lineBetween(x, 0, x, 535);
        }

        // Detalhes decorativos da parede
        bg.lineStyle(3, 0xD1BD91, 0.35);
        bg.lineBetween(0, 200, width, 200);
        bg.lineBetween(0, 410, width, 410);

        // Piso
        bg.fillStyle(0xCDA96B);
        bg.fillRect(0, 535, width, 185);

        bg.lineStyle(4, 0xA98245);
        bg.lineBetween(0, 535, width, 535);

        // Linhas do piso
        bg.lineStyle(2, 0xA98245, 0.25);

        for (let x = 100; x < width; x += 200) {
            bg.lineBetween(x, 555, x, 720);
        }

        // Janela
        this.add.rectangle(
            180, 170, 252, 162, 0x344E41, 0.15
        );

        const windowPanel = this.add.rectangle(
            180, 170, 240, 150, 0xB9DDE0
        );

        windowPanel.setStrokeStyle(8, 0x344E41);

        // Brilho da janela
        this.add.rectangle(
            125, 135, 65, 65, 0xDDF2EA, 0.45
        );

        this.add.rectangle(
            180, 170, 8, 150, 0x344E41
        );

        this.add.rectangle(
            180, 170, 240, 8, 0x344E41
        );

        // Prateleira
        this.add.rectangle(
            520, 145, 340, 22, 0x75542D
        );

        this.add.rectangle(
            520, 138, 330, 16, 0xA98245
        ).setStrokeStyle(3, 0x75542D);

        // Suportes da prateleira
        this.add.rectangle(
            390, 175, 12, 48, 0x75542D
        );

        this.add.rectangle(
            650, 175, 12, 48, 0x75542D
        );

        // Caixas e materiais
        this.add.rectangle(
            430, 110, 60, 55, 0x527A5B
        ).setStrokeStyle(3, 0x344E41);

        this.add.rectangle(
            510, 110, 70, 55, 0xE8A45B
        ).setStrokeStyle(3, 0x344E41);

        this.add.rectangle(
            610, 110, 45, 55, 0xD6B879
        ).setStrokeStyle(3, 0x344E41);

        // Detalhes das caixas
        this.add.rectangle(430, 110, 8, 55, 0x344E41, 0.3);
        this.add.rectangle(510, 110, 8, 55, 0x75542D, 0.3);
        this.add.rectangle(610, 110, 7, 55, 0x75542D, 0.3);

        // Placa da oficina
        this.add.rectangle(
            640, 55, 370, 65, 0x263A30
        );

        this.add.rectangle(
            640, 55, 360, 55, 0x344E41
        ).setStrokeStyle(3, 0x263A30);

        this.add.text(
            640, 55, 'JONAS WORKSHOP', {
                fontSize: '25px',
                fontStyle: 'bold',
                color: '#FFF4D6',
                letterSpacing: 2
            }
        ).setOrigin(0.5);

        // Pequenos detalhes decorativos
        this.add.circle(455, 55, 5, 0xE8A45B);
        this.add.circle(825, 55, 5, 0xE8A45B);
    }

    // TÍTULO
    createTitle() {
        const title = this.add.text(40, 30, 'OFICINA', {
            fontSize: '30px',
            fontStyle: 'bold',
            color: '#344E41',
            letterSpacing: 2
        });

        this.add.rectangle(
            88, 64, 95, 4, 0xE8A45B
        );

        this.add.text(40, 77, 'Seu próximo atendimento', {
            fontSize: '16px',
            color: '#756449'
        });

        title.setAlpha(0);

        this.tweens.add({
            targets: title,
            alpha: 1,
            duration: 650,
            ease: 'Sine.easeOut'
        });
    }

    // BALCÃO
    createCounter() {
        const counter = this.add.graphics();

        // Sombra
        counter.fillStyle(0x75542D, 0.2);
        counter.fillRect(0, 478, 1280, 85);

        // Corpo do balcão
        counter.fillStyle(0xA98245);
        counter.fillRect(0, 470, 1280, 85);

        // Parte superior
        counter.fillStyle(0xCDA96B);
        counter.fillRect(0, 470, 1280, 18);

        // Borda
        counter.lineStyle(5, 0x75542D);
        counter.strokeRect(0, 470, 1280, 85);

        // Detalhes de madeira
        for (let x = 50; x < 1280; x += 180) {
            counter.lineStyle(2, 0x75542D, 0.35);
            counter.lineBetween(x, 490, x, 545);
        }

        // Pequenos detalhes na parte frontal
        for (let x = 90; x < 1280; x += 360) {
            counter.fillStyle(0x75542D, 0.6);
            counter.fillCircle(x, 515, 4);
        }
    }

    // PERSONAGEM DA OFICINA
    createMechanic() {
        const mechanic = this.add.container(940, 365);

        // Sombra
        const shadow = this.add.ellipse(
            0, 150, 145, 20, 0x75542D, 0.25
        );

        // Corpo
        const body = this.add.rectangle(
            0, 55, 115, 145, 0x527A5B
        );
        body.setStrokeStyle(4, 0x344E41);

        // Gola
        const collar = this.add.triangle(
            0, -5, -17, 0, 17, 0, 0, 23, 0xFFF4D6
        );

        // Bolso
        const pocket = this.add.rectangle(
            0, 72, 35, 30, 0x344E41
        );
        pocket.setStrokeStyle(2, 0x263A30);

        // Cabeça
        const head = this.add.circle(
            0, -50, 48, 0xF2C99B
        );
        head.setStrokeStyle(4, 0x344E41);

        // Cabelo
        const hair = this.add.ellipse(
            0, -83, 85, 35, 0x443126
        );

        // Olhos
        const eye1 = this.add.circle(
            -15, -50, 5, 0x222222
        );

        const eye2 = this.add.circle(
            15, -50, 5, 0x222222
        );

        // Sorriso
        const smile = this.add.arc(
            0, -35, 13, 20, 20, 160, false, 0x222222
        );
        smile.setStrokeStyle(3, 0x222222);

        // Braços
        const arm1 = this.add.rectangle(
            -60, 65, 25, 95, 0x527A5B
        );
        arm1.setAngle(-15);

        const arm2 = this.add.rectangle(
            60, 65, 25, 95, 0x527A5B
        );
        arm2.setAngle(15);

        mechanic.add([
            shadow,
            body,
            collar,
            pocket,
            head,
            hair,
            eye1,
            eye2,
            smile,
            arm1,
            arm2
        ]);

        this.tweens.add({
            targets: mechanic,
            y: 360,
            duration: 1400,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    // ÁREA DE CLIENTES
    createCustomerArea() {
        // Sombra do painel
        this.add.rectangle(
            260, 355, 310, 220, 0x75542D, 0.12
        );

        // Área de atendimento
        this.add.rectangle(
            260, 350, 300, 210, 0xFFF4D6, 0.65
        ).setStrokeStyle(3, 0xD6B879);

        // Cabeçalho
        this.add.rectangle(
            260, 249, 300, 35, 0xD6B879
        );

        this.add.text(
            260, 249, 'ÁREA DE ATENDIMENTO', {
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#344E41',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        this.add.text(
            260, 430,
            'Recepção de clientes', {
                fontSize: '16px',
                color: '#756449'
            }
        ).setOrigin(0.5);

        // Ícone decorativo
        this.add.circle(
            260, 385, 18, 0xD6B879, 0.4
        );

        this.add.circle(
            260, 385, 9, 0x527A5B
        );
    }

    // CLIENTE
    createCustomer() {
        const customerData = this.atendimento.customer;
        const appearance = customerData.appearance;

        // Sombra no chão
        this.customerShadow = this.add.ellipse(
            260, 450, 115, 18, 0x75542D, 0.25
        );

        this.customerShadow.setAlpha(0);

        this.customer = this.add.container(-150, 360);

        // Corpo
        const body = this.add.rectangle(
            0, 55, 100, 125, appearance.clothes
        );
        body.setStrokeStyle(4, 0x344E41);

        // Gola da roupa
        const collar = this.add.triangle(
            0, 1, -15, 0, 15, 0, 0, 20, 0xFFF4D6
        );

        // Cabeça
        const head = this.add.circle(
            0, -45, 43, appearance.skin
        );
        head.setStrokeStyle(4, 0x344E41);

        // Cabelo
        const hair = this.add.ellipse(
            0, -77, 75, 30, appearance.hair
        );

        // Olhos
        const eye1 = this.add.circle(
            -13, -45, 5, 0x222222
        );

        const eye2 = this.add.circle(
            13, -45, 5, 0x222222
        );

        // Boca
        const mouth = this.add.rectangle(
            0, -27, 14, 3, 0x663322
        );

        this.customer.add([
            body,
            collar,
            head,
            hair,
            eye1,
            eye2,
            mouth
        ]);

        // Óculos
        if (appearance.accessory === 'glasses') {
            const glasses = this.add.graphics();

            glasses.lineStyle(3, 0x292421);

            glasses.strokeCircle(-13, -45, 10);
            glasses.strokeCircle(13, -45, 10);

            glasses.lineBetween(-3, -45, 3, -45);
            glasses.lineBetween(-24, -48, -31, -51);
            glasses.lineBetween(24, -48, 31, -51);

            this.customer.add(glasses);
        }

        this.customer.setScale(0.9);

        // Chegada animada
        this.tweens.add({
            targets: this.customer,
            x: 260,
            duration: 1800,
            ease: 'Back.easeOut',

            onComplete: () => {
                this.tweens.add({
                    targets: this.customerShadow,
                    alpha: 1,
                    duration: 400
                });

                const dialogue = this.add.text(
                    260,
                    260,
                    customerData.dialogue,
                    {
                        fontSize: '15px',
                        color: '#344E41',
                        backgroundColor: '#FFF4D6',
                        padding: {
                            x: 14,
                            y: 11
                        },
                        align: 'center',
                        wordWrap: {
                            width: 270
                        },
                        lineSpacing: 5
                    }
                ).setOrigin(0.5);

                dialogue.setStroke('#D6B879', 2);
                dialogue.setDepth(10);

                dialogue.setAlpha(0);
                dialogue.y -= 10;

                this.tweens.add({
                    targets: dialogue,
                    alpha: 1,
                    y: 260,
                    duration: 500,
                    ease: 'Back.easeOut'
                });
            }
        });
    }

    // PEDIDO
    createOrderPanel() {
        const panel = this.add.container(1080, 280);

        const { customer, device } = this.atendimento;

        // Sombra
        const shadow = this.add.rectangle(
            5, 5, 310, 320, 0x75542D, 0.2
        );

        // Fundo
        const background = this.add.rectangle(
            0, 0, 300, 310, 0xFFF4D6
        );

        background.setStrokeStyle(4, 0x344E41);

        // Cabeçalho
        const header = this.add.rectangle(
            0, -135, 300, 40, 0x344E41
        );

        const title = this.add.text(
            0, -135,
            'PEDIDO DO CLIENTE',
            {
                fontSize: '18px',
                fontStyle: 'bold',
                color: '#FFF4D6',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        // Separador
        const separator = this.add.rectangle(
            0, -105, 245, 3, 0xD6B879
        );

        // Cliente
        const customerName = this.add.text(
            -115, -82,
            `Cliente: ${customer.name}`,
            {
                fontSize: '16px',
                fontStyle: 'bold',
                color: '#344E41'
            }
        );

        // Aparelho
        const deviceName = this.add.text(
            -115, -42,
            `Aparelho: ${device.brand} ${device.model}`,
            {
                fontSize: '15px',
                color: '#344E41',
                wordWrap: { width: 230 }
            }
        );

        // Problema
        const problem = this.add.text(
            -115, 5,
            'Problema informado:',
            {
                fontSize: '16px',
                fontStyle: 'bold',
                color: '#344E41'
            }
        );

        const description = this.add.text(
            -115, 35,
            device.description,
            {
                fontSize: '15px',
                color: '#756449',
                lineSpacing: 6,
                wordWrap: { width: 230 }
            }
        );

        // Status
        const statusBackground = this.add.rectangle(
            0, 120, 270, 35, 0xF0DDB5
        );

        const status = this.add.text(
            0, 120,
            'AGUARDANDO ATENDIMENTO',
            {
                fontSize: '12px',
                fontStyle: 'bold',
                color: '#9B652D',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        panel.add([
            shadow,
            background,
            header,
            title,
            separator,
            customerName,
            deviceName,
            problem,
            description,
            statusBackground,
            status
        ]);

        this.orderStatus = status;
    }

    // BOTÃO DE ATENDIMENTO
    createStartButton() {
        const buttonContainer = this.add.container(950, 570);

        // Sombra
        const shadow = this.add.rectangle(
            4, 6, 310, 70, 0x344E41, 0.3
        );

        // Botão
        const button = this.add.rectangle(
            0, 0, 300, 65, 0x5C8D45
        );

        button.setStrokeStyle(3, 0x344E41);

        // Detalhe superior
        const highlight = this.add.rectangle(
            0, -27, 286, 4, 0x8DB66F, 0.8
        );

        // Texto
        const buttonText = this.add.text(
            0, 0,
            'INICIAR ATENDIMENTO',
            {
                fontSize: '19px',
                fontStyle: 'bold',
                color: '#FFFFFF',
                letterSpacing: 1
            }
        ).setOrigin(0.5);

        buttonContainer.add([
            shadow,
            button,
            highlight,
            buttonText
        ]);

        button.setInteractive({
            useHandCursor: true
        });

        button.on('pointerover', () => {
            if (this.atendimentoIniciado) return;

            button.setFillStyle(0x477A35);

            this.tweens.add({
                targets: buttonContainer,
                scale: 1.035,
                duration: 120,
                ease: 'Sine.easeOut'
            });
        });

        button.on('pointerout', () => {
            button.setFillStyle(0x5C8D45);

            this.tweens.add({
                targets: buttonContainer,
                scale: 1,
                duration: 120,
                ease: 'Sine.easeOut'
            });
        });

        button.on('pointerdown', () => {
            if (this.atendimentoIniciado) return;

            this.atendimentoIniciado = true;

            console.log(
                'ATENDIMENTO INICIADO:',
                this.atendimento
            );

            button.setFillStyle(0x344E41);
            buttonText.setText('INICIANDO...');

            this.time.delayedCall(250, () => {
                this.scene.start('RepairScene', {
                    atendimento: this.atendimento
                });
            });
        });
    }
}
