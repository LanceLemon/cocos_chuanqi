import { _decorator, Component, Node, Vec2 } from "cc";
import { EVENT_ENUM } from "db://assets/Enums";
import DataManager from "db://assets/RunTime/DataManager";
import EventManager from "db://assets/RunTime/EventManager";
const { ccclass, property } = _decorator;

@ccclass("DropItemsManager")
export class DropItemsManager extends Component {
    start() {}

    update(deltaTime: number) {
        if (
            Vec2.distance(
                DataManager.Instance.PlayerNode.worldPosition,
                this.node.worldPosition
            ) < 200
        ) {
            EventManager.Instance.emit(EVENT_ENUM.END_CARD_GUIDE);
            this.node.active = false;
        }
    }
}
