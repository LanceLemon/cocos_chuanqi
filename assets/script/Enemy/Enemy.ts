import {
    _decorator,
    Node,
    Component,
    Vec3,
    ITriggerEvent,
    CCInteger,
    Prefab,
    Animation,
    geometry,
    physics,
    Input,
    EventTouch,
    ProgressBar,
    RichText,
    tween,
    Tween,
} from "cc";
const { ccclass, property } = _decorator;
import {
    ENTITY_TYPE,
    PHY_GROUP,
    EVENT_ENUM,
    FSM_PARAM_TYPE,
    STATE_PARAM,
    AUDIO,
} from "db://assets/Enums";
import EventManager from "db://assets/RunTime/EventManager";
import DataManager from "../../RunTime/DataManager";
import IEnemy from "../../Base/IEnemy";
import { ZombieStateMachine } from "db://assets/script/Enemy/ZombieStateMachine";
import EffectManager from "db://assets/RunTime/EffectManager";
import { AudioMgr } from "db://assets/RunTime/AudioManager";
import { Player } from "db://assets/script/Player/Player";

@ccclass("Enemy")
export class Enemy extends Component implements IEnemy {
    @property(Prefab)
    coinPrefab: Prefab = null!;

    @property(Node)
    target: Node = null!;

    _rotateDir: Vec3 = new Vec3();
    _hpBar: ProgressBar = null!;

    speed: number = 100;
    canMove: boolean = true;
    canAttack: boolean = true;
    canGetHurt: boolean = true;
    isMoving = false;
    attackRadius = 50;
    isAlive: boolean = true;

    enemyType: ENTITY_TYPE = ENTITY_TYPE.GHOST;
    isHurting: boolean;
    _curTargetPos: Vec3 = new Vec3();
    _curDirection: Vec3 = new Vec3();
    _curVelocity: Vec3 = new Vec3();
    _curDisplacement: Vec3 = new Vec3();
    _newPos: Vec3 = new Vec3();

    fsm: ZombieStateMachine = null;

    @property(CCInteger)
    _hp: number = 996000000;
    maxHp: number = 996000000;

    _moveTween: Tween<Node> | null = null;

    set HP(value: number) {
        this._hp = Math.floor(value);
        if (this._hp <= 0) {
            this._hp = 0;
            this.die();
        }

        this._hpBar.progress = this._hp / this.maxHp;
        this.node
            .getChildByName("HP_Bar")
            .getChildByName("HP_Value")
            .getComponent(
                RichText
            ).string = `<outline color=black width=2><color=#ffffff>${this.HP}/${this.maxHp}</color></outline>`;
    }

    get HP(): number {
        return this._hp;
    }

    constructor(enemyType: ENTITY_TYPE) {
        super();
        this.enemyType = enemyType;
    }

    protected onLoad(): void {
        this._hpBar = this.node
            .getChildByName("HP_Bar")
            .getComponent(ProgressBar);

        this.init();
        this.fsm = this.node.addComponent(ZombieStateMachine);
        this.fsm.init();
    }
    start() {
        EventManager.Instance.on(EVENT_ENUM.GAME_OVER, this.GameOver, this);

        this.node.on(Input.EventType.TOUCH_START, this.onTouchStart, this);

        EventManager.Instance.on(
            EVENT_ENUM.PLAYER_AUTO_ATTACK,
            (player: Player) => {
                DataManager.Instance.enemyAutoAttackTarget = player;
                this.autoAttack(player);

                console.warn("enemy attack player");
            }
        );
        // let callBack = () => {
        //     EventManager.Instance.emit(EVENT_ENUM.CAMERA_SHAKE);
        // };
        // this._moveTween = tween(this.node)
        //     .call(() => {
        //         this.fsm.setPrams(STATE_PARAM.WALK, {
        //             type: FSM_PARAM_TYPE.TRIGGER,
        //             value: true,
        //         });

        //         this.schedule(callBack, 0.5);
        //     })
        //     .to(2, { worldPosition: this.target.worldPosition })
        //     .call(() => {
        //         this.fsm.setPrams(STATE_PARAM.WALK, {
        //             type: FSM_PARAM_TYPE.TRIGGER,
        //             value: false,
        //         });

        //         this.node.on(
        //             Input.EventType.TOUCH_START,
        //             this.onTouchStart,
        //             this
        //         );

        //         this.unschedule(callBack);
        //     })
        //     .start();
    }

    //注意因为受nodepool管理,要记得在Nodepool.get时重置状态
    protected onEnable(): void {
        this.HP = this.maxHp;
        this.canMove = true;
        this.isAlive = true;

        this.fsm.setPrams(STATE_PARAM.IDLE, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });

        EventManager.Instance.once(
            EVENT_ENUM.PLAYER_ATTACK_CHECK,
            (playerPos: Vec3, attackRadius: number) => {
                const dis = Vec3.distance(this.node.worldPosition, playerPos);
                if (dis < attackRadius) {
                    this.getDamage(
                        Math.floor(Math.random() * 10000000 + 99999999)
                    );
                } else {
                    // console.log("no attack with distance", dis);
                }
            }
        );
    }

    update(deltaTime: number) {
        if (!this.canMove) return;
    }

    protected onDestroy(): void {}

    protected onDisable(): void {
        DataManager.Instance.Enemies = DataManager.Instance.Enemies.slice(
            DataManager.Instance.Enemies.indexOf(this.node),
            1
        );
    }

    onTouchStart(event: EventTouch) {
        const touchPos = event.getUILocation();
        EffectManager.Instance.playClick(touchPos);
        const targetPos = new Vec3(
            this.node.worldPosition.x - 240,
            this.node.worldPosition.y - 80,
            0
        );

        //对存活的敌人自动追踪并攻击
        if (this.isAlive) {
            EventManager.Instance.emit(EVENT_ENUM.PLAYER_MOVE, targetPos);
            EventManager.Instance.emit(EVENT_ENUM.PLAYER_AUTO_ATTACK, this);
        }

        const arrow = this.node.getChildByName("Arrow") || null;
        arrow && (arrow.active = false);
        this.node.getChildByName("Guide").active = false;

        this.node.off(Input.EventType.TOUCH_START, this.onTouchStart, this);
    }

    init(): void {}
    //#region 常规行为
    moving(deltaTime: number, speed: number = 5) {
        if (!this.canMove) return;
        this.isMoving = true;

        this.fsm.setPrams(STATE_PARAM.WALK, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });
    }

    stopMoving(): void {
        this.isMoving = false;

        this.fsm.setPrams(STATE_PARAM.IDLE, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });
    }

    attack(): void {
        const that = this;
        if (!this.canAttack) return;

        // 自动攻击模式下攻击距离超出攻击范围,则不进行攻击
        if (
            DataManager.Instance.enemyAutoAttackTarget &&
            Vec3.distance(
                this.node.worldPosition,
                DataManager.Instance.enemyAutoAttackTarget.node.worldPosition
            ) > this.attackRadius
        ) {
            console.warn("ennemy attack out of range");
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

    autoAttack(enemy: Player): void {
        this.schedule(this.attack, 0.3);
    }

    stopAutoAttack(): void {
        this.unschedule(this.attack);
    }

    _damageIndex = 0;
    _damageValues: number[] = [3578, 2778, 3578];
    getDamage(num?: number): void {
        if (!this.canGetHurt) return;

        this.HP -= num || this._damageValues[this._damageIndex];

        this.showDamage(num);

        // this.fsm.setPrams(STATE_PARAM.HURT, {
        //     type: FSM_PARAM_TYPE.TRIGGER,
        //     value: true,
        // });
    }

    doDamage(): void {}

    die(): void {
        this.canMove = false; // 停止移动
        this.canGetHurt = false;
        this.isAlive = false;
        // 禁用碰撞器和触摸监听
        this.node.off(Input.EventType.TOUCH_START, this.onTouchStart, this);
        // 取消自动攻击
        if (DataManager.Instance.playerAutoAttackTarget == this) {
            DataManager.Instance.playerAutoAttackTarget = null;
            EventManager.Instance.emit(EVENT_ENUM.PLAYER_ATTACK_STOP);
        }

        // 掉落物品
        EffectManager.Instance.dropItems();
        //玩家升级
        EventManager.Instance.emit(EVENT_ENUM.LEVEL_UP);
        //
        EventManager.Instance.emit(EVENT_ENUM.WAVE, this.node.worldPosition);

        // 播放音效
        AudioMgr.inst.playOneShot("Audio/guaiwusiwang");
        // 播放死亡动画
        this.fsm.setPrams(STATE_PARAM.DEAD, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });
        // 监听死亡动画结束,nodepool回收
        this.fsm.animationCom.once(Animation.EventType.FINISHED, () => {
            this.node.active = false;
        });
    }

    showDamage(num: number): void {
        EffectManager.Instance.creatDamageNumPrefabAt(
            this.node.worldPosition,
            num
        );
    }

    GameOver(): void {
        // this.die();
        this.canMove = false;
    }
    //#endregion
}
