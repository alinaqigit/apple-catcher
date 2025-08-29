import Phaser from 'phaser';

import { sizes, speedDown } from './environment';

class gameScene extends Phaser.Scene{
  private player: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
  private target: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
  private cursor: Phaser.Types.Input.Keyboard.CursorKeys;
  private textScore: Phaser.GameObjects.Text;
  private textTime: Phaser.GameObjects.Text;
  private timeEvent: Phaser.Time.TimerEvent;
  private remainingTime: number;
  private points: number = 0;
  private playerSpeed: number = speedDown + 50;
  private coinSound:Phaser.Sound.NoAudioSound | Phaser.Sound.HTML5AudioSound | Phaser.Sound.WebAudioSound;
  private bgSound:Phaser.Sound.NoAudioSound | Phaser.Sound.HTML5AudioSound | Phaser.Sound.WebAudioSound;
  private emmitter: Phaser.GameObjects.Particles.ParticleEmitter;
  constructor(){
    super("scene-game");
  }

  preload(){
    this.load.image('basket', "/assets/basket.png");
    this.load.image("bg", "/assets/bg.png");
    this.load.image("apple", "/assets/apple.png");
    this.load.image("money", "/assets/money.png");

    this.load.audio("bgMusic", "/assets/bgMusic.mp3")
    this.load.audio("coin", "/assets/coin.mp3")
  }

  create(){
    this.scene.pause('scene-game');
    this.add.image(0, 0, "bg").setOrigin(0, 0)
    this.player = this.physics.add.image(0, sizes.height - 100, "basket").setOrigin(0, 0);

    this.player.body.setImmovable(true);
    this.player.body.setAllowGravity(false);
    this.player.body.setCollideWorldBounds(true);
    
    this.player.setSize(this.player.width * .75, this.player.height / 6).setOffset(this.player.width / 10, this.player.height * .9);

    
    this.target = this.physics.add.image(0, 0, "apple").setOrigin(0, 0);
    this.target.setMaxVelocity(0, speedDown)
    this.target.body.setCollideWorldBounds(true)


    this.textScore = this.add.text(sizes.width - 120, 10, "Score: 0", {
      font: "25px Arial", 
      color: "#000000"
    })

    this.textTime = this.add.text(30, 10, "Remaining Time: 0", {
      font: "25px Arial", 
      color: "#000000"
    })

    this.timeEvent = this.time.delayedCall(30000, this.gameOver, [], this);


    this.coinSound = this.sound.add("coin");
    this.bgSound = this.sound.add("bgMusic");
    
    this.physics.add.overlap(this.player, this.target, this.targetHit, undefined, this);
    
    
    this.cursor = this.input.keyboard!.createCursorKeys();

    this.bgSound.play();

    this.emmitter = this.add.particles(0, 0, "money", {
      speed: 100,
      gravityY: speedDown - 200, 
      scale: 0.04, 
      duration: 100,
      emitting: false
    })

    this.emmitter.startFollow(this.player, this.player.width / 2, this.player.height / 2, true);
  }


  update(){

    this.remainingTime = this.timeEvent.getRemainingSeconds();
    this.textTime.setText(`Remaining time: ${Math.floor(this.remainingTime)}`);

    const {left, right} = this.cursor;

    
    if(left.isDown)
      this.player.setVelocityX(-this.playerSpeed);
    else if(right.isDown)
      this.player.setVelocityX(this.playerSpeed);
    else 
      this.player.setVelocityX(0);

    if(this.target.y >= sizes.height - 50){
      this.target.setY(0);
      this.target.setX( Math.floor(Math.random() * sizes.width));
    }
  }

  targetHit(): void{
    this.emmitter.start();
    this.coinSound.play();
    this.target.setY(0);
    this.target.setX( Math.floor(Math.random() * sizes.width));
    this.points++;
    this.textScore.setText(`Score: ${this.points}`);
  }

  gameOver(){
    this.events.emit('game-over', {result: {win: this.points > 0, score: this.points}});
    this.sys.game.destroy(true);
  }
}

export default gameScene