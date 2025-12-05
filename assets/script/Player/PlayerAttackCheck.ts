import { _decorator, Component, Node } from "cc";
const { ccclass, property } = _decorator;
import EventManager from "db://assets/RunTime/EventManager";
import {
    EVENT_ENUM,
    STATE_PARAM,
    FSM_PARAM_TYPE,
    PHY_GROUP,
} from "db://assets/Enums";
import DataManager from "db://assets/RunTime/DataManager";
@ccclass("PlayerAttackCheck")
export class PlayerAttackCheck extends Component {
    attackRadius = DataManager.playerAttackRadius;

    start() {}

    update(deltaTime: number) {}

    checkPlayerAttack(): void {
        EventManager.Instance.emit(
            EVENT_ENUM.PLAYER_ATTACK_CHECK,
            this.node.worldPosition,
            this.attackRadius
        );
    }
}
