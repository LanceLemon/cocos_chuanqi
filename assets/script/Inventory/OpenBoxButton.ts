import { _decorator, Component, Node } from "cc";
import InventoryManager from "db://assets/RunTime/InventoryManager";
const { ccclass, property } = _decorator;

@ccclass("OpenBox")
export class OpenBox extends Component {
    openBox() {
        InventoryManager.Instance.OpenInventory();
        this.node.parent.active = false;
    }
}
