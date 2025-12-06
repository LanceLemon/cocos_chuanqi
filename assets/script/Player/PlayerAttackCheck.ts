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
@ccclass("PlayerAttackCheck")
export class PlayerAttackCheck extends Component {
    attackRadius = DataManager.playerAttackRadius;

    @property(Animation)
    attackEffect: Animation = null;

    start() {}

    update(deltaTime: number) {}

    attackEfect() {
        this.attackEffect.play();
        EffectManager.Instance.playAudio(AUDIO.attack);
    }

    checkPlayerAttack(): void {
        EventManager.Instance.emit(
            EVENT_ENUM.PLAYER_ATTACK_CHECK,
            this.node.worldPosition,
            this.attackRadius
        );
    }
}
