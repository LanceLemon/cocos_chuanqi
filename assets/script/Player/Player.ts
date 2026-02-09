import {
    _decorator,
    Component,
    Vec3,
    Node,
    ICollisionEvent,
    Tween,
    tween,
    input,
    Input,
    EventKeyboard,
    KeyCode,
    Vec2,
    Animation,
    ProgressBar,
    RichText,
} from "cc";
import DataManager from "db://assets/RunTime/DataManager";
import EventManager from "db://assets/RunTime/EventManager";
import {
    EVENT_ENUM,
    STATE_PARAM,
    FSM_PARAM_TYPE,
    PHY_GROUP,
    AUDIO,
} from "db://assets/Enums";
import IPlayer from "../../Base/IPlayer";
import State from "db://assets/Base/State";
import { PlayerStateMachine } from "db://assets/script/Player/PlayerStateMachine";
import { Enemy } from "db://assets/script/Enemy/Enemy";
import EffectManager from "db://assets/RunTime/EffectManager";
import { AudioMgr } from "db://assets/RunTime/AudioManager";

const { ccclass, property } = _decorator;

@ccclass("Player")
export class Player extends Component implements IPlayer {
    _playerModel: Node = null!;
    _rotationTween: Tween = null;
    _targetPos: Vec3 = new Vec3();

    get rotationTween() {
        return this._rotationTween;
    }
    set rotationTween(tween: Tween) {
        if (!this._rotationTween) this._rotationTween = tween;
        else {
            this._rotationTween.stop();
            this._rotationTween = tween;
        }
    }

    canMove: boolean = true;
    canAttack: boolean = true;
    isMoving = false;
    attackRadius = DataManager.playerAttackRadius;
    isHurting: boolean;
    _moveTween: Tween = null;
    autoAttacking: boolean = true;

    set MoveTween(tween: Tween) {
        if (!this._moveTween) this._moveTween = tween;
        else {
            this._moveTween.stop();
            this._moveTween = tween;
        }
    }
    get MoveTween() {
        return this._moveTween;
    }

    _attck_direction: Vec3 = new Vec3();
    _attck_target: Vec3 = new Vec3();

    timerFire: number = 0;
    cooldownTime: number = 0.3;

    _hp: number = 2600;
    readonly maxHp: number = 2600;
    _hpBar: ProgressBar = null!;
    _richText: RichText = null!;

    get HP() {
        return this._hp;
    }
    set HP(num: number) {
        this._hp = Math.floor(num);
        if (this._hp <= 0) {
            this._hp = 0;
        }
        DataManager.Instance.playerHP = this._hp;
        this._hpBar.progress = this._hp / this.maxHp;
        this._richText.string = `<outline color=black width=2><color=#ffffff>${this.HP}/${this.maxHp}/Z66</color></outline>`;
    }

    speed: number = 600;

    fsm: PlayerStateMachine = null!;

    protected onLoad(): void {
        this.fsm = this.node.addComponent(PlayerStateMachine);
        this.fsm.init();

        this._hpBar = this.node
            .getChildByName("HP_Bar")
            .getComponent(ProgressBar);
    }

    start() {
        this.init();

        this.fsm.setPrams(STATE_PARAM.IDLE, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });

        EventManager.Instance.on(EVENT_ENUM.GAME_OVER, this.GameOver, this);
        EventManager.Instance.on(EVENT_ENUM.LEVEL_UP, this.levelUP, this);
        EventManager.Instance.on(
            EVENT_ENUM.PLAYER_MOVE,
            (touchPos: Vec2) => {
                this.moving(touchPos);
            },
            this,
        );
        EventManager.Instance.on(
            EVENT_ENUM.PLAYER_AUTO_ATTACK,
            (enemy: Enemy) => {
                DataManager.Instance.playerAutoAttackTarget = enemy;
                this.autoAttack(enemy);

                EventManager.Instance.emit(EVENT_ENUM.ENEMY_AUTO_ATTACK, this);
            },
        );
        EventManager.Instance.on(EVENT_ENUM.PLAYER_ATTACK_STOP, () => {
            this.stopAutoAttack();
        });

        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);

        EventManager.Instance.once(
            EVENT_ENUM.ENEMY_ATTACK_CHECK,
            (enemyPos: Vec3, attackRadius: number) => {
                const dis = Vec3.distance(this.node.worldPosition, enemyPos);
                if (dis < attackRadius) {
                    this.getDamage(Math.floor(Math.random() * 100 + 99));
                } else {
                    // console.log("no attack with distance", dis);
                }
            },
        );
    }

    onKeyDown(event: EventKeyboard) {
        switch (event.keyCode) {
            case KeyCode.KEY_W:
                this.canMove = true;
                break;
            case KeyCode.KEY_S:
                this.stopMoving();
                break;
            case KeyCode.KEY_A:
                this.attack();
                break;
        }
    }

    update(deltaTime: number) {
        // this.drawMe();

        this.timerFire += deltaTime;
        if (this.timerFire >= this.cooldownTime) {
            this.timerFire = 0;
        }
    }

    init() {
        // this.node.setPosition(0, 2, 9);
        this._playerModel = this.node.getChildByName("PlayerModel");
        this._richText = this.node
            .getChildByName("HP_Bar")
            .getChildByName("HP_Value")
            .getComponent(RichText);

        this.HP = this.maxHp;

        this._richText.string = `<outline color=black width=2><color=#ffffff>${this.HP}/${this.maxHp}/Z66</color></outline>`;
    }

    moving(targetPos: Vec2) {
        if (!this.canMove) return;
        this.isMoving = true;

        this.fsm.setPrams(STATE_PARAM.WALK, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });

        const playerPos = new Vec2(
            this.node.worldPosition.x,
            this.node.worldPosition.y,
        );
        const distance = Vec2.distance(playerPos, targetPos);
        const time = distance / this.speed;

        this.MoveTween = tween(this.node)
            .to(time, { worldPosition: new Vec3(targetPos.x, targetPos.y, 0) })
            .call(() => {
                this.stopMoving();
            })
            .start();
    }

    stopMoving() {
        this.isMoving = false;

        DataManager.Instance.isMoving = false;

        this.fsm.setPrams(STATE_PARAM.WALK, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: false,
        });
    }

    bulletChargeStart() {
        this.canAttack = false;
    }

    bulletChargeEnd() {
        this.canAttack = true;
    }

    attack(): void {
        const that = this;
        if (!this.canAttack) return;

        // 自动攻击模式下攻击距离超出攻击范围,则不进行攻击
        if (
            DataManager.Instance.playerAutoAttackTarget &&
            Vec3.distance(
                this.node.worldPosition,
                DataManager.Instance.playerAutoAttackTarget.node.worldPosition,
            ) > this.attackRadius
        ) {
            return;
        }

        // 攻击时停止移动
        this.stopMoving();

        // 攻击动画切换
        this.fsm.setPrams(STATE_PARAM.ATTACK, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });
    }
    autoAttack(enemy: Enemy): void {
        this.schedule(this.attack, 0.1);
    }

    stopAutoAttack(): void {
        this.unschedule(this.attack);
    }

    getDamage(num?: number): void {
        // this.HP--;
        this.HP -= num;
        this.showDamage(num);
        if (this.HP <= 0) this.die();
    }

    doDamage(): void {}

    die(): void {
        DataManager.Instance.isMoving = false;
        EventManager.Instance.emit(EVENT_ENUM.GAME_OVER);

        this.fsm.setPrams(STATE_PARAM.DEAD, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });
    }

    onCollisionEnter(event: ICollisionEvent) {
        // console.log("onCollisionEnter");
    }

    showDamage(num: number): void {
        EffectManager.Instance.creatDamageNumPrefabAt(
            this.node.worldPosition,
            num,
        );
    }

    levelUP(): void {
        const level = this.node.getChildByName("LevelUp");
        const levelUpAnim = level.getComponentInChildren(Animation);

        levelUpAnim.play();
        AudioMgr.inst.playOneShot("Audio/shengji");
    }

    equip(): void {}

    GameOver(): void {
        this.canMove = false;
        this.canAttack = false;
    }
}
