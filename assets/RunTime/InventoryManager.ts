import Singleton from "../Base/Singleton";
import {
    _decorator,
    Component,
    Node,
    sp,
    Sprite,
    resources,
    SpriteFrame,
    UITransform,
    Layers,
    Vec3,
    Size,
    AudioClip,
    find,
    Camera,
} from "cc";
import { EVENT_ENUM } from "../Enums";
import ResourceManager from "db://assets/RunTime/ResourceManager";
import { Equipment } from "db://assets/script/Inventory/Equipment";
import { Item } from "db://assets/script/Inventory/Item";
import { InventoryItem } from "db://assets/script/Inventory/InventoryItem";
import { InventoryEquipment } from "db://assets/script/Inventory/InventoryEquipment";
import DataManager from "db://assets/RunTime/DataManager";

export default class InventoryManager extends Singleton {
    static get Instance() {
        return super.GetInstance<InventoryManager>();
    }

    itemFrames: SpriteFrame[] = [];

    private _equipments: Array<Equipment> = [];
    private _items: Array<Item> = [];

    public invetoryItems: Array<InventoryItem> = [];
    public invetoryEquipments: Array<InventoryEquipment> = [];

    public InventoryItemDict: Map<Item, InventoryItem> = new Map();
    public InventoryEquipmentDict: Map<Equipment, InventoryEquipment> =
        new Map();

    async init() {}

    async initInventory() {
        this.itemFrames = await ResourceManager.Instance.loadDir(
            "img/内观/背包物品"
        );
        console.log(this.itemFrames.length);
    }
    AddEquipment(equipment: Equipment) {
        if (this.InventoryEquipmentDict.has(equipment)) {
            this.InventoryEquipmentDict.get(equipment).stackSize++;
        } else {
            let inventoryEquipment = new InventoryEquipment(equipment);
            this.InventoryEquipmentDict.set(equipment, inventoryEquipment);
            this.invetoryEquipments.push(inventoryEquipment);
        }

        console.log(this.InventoryEquipmentDict);
    }

    RemoveEquipment(equipment: Equipment) {
        if (this.InventoryEquipmentDict.has(equipment)) {
            let inventoryEquipment = this.InventoryEquipmentDict.get(equipment);
            inventoryEquipment.RemoveStack();
            if (inventoryEquipment.stackSize <= 0) {
                this.InventoryEquipmentDict.delete(equipment);
                this.invetoryEquipments = this.invetoryEquipments.splice(
                    this.invetoryEquipments.indexOf(inventoryEquipment),
                    1
                );
            }
        }

        console.log(this.InventoryEquipmentDict);
    }
}
