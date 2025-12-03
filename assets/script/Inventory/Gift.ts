import { _decorator, Component, Node, Prefab } from "cc";
const { ccclass, property } = _decorator;

@ccclass("Gift")
export class Gift extends Component {
    @property([Prefab])
    itemPrefabs: Prefab[] = [];
    start() {
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
    }

    onTouchStart() {}
}
