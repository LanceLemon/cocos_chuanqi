import { _decorator, Component, Node, Animation } from "cc";
const { ccclass, property } = _decorator;
import EventManager from "db://assets/RunTime/EventManager";
import {
    EVENT_ENUM,
    STATE_PARAM,
    FSM_PARAM_TYPE,
    PHY_GROUP,
    AUDIO,
} from "db://assets/Enums";
import DataManager from "db://assets/RunTime/DataManager";
import EffectManager from "db://assets/RunTime/EffectManager";
import { AudioMgr } from "db://assets/RunTime/AudioManager";
@ccclass("EnemyAttackCheck")
export class EnemyAttackCheck extends Component {
    attackRadius = DataManager.playerAttackRadius;

    @property(Animation)
    attackEffect: Animation = null;

    attackEfect() {
        this.attackEffect.play();
        AudioMgr.inst.playOneShot("Audio/daokanyinxiao");

        console.warn("enenmy攻击");
    }

    checkEnemyAttack(): void {
        EventManager.Instance.emit(
            EVENT_ENUM.ENEMY_ATTACK_CHECK,
            this.node.worldPosition,
            this.attackRadius
        );
    }
}
