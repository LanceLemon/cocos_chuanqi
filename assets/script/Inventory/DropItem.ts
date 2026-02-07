import {
    _decorator,
    Component,
    Node,
    Input,
    EventTouch,
    Camera,
    Vec3,
    Vec2,
} from "cc";
import DataManager from "db://assets/RunTime/DataManager";
import EffectManager from "db://assets/RunTime/EffectManager";
import EventManager from "db://assets/RunTime/EventManager";
import { EVENT_ENUM } from "db://assets/Enums";
const { ccclass, property } = _decorator;

@ccclass("DropItem")
export class DropItem extends Component {
    @property(Camera)
    private mainCamera: Camera = null;
    start() {
        this.node.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
    }

    onTouchStart(event: EventTouch) {
        const screenPos = event.getLocation();
        const screenPoint = new Vec3(screenPos.x, screenPos.y, 0);
        const worldPos = this.mainCamera.screenToWorld(screenPoint);
        EffectManager.Instance.playClick(new Vec2(worldPos.x, worldPos.y));

        const touchPos = this.node.worldPosition;
        DataManager.Instance.playerTargetPos.set(touchPos.x, touchPos.y, 0);
        EventManager.Instance.emit(EVENT_ENUM.PLAYER_MOVE, touchPos);
    }
}
