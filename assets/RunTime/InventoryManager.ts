import Singleton from "../Base/Singleton";
import {
    _decorator,
    Component,
    Node,
    Sprite,
    SpriteFrame,
    UITransform,
    Vec3,
    AudioClip,
    Prefab,
    Button,
    instantiate,
    RichText,
} from "cc";
import {
    AUDIO,
    EQUIPMENT_RANK,
    EQUIPMENT_TYPE,
    EVENT_ENUM,
    ITEM_NAME,
    ITEM_TYPE,
} from "../Enums";
import ResourceManager from "db://assets/RunTime/ResourceManager";
import { Equipment } from "db://assets/script/Inventory/Equipment";
import { Item } from "db://assets/script/Inventory/Item";
import { InventoryItem } from "db://assets/script/Inventory/InventoryItem";
import { InventoryEquipment } from "db://assets/script/Inventory/InventoryEquipment";
import DataManager from "db://assets/RunTime/DataManager";
import EventManager from "db://assets/RunTime/EventManager";
import EffectManager from "db://assets/RunTime/EffectManager";
import { AudioMgr } from "db://assets/RunTime/AudioManager";
import { Card } from "db://assets/script/Card/Card";

export interface IInventoryItem {}

export default class InventoryManager extends Singleton {
    static get Instance() {
        return super.GetInstance<InventoryManager>();
    }

    suitReadyToEquip: Equipment;
    suitEquiped: Equipment;
    suitTakenOff: Equipment;

    private _equipments: Array<Equipment> = [];
    private _items: Array<Item> = [];

    public invetoryItems: Array<InventoryItem> = [];
    public invetoryEquipments: Array<InventoryEquipment> = [];

    public InventoryItemDict: Map<Item, InventoryItem> = new Map();
    public InventoryEquipmentDict: Map<Equipment, InventoryEquipment> =
        new Map();

    async init() {
        //隐藏界面
        DataManager.Instance.EquipmentNode.active = true;
        DataManager.Instance.InventoryNode.active = true;
        DataManager.Instance.DropItemsLayer.active = false;

        EventManager.Instance.on(EVENT_ENUM.PLAYER_GET_BOX, () => {
            DataManager.Instance.BoxButton.active = true;
        });
    }

    async initInventory() {}
    AddEquipment(equipment: Equipment) {
        if (this.InventoryEquipmentDict.has(equipment)) {
            this.InventoryEquipmentDict.get(equipment).stackSize++;
        } else {
            let inventoryEquipment = new InventoryEquipment(equipment);
            this.InventoryEquipmentDict.set(equipment, inventoryEquipment);
            this.invetoryEquipments.push(inventoryEquipment);
        }

        if (this.InventoryEquipmentDict.size >= 5) {
            EventManager.Instance.emit(EVENT_ENUM.EQUIPED_TO_TEETH);
        }
    }

    // // 改写为泛型方法
    // AddItem<T extends IInventoryItem>(item: T): void {
    //     // 判断是否是 Equipment 类型
    //     if (item instanceof Equipment) {
    //         if (this.InventoryEquipmentDict.has(item)) {
    //             this.InventoryEquipmentDict.get(item).stackSize++;
    //         } else {
    //             let inventoryEquipment = new InventoryEquipment(item);
    //             this.InventoryEquipmentDict.set(item, inventoryEquipment);
    //             this.invetoryEquipments.push(inventoryEquipment);
    //         }

    //         // 如果是套装类型，触发套装提示
    //         if (item.type === EQUIPMENT_TYPE.SUIT) {
    //             console.log("New Suit");
    //             this.AlertSuitEquip(item);
    //         }
    //     }
    //     // 判断是否是 Card 类型
    //     else if (item instanceof Card) {
    //         // 假设 Card 也有类似的库存管理需求
    //         if (this.InventoryItemDict.has(item)) {
    //             this.InventoryItemDict.get(item).stackSize++;
    //         } else {
    //             let inventoryItem = new InventoryItem(item); // 假设有 InventoryItem 类处理 Card
    //             this.InventoryItemDict.set(item, inventoryItem);
    //             this.invetoryItems.push(inventoryItem);
    //         }

    //         console.log("Added Card to inventory:", item.itemName);
    //     }
    //     // 其他类型默认不处理
    //     else {
    //         console.warn("Unsupported item type:", item);
    //     }
    // }

    RemoveEquipment(equipment: Equipment) {
        if (this.InventoryEquipmentDict.has(equipment)) {
            let inventoryEquipment = this.InventoryEquipmentDict.get(equipment);
            inventoryEquipment.RemoveStack();
            if (inventoryEquipment.stackSize <= 0) {
                this.InventoryEquipmentDict.delete(equipment);
                this.invetoryEquipments = this.invetoryEquipments.splice(
                    this.invetoryEquipments.indexOf(inventoryEquipment),
                    1,
                );
            }
        }

        console.log(this.InventoryEquipmentDict);
    }

    EquipEquipment(equipment: Equipment) {
        if (!equipment) return;

        console.warn("Equip " + equipment?.itemName);
        const { Character } = DataManager.Instance;

        if (equipment?.type === EQUIPMENT_TYPE.SUIT) {
            this.suitEquiped = equipment;
            this.suitReadyToEquip = null;
            this.changeCharacterLook(equipment, Character);
        }
    }

    private changeCharacterLook(equipment: Equipment, Character: Node) {
        switch (equipment?.itemName) {
            case ITEM_NAME.suit_1:
                Character.children.forEach((child) => {
                    child.active = false;
                });
                Character.children[1].active = true;

                break;
            case ITEM_NAME.suit_2:
                Character.children.forEach((child) => {
                    child.active = false;
                });
                Character.children[2].active = true;
                break;
            case ITEM_NAME.suit_3:
                Character.children.forEach((child) => {
                    child.active = false;
                });
                Character.children[3].active = true;
                break;
            case ITEM_NAME.suit_4:
                Character.children.forEach((child) => {
                    child.active = false;
                });
                Character.children[4].active = true;
                break;
            default:
                console.error("No suit equip");
                break;
        }
    }

    OpenInventory() {
        DataManager.Instance.EquipmentNode.active = true;
        DataManager.Instance.InventoryNode.active = true;

        AudioMgr.inst.playOneShot("Audio/baoxiangdakai");
    }
    CloseInventory() {
        DataManager.Instance.EquipmentNode.active = false;
        DataManager.Instance.InventoryNode.active = false;

        AudioMgr.inst.playOneShot("Audio/baoxiangdakai");
    }

    suitEquipConfirm() {
        const children = DataManager.Instance.Character.children;
        for (let i = 0; i < children.length; i++) {
            const child = children[i];
            if (child.name == this.suitReadyToEquip.node.name) {
                child.active = true;
            } else {
                child.active = false;
            }
        }
    }
    suitEquipCancel() {
        DataManager.Instance.DressUpConfirm.node.off(
            Button.EventType.CLICK,
            () => {
                this.EquipEquipment(this.suitReadyToEquip);
                this.suitEquipCancel();
            },
            this,
        );

        DataManager.Instance.DressUpNow.getChildByName("Icon").children.forEach(
            (child) => {
                child.destroy();
            },
        );
        this.suitReadyToEquip = null;
        DataManager.Instance.DressUpNow.active = false;
    }
}
