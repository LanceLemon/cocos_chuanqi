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

export default class InventoryManager extends Singleton {
    static get Instance() {
        return super.GetInstance<InventoryManager>();
    }

    itemFrames: SpriteFrame[] = [];
    slotLights: Prefab[] = [];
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
        DataManager.Instance.EquipmentNode.active = false;
        DataManager.Instance.InventoryNode.active = false;
        DataManager.Instance.DropItemsLayer.active = false;
        DataManager.Instance.BoxButton.active = false;
        DataManager.Instance.DressUpNow.active = false;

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
        if (equipment.type === EQUIPMENT_TYPE.SUIT) {
            console.log("New Suit");
            this.AlertSuitEquip(equipment);
        }
    }

    private AlertSuitEquip(equipment: Equipment) {
        switch (equipment.equipmentRank) {
            case EQUIPMENT_RANK.EPIC:
            case EQUIPMENT_RANK.LEGENDARY:
            case EQUIPMENT_RANK.RARE:
                //清除要穿的套装
                if (this.suitReadyToEquip) this.suitEquipCancel();
                //填充套装图标,提示穿戴
                const icon = instantiate(equipment.node);
                icon.setParent(
                    DataManager.Instance.DressUpNow.getChildByName("Icon")
                );
                icon.setPosition(-1, 1.7);
                icon.children[0].scale = new Vec3(0.85, 0.85, 0.85);
                DataManager.Instance.DressUpNow.active = true;
                this.suitReadyToEquip = equipment;

                DataManager.Instance.DressUpNow.getChildByName(
                    "RichText"
                ).getComponent(
                    RichText
                ).string = `<outline color=black width=2><color=#0cda2eff>${equipment.itemName}</color></outline>`;
                //监听按钮点击
                DataManager.Instance.DressUpConfirm.node.on(
                    Button.EventType.CLICK,
                    () => {
                        if (
                            this.suitReadyToEquip?.itemName === ITEM_NAME.suit_4
                        )
                            InventoryManager.Instance.CloseInventory();
                        this.EquipEquipment(this.suitReadyToEquip);
                        this.suitEquipCancel();
                        AudioMgr.inst.playOneShot("Audio/yifushengyin");
                        EventManager.Instance.emit(EVENT_ENUM.STOP_GUIDE);
                    },
                    this
                );
                EventManager.Instance.emit(EVENT_ENUM.RESUME_GUIDE);

                console.log("Want to dress " + this.suitReadyToEquip.node.name);
                break;

            default:
                this.suitEquipCancel();
                break;
        }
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
            this
        );

        DataManager.Instance.DressUpNow.getChildByName("Icon").children.forEach(
            (child) => {
                child.destroy();
            }
        );
        this.suitReadyToEquip = null;
        DataManager.Instance.DressUpNow.active = false;
    }
}
