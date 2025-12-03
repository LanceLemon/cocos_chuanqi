import { _decorator, Component, Node } from "cc";
const { ccclass, property } = _decorator;
import { Item } from "db://assets/script/Inventory/Item";

@ccclass("InventoryItem")
export class InventoryItem extends Component {
    Item: Item;
    public stackSize: number = 0;

    constructor(item: Item) {
        super();
        this.Item = item;
    }

    AddStack() {
        this.stackSize++;
    }

    RemoveStack() {
        this.stackSize--;
    }
}
