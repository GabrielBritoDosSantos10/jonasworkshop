
import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
        this.soundEnabled = true;
    }

    create() {
        const width = this.scale.width;
        const height = this.scale.height;

        this.createBackground(width, height);
        this.createTitle();
        this.createCharacter();
        this.createMenu();
        this.createFooter();

        this.cameras.main.fadeIn(500, 0, 0, 0);
    }

    // FUNDO
    createBackground(width, height) {
        const bg = this.add.graphics();

        bg.fillStyle(0xF5E8C7);
        bg.fillRect(0, 0, width, height);

        // Parede
        bg.fillStyle(0xEBDDBB);
        bg.fillRect(0, 0, width, height - 85);

        // Detalhes suaves da parede
        bg.fillStyle(0xD8C69C, 0.18);
        bg.fillCircle(90, 160, 170);
        bg.fillCircle(1180, 280, 220);

        bg.lineStyle(2, 0xD8C69C, 0.35);

        for (let x = 0; x < width; x += 100) {
            bg.lineBetween(x, 0, x, height - 85);
        }

        // Chão
        bg.fillStyle(0xCDA96B);
        bg.fillRect(0, height - 85, width, 85);

        bg.lineStyle(4, 0xA98245);
        bg.lineBetween(0, height - 85, width, height - 85);

        // Linhas do chão
        bg.lineStyle(1, 0xA98245, 0.3);

        for (let x = 0; x < width; x += 150) {
            bg.lineBetween(x, height - 82, x + 70, height);
        }

        // Tapete
        const rug = this.add.rectangle(
            420, height - 70, 440, 30, 0x344E41, 0.13
        );

        rug.setStrokeStyle(2, 0x344E41, 0.25);

        // Painel atrás do personagem
        const panel = this.add.rectangle(
            420, 355, 440, 410, 0xFFF4D6, 0.38
        );

        panel.setStrokeStyle(3, 0xD6B879, 0.65);

        // Prateleira
        bg.fillStyle(0xA98245);
        bg.fillRoundedRect(110, 205, 300, 14, 4);

        bg.fillStyle(0xB38B4D);
        bg.fillRect(125, 219, 12, 85);
        bg.fillRect(385, 219, 12, 85);

        // Caixas
        this.createShelfBox(180, 180, 65, 45, 0x527A5B);
        this.createShelfBox(280, 180, 75, 45, 0xE8A45B);
        this.createShelfBox(365, 180, 35, 45, 0xD6B879);

        // Pequenos detalhes decorativos
        this.add.circle(1050, 520, 35, 0xFFF4D6, 0.3);
        this.add.circle(1120, 565, 18, 0xFFF4D6, 0.3);
    }

    createShelfBox(x, y, width, height, color) {
        const box = this.add.rectangle(
            x, y, width, height, color
        );

        box.setStrokeStyle(3, 0x344E41);

        this.add.rectangle(
            x, y, width - 12, 5, 0xFFF4D6, 0.35
        );
    }

    // TÍTULO
    createTitle() {
        const title = this.add.text(
            640, 42, "JONAS'", {
                fontFamily: 'Arial',
                fontSize: '49px',
                fontStyle: 'bold',
                color: '#344E41',
                stroke: '#FFF4D6',
                strokeThickness: 7
            }
        ).setOrigin(0.5);

        this.add.text(640, 96, 'WORKSHOP', {
            fontFamily: 'Arial',
            fontSize: '30px',
            fontStyle: 'bold',
            letterSpacing: 6,
            color: '#527A5B'
        }).setOrigin(0.5);

        this.add.rectangle(
            640, 132, 190, 5, 0xE8A45B
        ).setOrigin(0.5);

        // Entrada suave
        title.setAlpha(0);
        title.y -= 12;

        this.tweens.add({
            targets: title,
            alpha: 1,
            y: 42,
            duration: 700,
            ease: 'Back.easeOut'
        });
    }

    // PERSONAGEM
    createCharacter() {
        const character = this.add.container(420, 390);

        // Sombra
        const shadow = this.add.ellipse(
            0, 125, 180, 28, 0x344E41, 0.18
        );

        // Corpo
        const body = this.add.rectangle(
            0, 45, 145, 175, 0x527A5B
        );

        body.setStrokeStyle(5, 0x344E41);

        // Camiseta
        const shirt = this.add.rectangle(
            0, 45, 58, 160, 0xFFF4D6
        );

        // Cabeça
        const head = this.add.circle(
            0, -85, 62, 0xF2C99B
        );

        head.setStrokeStyle(5, 0x344E41);

        // Cabelo
        const hair = this.add.ellipse(
            0, -128, 112, 48, 0x443126
        );

        // Orelhas
        const ear1 = this.add.circle(-58, -83, 13, 0xF2C99B);
        const ear2 = this.add.circle(58, -83, 13, 0xF2C99B);

        // Olhos
        const eye1 = this.add.circle(-19, -83, 6, 0x222222);
        const eye2 = this.add.circle(19, -83, 6, 0x222222);

        // Sorriso
        const smile = this.add.arc(
            0, -65, 18, 20, 20, 160, false, 0x222222
        );

        smile.setStrokeStyle(4, 0x222222);

        // Braços
        const arm1 = this.add.rectangle(
            -83, 48, 28, 110, 0x527A5B
        );

        arm1.setStrokeStyle(4, 0x344E41);
        arm1.setAngle(-12);

        const arm2 = this.add.rectangle(
            83, 48, 28, 110, 0x527A5B
        );

        arm2.setStrokeStyle(4, 0x344E41);
        arm2.setAngle(12);

        // Mãos
        const hand1 = this.add.circle(
            -86, 108, 15, 0xF2C99B
        );

        const hand2 = this.add.circle(
            86, 108, 15, 0xF2C99B
        );

        character.add([
            shadow,
            body,
            shirt,
            arm1,
            arm2,
            head,
            hair,
            ear1,
            ear2,
            eye1,
            eye2,
            smile,
            hand1,
            hand2
        ]);

        // Animação de flutuação
        this.tweens.add({
            targets: character,
            y: 382,
            duration: 1700,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });

        // Plaquinha
        const welcome = this.add.text(
            420, 545, 'SEJA BEM-VINDO!', {
                fontFamily: 'Arial',
                fontSize: '19px',
                fontStyle: 'bold',
                color: '#344E41',
                backgroundColor: '#FFF4D6',
                padding: {
                    x: 15,
                    y: 8
                }
            }
        ).setOrigin(0.5);

        welcome.setStroke('#D6B879', 1);
    }

    // MENU
    createMenu() {
        const x = 900;
        const y = 300;

        const heading = this.add.text(
            x, y - 85, 'PRONTO PARA COMEÇAR?', {
                fontFamily: 'Arial',
                fontSize: '22px',
                fontStyle: 'bold',
                color: '#344E41'
            }
        ).setOrigin(0.5);

        heading.setAlpha(0);

        this.tweens.add({
            targets: heading,
            alpha: 1,
            duration: 900,
            delay: 250
        });

        this.createButton(
            x, y, 'JOGAR', 0x79B85A,
            () => this.scene.start('WorkshopScene')
        );

        this.createButton(
            x, y + 80, 'COMO JOGAR', 0xEBC75B,
            () => this.showInstructions()
        );

        this.createButton(
            x, y + 160, 'CONFIGURAÇÕES', 0xE8A45B,
            () => this.showSettings()
        );
    }

    // BOTÕES
    createButton(x, y, label, color, callback) {
        const button = this.add.container(x, y);

        const shadow = this.add.rectangle(
            4, 7, 300, 65, 0x344E41, 0.22
        );

        const background = this.add.rectangle(
            0, 0, 300, 65, color
        );

        background.setStrokeStyle(3, 0x344E41);
        background.setInteractive({
            useHandCursor: true
        });

        const text = this.add.text(
            0, 0, label, {
                fontFamily: 'Arial',
                fontSize: '21px',
                fontStyle: 'bold',
                color: '#344E41'
            }
        ).setOrigin(0.5);

        button.add([shadow, background, text]);

        background.on('pointerover', () => {
            background.setFillStyle(0xFFF4D6);

            this.tweens.add({
                targets: button,
                scale: 1.035,
                duration: 140,
                ease: 'Back.easeOut'
            });
        });

        background.on('pointerout', () => {
            background.setFillStyle(color);

            this.tweens.add({
                targets: button,
                scale: 1,
                duration: 140
            });
        });

        background.on('pointerdown', () => {
            button.setScale(0.97);
        });

        background.on('pointerup', () => {
            button.setScale(1);
            callback();
        });

        return button;
    }

    // JANELA DE INSTRUÇÕES
    showInstructions() {
        const width = this.scale.width;
        const height = this.scale.height;

        const overlay = this.add.container(0, 0);

        const dark = this.add.rectangle(
            width / 2, height / 2,
            width, height, 0x26382E, 0.72
        );

        const shadow = this.add.rectangle(
            width / 2 + 7, height / 2 + 8,
            540, 370, 0x000000, 0.2
        );

        const panel = this.add.rectangle(
            width / 2, height / 2,
            540, 370, 0xFFF4D6
        );

        panel.setStrokeStyle(4, 0x527A5B);

        const topLine = this.add.rectangle(
            width / 2, height / 2 - 181,
            530, 7, 0xE8A45B
        );

        const title = this.add.text(
            width / 2, height / 2 - 130,
            'COMO JOGAR', {
                fontSize: '30px',
                fontStyle: 'bold',
                color: '#344E41'
            }
        ).setOrigin(0.5);

        const instructions = this.add.text(
            width / 2, height / 2 - 25,
            'Receba clientes na oficina!\n\n' +
            'Descubra o defeito do aparelho.\n' +
            'Escolha os materiais adequados.\n' +
            'Realize os reparos e teste o aparelho.\n' +
            'Cuide também do descarte correto!\n\n' +
            'Conquiste a confiança dos clientes!',
            {
                fontSize: '18px',
                color: '#344E41',
                align: 'center',
                lineSpacing: 7
            }
        ).setOrigin(0.5);

        overlay.add([
            dark,
            shadow,
            panel,
            topLine,
            title,
            instructions
        ]);

        const close = this.createButton(
            width / 2, height / 2 + 140,
            'VOLTAR', 0xE8A45B,
            () => overlay.destroy()
        );

        overlay.add(close);

        overlay.setAlpha(0);
        overlay.setDepth(10);

        this.tweens.add({
            targets: overlay,
            alpha: 1,
            duration: 220
        });
    }

    // CONFIGURAÇÕES
    showSettings() {
        const width = this.scale.width;
        const height = this.scale.height;

        const overlay = this.add.container(0, 0);

        const dark = this.add.rectangle(
            width / 2, height / 2,
            width, height, 0x26382E, 0.72
        );

        const shadow = this.add.rectangle(
            width / 2 + 7, height / 2 + 8,
            470, 310, 0x000000, 0.2
        );

        const panel = this.add.rectangle(
            width / 2, height / 2,
            470, 310, 0xFFF4D6
        );

        panel.setStrokeStyle(4, 0x527A5B);

        const topLine = this.add.rectangle(
            width / 2, height / 2 - 151,
            460, 7, 0xE8A45B
        );

        const title = this.add.text(
            width / 2, height / 2 - 95,
            'CONFIGURAÇÕES', {
                fontSize: '27px',
                fontStyle: 'bold',
                color: '#344E41'
            }
        ).setOrigin(0.5);

        const soundText = this.add.text(
            width / 2, height / 2 - 10,
            'SOM: ' + (this.soundEnabled ? 'LIGADO' : 'DESLIGADO'),
            {
                fontSize: '21px',
                fontStyle: 'bold',
                color: '#344E41',
                backgroundColor: '#EBDDBB',
                padding: {
                    x: 18,
                    y: 12
                }
            }
        ).setOrigin(0.5);

        soundText.setInteractive({
            useHandCursor: true
        });

        soundText.on('pointerover', () => {
            soundText.setColor('#527A5B');
        });

        soundText.on('pointerout', () => {
            soundText.setColor('#344E41');
        });

        soundText.on('pointerdown', () => {
            this.soundEnabled = !this.soundEnabled;

            soundText.setText(
                'SOM: ' + (this.soundEnabled ? 'LIGADO' : 'DESLIGADO')
            );
        });

        const info = this.add.text(
            width / 2, height / 2 + 48,
            'Clique na opção para alternar.',
            {
                fontSize: '15px',
                color: '#80674B'
            }
        ).setOrigin(0.5);

        overlay.add([
            dark,
            shadow,
            panel,
            topLine,
            title,
            soundText,
            info
        ]);

        const close = this.createButton(
            width / 2, height / 2 + 115,
            'VOLTAR', 0xE8A45B,
            () => overlay.destroy()
        );

        overlay.add(close);

        overlay.setAlpha(0);
        overlay.setDepth(10);

        this.tweens.add({
            targets: overlay,
            alpha: 1,
            duration: 220
        });
    }

    // RODAPÉ
    createFooter() {
        this.add.text(
            640, 690,
            'JONAS WORKSHOP  •  REPARAR, APRENDER E RECICLAR',
            {
                fontFamily: 'Arial',
                fontSize: '13px',
                fontStyle: 'bold',
                color: '#344E41'
            }
        ).setOrigin(0.5);
    }
}
