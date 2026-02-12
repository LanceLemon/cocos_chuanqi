import { _decorator, Component, Node, Event, Enum, Prefab } from "cc";
const { ccclass, property } = _decorator;

export class CellEvent extends Event {
    public detail: Cell = null;
    constructor(name: string, bubble?: boolean, cell?: Cell) {
        super(name, bubble);
        this.detail = cell;
    }
}

@ccclass("Cell")
export class Cell extends Component {
    @property(Prefab)
    slot_1: Prefab = null;

    start() {
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
    }

    onTouchStart() {
        this.node.emit("cell-touch-start", this);
    }
}
