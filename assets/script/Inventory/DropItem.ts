import { _decorator, Component, Node, Input, EventTouch } from "cc";
import DataManager from "db://assets/RunTime/DataManager";
import EffectManager from "db://assets/RunTime/EffectManager";
import EventManager from "db://assets/RunTime/EventManager";
import { EVENT_ENUM } from "db://assets/Enums";
const { ccclass, property } = _decorator;

@ccclass("DropItem")
export class DropItem extends Component {
    start() {
        this.node.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
    }

    onTouchStart(event: EventTouch) {
        const touchPos = event.getUILocation();
        EffectManager.Instance.playClick(touchPos);

        DataManager.Instance.playerTargetPos.set(touchPos.x, touchPos.y, 0);
        EventManager.Instance.emit(EVENT_ENUM.PLAYER_MOVE, touchPos);
    }
}
