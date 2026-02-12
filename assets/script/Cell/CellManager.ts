import {
    _decorator,
    Component,
    instantiate,
    Node,
    Prefab,
    tween,
    Vec3,
} from "cc";
const { ccclass, property } = _decorator;

@ccclass("CellManager")
export class CellManager extends Component {
    @property(Prefab)
    cellPrefab: Prefab = null;

    createCellAt(x: number, y: number, z?: number): Node {
        const cell = instantiate(this.cellPrefab);
        this.node.addChild(cell);
        cell.setPosition(x, y, z);
        cell.setScale(0, 0);

        tween(cell).to(1, { scale: Vec3.ONE }, { easing: "quartOut" }).start();

        return cell;
    }
}
