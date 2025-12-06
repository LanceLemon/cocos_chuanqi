import {
    _decorator,
    Component,
    Input,
    Node,
    input,
    EventKeyboard,
    KeyCode,
    EventTouch,
    instantiate,
    Intersection2D,
    UITransform,
    v2,
    v3,
    Layers,
} from "cc";
const { ccclass, property } = _decorator;
import ResourceManager from "db://assets/RunTime/ResourceManager";
import InventoryManager from "db://assets/RunTime/InventoryManager";
import levels, { ILevel } from "db://assets/Levels";
import DataManager from "db://assets/RunTime/DataManager";
import { Item } from "db://assets/script/Inventory/Item";
import { Equipment } from "db://assets/script/Inventory/Equipment";
import { ITEM, ITEM_NAME, ITEM_SRC, EQUIPMENT_RANK } from "db://assets/Enums";
import EffectManager from "db://assets/RunTime/EffectManager";

import EventManager from "db://assets/RunTime/EventManager";
import {
    EVENT_ENUM,
    STATE_PARAM,
    FSM_PARAM_TYPE,
    PHY_GROUP,
} from "db://assets/Enums";

@ccclass("GameManager")
export class GameManager extends Component {
    @property(Node)
    Map: Node = null!;

    @property(Node)
    Entry: Node = null!;

    level: ILevel | null = null;

    start() {
        // 监听按键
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

        InventoryManager.Instance.init();

        //触摸监听
        // input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
        this.Map.on(Node.EventType.TOUCH_START, this.onTouchStart, this);

        EventManager.Instance.on(EVENT_ENUM.END_CARD_GUIDE, () => {
            DataManager.Instance.EndCard.active = true;
        });

        this.Entry.active = false;

        this.scheduleOnce(() => {
            this.initLevel();
        }, 2);
    }

    onTouchStart(event: EventTouch) {
        const touchPos = event.getUILocation();
        EffectManager.Instance.playClick(touchPos);

        let touch_pos = this.Map.parent
            .getComponent(UITransform)
            .convertToNodeSpaceAR(v3(touchPos.x, touchPos.y, 0));

        // DataManager.Instance.playerTargetPos.set(touchPos.x, touchPos.y, 0);
        // EventManager.Instance.emit(EVENT_ENUM.PLAYER_MOVE, touchPos);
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
            itemNode.layer = Layers.Enum.UI_2D;
            const itemCom = itemNode.addComponent(Equipment);
            const itemIcon = frames.find((f) => item.imageSrc === f.name);
            itemCom.init(
                item.itemName,
                item.description,
                item.price,
                itemIcon,
                item.type,
                item.rank || EQUIPMENT_RANK.UNKNOWN
            );
            //添加发光框
            switch (item.rank) {
                case EQUIPMENT_RANK.EPIC:
                    const slot_light_epic = instantiate(
                        InventoryManager.Instance.slotLights[
                            EQUIPMENT_RANK.EPIC
                        ]
                    );
                    itemNode.addChild(slot_light_epic);
                    break;
                case EQUIPMENT_RANK.RARE:
                    const slot_light_rare = instantiate(
                        InventoryManager.Instance.slotLights[
                            EQUIPMENT_RANK.RARE
                        ]
                    );
                    itemNode.addChild(slot_light_rare);
                    break;
                case EQUIPMENT_RANK.LEGENDARY:
                    const slot_light_legendary = instantiate(
                        InventoryManager.Instance.slotLights[
                            EQUIPMENT_RANK.LEGENDARY
                        ]
                    );
                    itemNode.addChild(slot_light_legendary);
                    break;
            }

            itemNode.active = false;

            DataManager.Instance.dropItems.push(itemNode);
        }
    }

    clearLevel() {
        DataManager.Instance.reset();
    }
}
