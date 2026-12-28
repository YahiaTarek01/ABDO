import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, MAX_DELTA_MS } from '../config/constants';

export class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite; private target!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys; private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private slash?: Phaser.GameObjects.Line; private debug = false; private state = 'IDLE'; private hp = 5;
  constructor(){ super('GameScene'); }
  create(){
    this.cameras.main.setBackgroundColor('#08090D');
    const g=this.add.graphics(); g.fillStyle(0x141b27).fillRect(0,0,GAME_WIDTH,GAME_HEIGHT); g.fillStyle(0x252b3a,0.5); for(let i=0;i<12;i++) g.fillCircle(80+i*115,130+(i%3)*70,45);
    g.fillStyle(0x4a6b82).fillRect(0,610,GAME_WIDTH,110); g.lineStyle(4,0x6ce5e8).lineBetween(0,610,GAME_WIDTH,610);
    this.physics.world.setBounds(0,0,GAME_WIDTH,GAME_HEIGHT); this.player=this.add.rectangle(260,540,42,70,0xf1e8d2) as unknown as Phaser.Physics.Arcade.Sprite; this.physics.add.existing(this.player); (this.player.body as Phaser.Physics.Arcade.Body).setCollideWorldBounds(true); (this.player.body as Phaser.Physics.Arcade.Body).setGravityY(1100);
    this.target=this.add.rectangle(820,550,52,60,0xd85b3f) as unknown as Phaser.Physics.Arcade.Sprite; this.physics.add.existing(this.target); (this.target.body as Phaser.Physics.Arcade.Body).setImmovable(true);
    this.physics.add.collider(this.player,this.target); this.cursors=this.input.keyboard!.createCursorKeys(); this.keys=this.input.keyboard!.addKeys('W,A,S,D,J,Z,SHIFT,F3') as unknown as Record<string, Phaser.Input.Keyboard.Key>;
    this.add.text(28,24,'THE ASHEN HOLLOW  •  PROTOTYPE',{fontFamily:'serif',fontSize:'22px',color:'#e9ffff'}); this.add.text(28,55,'A/D move  •  W/Space jump  •  J slash  •  Shift dash  •  F3 debug',{fontSize:'16px',color:'#9bb3c2'});
  }
  update(_time:number, delta:number){ const dt=Math.min(delta,MAX_DELTA_MS); const b=this.player.body as Phaser.Physics.Arcade.Body; const left=this.cursors.left.isDown||this.keys.A.isDown; const right=this.cursors.right.isDown||this.keys.D.isDown; b.setVelocityX(left?-260:right?260:0); if((this.cursors.up.isDown||this.keys.W.isDown)&&b.blocked.down)b.setVelocityY(-520); if(Phaser.Input.Keyboard.JustDown(this.keys.SHIFT)){b.setVelocityX(right?620:left?-620:620); this.state='DASH';} else if(left||right)this.state='RUN'; else if(!b.blocked.down)this.state='FALL'; else this.state='IDLE'; if(Phaser.Input.Keyboard.JustDown(this.keys.J)||Phaser.Input.Keyboard.JustDown(this.keys.Z)) this.attack(); if(Phaser.Input.Keyboard.JustDown(this.keys.F3)){this.debug=!this.debug; this.toggleDebug();} if(this.slash){this.slash.alpha-=dt/120; if(this.slash.alpha<=0){this.slash.destroy();this.slash=undefined;}}
  }
  private attack(){this.state='ATTACK'; const x=this.player.x+(this.player.body as Phaser.Physics.Arcade.Body).velocity.x>=0?55:-55; this.slash=this.add.line(0,0,x-35,this.player.y-15,x+35,this.player.y-15,0x6ce5e8).setLineWidth(10).setOrigin(0).setAlpha(1); if(Math.abs(this.player.x-this.target.x)<110){this.target.setTint(0xffffff); this.time.delayedCall(90,()=>this.target.clearTint());}}
  private toggleDebug(){let el=document.getElementById('debug-overlay'); if(!el){el=document.createElement('div');el.id='debug-overlay';el.style.cssText='position:fixed;top:12px;right:12px;color:#6ce5e8;background:#08090dcc;padding:10px;font:14px monospace;z-index:9';document.body.appendChild(el);} el.style.display=this.debug?'block':'none'; if(this.debug) el.textContent=`DEBUG\nstate: ${this.state}\nHP: ${this.hp}\nFPS: ${this.game.loop.actualFps.toFixed(0)}`;}
}
