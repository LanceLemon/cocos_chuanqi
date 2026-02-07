import { _decorator, Component, Node, Prefab } from "cc";
import { AUDIO, EVENT_ENUM } from "db://assets/Enums";
import { AudioMgr } from "db://assets/RunTime/AudioManager";
const { ccclass, property } = _decorator;

import DataManager from "db://assets/RunTime/DataManager";
import EffectManager from "db://assets/RunTime/EffectManager";
import EventManager from "db://assets/RunTime/EventManager";
import InventoryManager from "db://assets/RunTime/InventoryManager";
import { GameManager } from "db://assets/script/GameManager";
import { Equipment } from "db://assets/script/Inventory/Equipment";

@ccclass("Gift")
export class Gift extends Component {
    canCollect: boolean = true;

    @property(GameManager)
    gameManager: GameManager;

    start() {
        EventManager.Instance.on(EVENT_ENUM.RESUME_GUIDE, () => {
            this.stopCollect();
        });
        EventManager.Instance.on(EVENT_ENUM.STOP_GUIDE, () => {
            this.startCollect();
        });
    }
    _index = 1;
    async CollectAItem() {
        if (!this.canCollect) return;

        this.node.getChildByName("手套").active = false;

        // const item = DataManager.Instance.dropItems.shift();
        const item = await this.gameManager.initItem();
        const equipment = item?.getComponent(Equipment);
        AudioMgr.inst.playOneShot("Audio/baoxiangdakai");
        if (equipment) {
            item.setParent(DataManager.Instance.InventoryNode);
            item.active = true;
            InventoryManager.Instance.AddEquipment(equipment);

            const slots =
                DataManager.Instance.EquipmentNode.getChildByName("Slots");
            switch (this._index) {
                case 1:
                    slots.children[0].active = true;
                    item.active = false;
                    break;
                case 6:
                    slots.children[1].active = true;
                    item.active = false;

                    break;
                case 12:
                    slots.children[2].active = true;
                    item.active = false;
                    break;
                case 14:
                    slots.children[7].active = true;
                    item.active = false;
                    break;
                case 18:
                    item.active = false;
                    slots.children[11].active = true;
                    break;
            }
        } else {
            // EventManager.Instance.emit(EVENT_ENUM.END_CARD_GUIDE);
            // console.log("物品无法收纳");
            InventoryManager.Instance.CloseInventory();
        }

        this._index++;
    }

    stopCollect() {
        this.canCollect = false;
    }
    startCollect() {
        this.canCollect = true;
    }
}
