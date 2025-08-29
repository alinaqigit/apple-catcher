import Phaser from 'phaser'; 
import gameScene from './gameScene'
import {sizes, speedDown} from './environment'

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.WEBGL,
    width: sizes.width,
    height: sizes.height,
    physics: {
        default: "arcade", 
        arcade: {
            gravity: {y: speedDown, x: 0}, 
            debug: true
        }
    }, 
    scene: [gameScene]
};

const StartGame = (canvas: HTMLCanvasElement) => {

    return new Phaser.Game({...config, canvas: canvas});

}

export default StartGame;
