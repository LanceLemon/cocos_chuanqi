import {
    _decorator,
    Node,
    Component,
    Vec3,
    SphereCollider,
    ITriggerEvent,
    CCInteger,
    Prefab,
    Animation,
    RigidBody,
    geometry,
    physics,
    Input,
    EventTouch,
} from "cc";
const { ccclass, property } = _decorator;
import {
    ENTITY_TYPE,
    PHY_GROUP,
    EVENT_ENUM,
    FSM_PARAM_TYPE,
    STATE_PARAM,
} from "db://assets/Enums";
import EventManager from "db://assets/RunTime/EventManager";
import DataManager from "../../RunTime/DataManager";
import IEnemy from "../../Base/IEnemy";
import { Player } from "../../script/Player/Player";
import { EnemyManager } from "db://assets/script/Enemy/EnemyManager";
import { ZombieStateMachine } from "db://assets/script/Enemy/ZombieStateMachine";
import EffectManager from "db://assets/RunTime/EffectManager";

@ccclass("Enemy")
export class Enemy extends Component implements IEnemy {
    @property(Prefab)
    coinPrefab: Prefab = null!;

    _collider: SphereCollider = null!;
    _rigidbody: RigidBody = null!;

    _rotateDir: Vec3 = new Vec3();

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
    _hp: number = 3;
    maxHp: number = 3;

    constructor(enemyType: ENTITY_TYPE) {
        super();
        this.enemyType = enemyType;
    }

    protected onLoad(): void {
        this.init();
        this._rigidbody = this.node.getComponent(RigidBody);
        this._collider = this.node.getComponent(SphereCollider);
        this._collider?.on("onTriggerEnter", this.onTriggerEnter, this);
        this.fsm = this.node.addComponent(ZombieStateMachine);
        this.fsm.init();
    }
    start() {
        EventManager.Instance.on(EVENT_ENUM.GAME_OVER, this.GameOver, this);
        this.fsm.setPrams(STATE_PARAM.IDLE, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });
    }

    //注意因为受nodepool管理,要记得在Nodepool.get时重置状态
    protected onEnable(): void {
        this._hp = this.maxHp;
        this.canMove = true;
        this.isAlive = true;

        this._collider && (this._collider.enabled = true);
        this._collider?.on("onTriggerEnter", this.onTriggerEnter, this);
        this.node.on(Input.EventType.TOUCH_START, this.onTouchStart, this);

        this.fsm.setPrams(STATE_PARAM.IDLE, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });

        EventManager.Instance.once(
            EVENT_ENUM.PLAYER_ATTACK_CHECK,
            (playerPos: Vec3, attackRadius: number) => {
                const dis = Vec3.distance(this.node.worldPosition, playerPos);
                if (dis < attackRadius) {
                    this.getDamage(1);
                } else {
                    console.log("no attack with distance", dis);
                }
            }
        );
    }

    update(deltaTime: number) {
        if (!this.canMove) return;
    }

    protected onDestroy(): void {
        this._collider?.off("onTriggerEnter", this.onTriggerEnter, this);
    }

    protected onDisable(): void {
        DataManager.Instance.Enemies = DataManager.Instance.Enemies.slice(
            DataManager.Instance.Enemies.indexOf(this.node),
            1
        );
        this._collider?.off("onTriggerEnter", this.onTriggerEnter, this);
    }

    onTouchStart(event: EventTouch) {
        const touchPos = event.getUILocation();
        EffectManager.Instance.playClick(touchPos);
        const targetPos = new Vec3(
            this.node.worldPosition.x - 64,
            this.node.worldPosition.y - 128,
            0
        );

        //对存活的敌人自动追踪并攻击
        if (this.isAlive) {
            EventManager.Instance.emit(EVENT_ENUM.PLAYER_MOVE, targetPos);
            EventManager.Instance.emit(EVENT_ENUM.PLAYER_AUTO_ATTACK, this);
        }
    }

    onTriggerEnter(event: ITriggerEvent) {
        if (event.otherCollider.getGroup() == PHY_GROUP.P_BULLET) {
            // this.getDamage(1);
        } else if (event.otherCollider.getGroup() == PHY_GROUP.PLAYER) {
            this.doDamage();
        } else if (event.otherCollider.getGroup() == PHY_GROUP.DEFAULT) {
        }
    }

    init(): void {}
    //#region 常规行为
    moving(deltaTime: number, speed: number = 5) {
        if (!this.canMove) return;
        this.isMoving = true;
    }

    stopMoving(): void {
        this.isMoving = false;
    }

    attack(): void {}

    getDamage(num: number): void {
        if (!this.canGetHurt) return;

        this._hp -= num;
        if (this._hp <= 0) {
            this._hp = 0;
            this.die();
        }
        this.showDamage(num);

        this.fsm.setPrams(STATE_PARAM.HURT, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });
    }

    doDamage(): void {}

    die(): void {
        this.canMove = false; // 停止移动
        this.canGetHurt = false;
        this.isAlive = false;
        // 禁用碰撞器和触摸监听
        this._collider && (this._collider.enabled = false); // 禁用碰撞器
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

        // 播放死亡动画
        this.fsm.setPrams(STATE_PARAM.DEAD, {
            type: FSM_PARAM_TYPE.TRIGGER,
            value: true,
        });
        // 监听死亡动画结束,nodepool回收
        this.fsm.animationCom.once(Animation.EventType.FINISHED, () => {
            EnemyManager.Instance.recycleEnemy(this.node);
        });
    }

    showDamage(num: number): void {
        EffectManager.Instance.creatDamageNumAt(this.node.worldPosition, num);
    }

    GameOver(): void {
        this.die();
        this.canMove = false;
    }
    //#endregion
}
