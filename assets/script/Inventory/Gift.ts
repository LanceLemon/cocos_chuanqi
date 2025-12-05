import { _decorator, Component, Node, Prefab } from "cc";
const { ccclass, property } = _decorator;

import DataManager from "db://assets/RunTime/DataManager";
import InventoryManager from "db://assets/RunTime/InventoryManager";
import { Equipment } from "db://assets/script/Inventory/Equipment";

@ccclass("Gift")
export class Gift extends Component {
    CollectAItem() {
        const item = DataManager.Instance.dropItems.pop();
        const equipment = item?.getComponent(Equipment);
        if (equipment) {
            item.setParent(DataManager.Instance.InventoryNode);
            item.active = true;
            InventoryManager.Instance.AddEquipment(equipment);
        } else {
            console.log("物品无法收纳");
        }
    }
}
