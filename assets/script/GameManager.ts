import {
    _decorator,
    Component,
    Input,
    Node,
    input,
    EventKeyboard,
    KeyCode,
} from "cc";
const { ccclass, property } = _decorator;
import ResourceManager from "db://assets/RunTime/ResourceManager";
import InventoryManager from "db://assets/RunTime/InventoryManager";
import levels, { ILevel } from "db://assets/Levels";
import DataManager from "db://assets/RunTime/DataManager";
import { Item } from "db://assets/script/Inventory/Item";
import { Equipment } from "db://assets/script/Inventory/Equipment";
import { ITEM, ITEM_NAME, ITEM_SRC } from "db://assets/Enums";

@ccclass("GameManager")
export class GameManager extends Component {
    level: ILevel | null = null;
    start() {
        this.initLevel();
        input.on(Input.EventType.KEY_DOWN, (event: EventKeyboard) => {
            switch (event.keyCode) {
                case KeyCode.KEY_I:
                    DataManager.Instance.InventoryNode.active =
                        !DataManager.Instance.InventoryNode.active;
                    break;
                case KeyCode.KEY_C:
                    DataManager.Instance.EquipmentNode.active =
                        !DataManager.Instance.EquipmentNode.active;
                    break;
            }
        });
    }

    async initLevel() {
        const level = levels.level1;
        if (level) {
            this.clearLevel();
            this.level = level;

            DataManager.Instance.itemsInfo = level.itemsInfo;

            this.initItems();
        }
    }

    async initItems() {
        await InventoryManager.Instance.initInventory();
        const frames = InventoryManager.Instance.itemFrames;
        const { itemsInfo } = DataManager.Instance;

        for (let i = 0; i < itemsInfo.length; i++) {
            const item = itemsInfo[i];

            const itemNode = new Node(item.itemName);
            const itemCom = itemNode.addComponent(Equipment);
            itemCom.init(
                item.itemName,
                item.description,
                item.price,
                frames[ITEM[item.itemName]]
            );

            itemNode.setParent(DataManager.Instance.InventoryNode);
        }
    }

    clearLevel() {
        DataManager.Instance.reset();
    }
}
