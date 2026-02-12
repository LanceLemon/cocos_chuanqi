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
import InventoryManager from "db://assets/RunTime/InventoryManager";
import levels, { IItemInfo, ILevel } from "db://assets/Levels";
import DataManager from "db://assets/RunTime/DataManager";
import EffectManager from "db://assets/RunTime/EffectManager";

import EventManager from "db://assets/RunTime/EventManager";
import { EVENT_ENUM } from "db://assets/Enums";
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

        EventManager.Instance.on(EVENT_ENUM.GAME_OVER, () => {
            this.safeCallWeChatAPI();
        });

        EventManager.Instance.on(EVENT_ENUM.EQUIPED_TO_TEETH, () => {
            this.scheduleOnce(() => {
                InventoryManager.Instance.CloseInventory();
            }, 2);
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
