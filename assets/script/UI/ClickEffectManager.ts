import {
    _decorator,
    Component,
    EventTouch,
    Input,
    input,
    Node,
    Vec2,
    Animation,
} from "cc";
const { ccclass, property } = _decorator;

@ccclass("ClickEffectManager")
export class ClickEffectManager extends Component {
    @property(Animation)
    clickAnim: Animation = null;

    start() {
        this.node.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Input.EventType.TOUCH_END, this.onOtherTouch, this);
        this.node.on(Input.EventType.TOUCH_MOVE, this.onOtherTouch, this);
    }

    _pos: Vec2 = new Vec2();
    onTouchStart(event: EventTouch) {
        event.preventSwallow = true;
        event.getUILocation(this._pos);
        this.clickAnim.node.setWorldPosition(this._pos.x, this._pos.y, 0);
        this.clickAnim.play();
    }

    onOtherTouch(event: EventTouch) {
        event.preventSwallow = true;
    }
}
