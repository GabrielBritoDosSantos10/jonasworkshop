import Phaser from 'phaser';
import MenuScene from './scenes/MenuScene.js';
import WorkshopScene from './scenes/WorkshopScene.js';
import RepairScene from './scenes/RepairScene.js';
import MaterialsScene from './scenes/MaterialScene.js';
import RepairGameScene from './scenes/RepairGameScene.js';
import FinalTestScene from './scenes/FinalTestScene.js';
import ResultScene from './scenes/ResultScene.js';

const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#F5E8C7',

    parent: 'game',

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    scene: [
        MenuScene,
        WorkshopScene,
        RepairScene,
        MaterialsScene,
        RepairGameScene,
        FinalTestScene,
        ResultScene
    ]
};

new Phaser.Game(config);