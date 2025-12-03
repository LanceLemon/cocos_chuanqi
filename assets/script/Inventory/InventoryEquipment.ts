import { _decorator, Component, Node } from "cc";
const { ccclass, property } = _decorator;
import { Equipment } from "db://assets/script/Inventory/Equipment";
/**
 * 单格背包框,只装装备
 */
@ccclass("InventoryEquipment")
export class InventoryEquipment extends Component {
    Equipment: Equipment;
    public stackSize: number = 0;

    constructor(equipment: Equipment) {
        super();
        this.Equipment = equipment;
    }

    AddStack() {
        this.stackSize++;
    }

    RemoveStack() {
        this.stackSize--;
    }
}
