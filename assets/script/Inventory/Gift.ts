import { _decorator, Component, Node, Prefab } from "cc";
import { AUDIO, EVENT_ENUM } from "db://assets/Enums";
const { ccclass, property } = _decorator;

import DataManager from "db://assets/RunTime/DataManager";
import EffectManager from "db://assets/RunTime/EffectManager";
import EventManager from "db://assets/RunTime/EventManager";
import InventoryManager from "db://assets/RunTime/InventoryManager";
import { Equipment } from "db://assets/script/Inventory/Equipment";

@ccclass("Gift")
export class Gift extends Component {
    canCollect: boolean = true;

    start() {
        EventManager.Instance.on(EVENT_ENUM.RESUME_GUIDE, () => {
            this.stopCollect();
        });
        EventManager.Instance.on(EVENT_ENUM.STOP_GUIDE, () => {
            this.startCollect();
        });
    }
    CollectAItem() {
        if (!this.canCollect) return;

        const item = DataManager.Instance.dropItems.pop();
        const equipment = item?.getComponent(Equipment);
        EffectManager.Instance.playAudio(AUDIO.openBox);
        if (equipment) {
            item.setParent(DataManager.Instance.InventoryNode);
            item.active = true;
            InventoryManager.Instance.AddEquipment(equipment);
        } else {
            EventManager.Instance.emit(EVENT_ENUM.END_CARD_GUIDE);
            console.log("物品无法收纳");
        }
    }

    stopCollect() {
        this.canCollect = false;
    }
    startCollect() {
        this.canCollect = true;
    }
}
