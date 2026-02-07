import { _decorator, Component, Node } from "cc";
import InventoryManager from "db://assets/RunTime/InventoryManager";
const { ccclass, property } = _decorator;

@ccclass("StartCard")
export class StartCard extends Component {
    onClick() {
        InventoryManager.Instance.OpenInventory();
        this.node.parent.active = false;
    }
}
