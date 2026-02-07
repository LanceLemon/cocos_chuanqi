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
    SpriteFrame,
    Prefab,
    tween,
} from "cc";
const { ccclass, property } = _decorator;
import ResourceManager from "db://assets/RunTime/ResourceManager";
import InventoryManager from "db://assets/RunTime/InventoryManager";
import levels, { IItemInfo, ILevel } from "db://assets/Levels";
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
import { AudioMgr } from "db://assets/RunTime/AudioManager";

@ccclass("GameManager")
export class GameManager extends Component {
    @property(Node)
    Map: Node = null!;

    @property(Node)
    Entry: Node = null!;

    @property(Prefab)
    slotLights: Prefab[] = [];

    @property([SpriteFrame])
    itemFrames: SpriteFrame[] = [];

    level: ILevel | null = null;

    protected async onLoad() {
        DataManager.Instance.level = levels.level1;
        await EffectManager.Instance.init();
        await InventoryManager.Instance.init();

        InventoryManager.Instance.slotLights = this.slotLights;
        InventoryManager.Instance.itemFrames = this.itemFrames;
    }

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

        //触摸监听
        // input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
        this.Map.on(Node.EventType.TOUCH_START, this.onTouchStart, this);

        EventManager.Instance.on(EVENT_ENUM.END_CARD_GUIDE, () => {
            DataManager.Instance.EndCard.active = true;
        });

        this.initLevelData();

        EventManager.Instance.on(EVENT_ENUM.GAME_OVER, () => {
            this.safeCallWeChatAPI();
        });

        AudioMgr.inst.play("Audio/beijingyinyue");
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
    @property(Prefab)
    itemPrefab = null;
    _index = 0;
    async initLevelData() {
        const level = DataManager.Instance.level;
        if (level) {
            this.clearLevel();
            this.level = level;

            DataManager.Instance.itemsInfo = level.itemsInfo;

            await InventoryManager.Instance.initInventory();
        }
    }

    async initItem() {
        const frames = InventoryManager.Instance.itemFrames;
        const { itemsInfo } = DataManager.Instance;

        const item = itemsInfo[this._index++];
        const new_item = this.createItem(this.itemPrefab, item, frames);
        tween(new_item)
            .to(0.15, { scale: v3(0.5, 0.5, 1) })
            .to(0.1, { scale: v3(1.1, 1.1, 1) })
            .to(0.1, { scale: v3(0.9, 0.9, 1) })
            .to(0.05, { scale: v3(1, 1, 1) })
            .start();

        return new_item;
    }

    private createItem(
        prefab: Prefab,
        item: IItemInfo,
        frames: SpriteFrame[]
    ): Node | null {
        if (!item) return null;

        const itemNode = instantiate(prefab);
        itemNode.name = item.itemName;
        itemNode.layer = Layers.Enum.UI_2D;
        const itemCom = itemNode.getComponent(Equipment);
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
                    InventoryManager.Instance.slotLights[EQUIPMENT_RANK.EPIC]
                );
                itemNode.addChild(slot_light_epic);
                break;
            case EQUIPMENT_RANK.RARE:
                const slot_light_rare = instantiate(
                    InventoryManager.Instance.slotLights[EQUIPMENT_RANK.RARE]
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

        return itemNode;
    }

    clearLevel() {
        DataManager.Instance.reset();
    }

    private safeCallWeChatAPI() {
        // 1. 检查是否在微信环境中
        if (typeof wx === "undefined") {
            return;
        }

        // 2. 检查API是否存在
        if (typeof wx.notifyMiniProgramPlayableStatus !== "function") {
            return;
        }

        try {
            // 3. 尝试调用API
            wx.notifyMiniProgramPlayableStatus({
                isEnd: true,
                success: () => {
                    console.log("微信API调用成功");
                },
                fail: (err) => {
                    console.error("微信API调用失败:", err);
                },
            });
        } catch (error) {
            // 4. 捕获同步错误
            console.error("调用微信API时发生异常:", error);
        }
    }
}
