import {
    _decorator,
    Component,
    director,
    Node,
    Vec3,
    Vec2,
    instantiate,
    Layers,
} from "cc";
import { EVENT_ENUM, SCENE_ENUM } from "db://assets/Enums";
import ResourceManager from "db://assets/RunTime/ResourceManager";
import InventoryManager from "db://assets/RunTime/InventoryManager";
import levels, { ILevel } from "db://assets/Levels";
import DataManager from "db://assets/RunTime/DataManager";
import { Item } from "db://assets/script/Inventory/Item";
import { Equipment } from "db://assets/script/Inventory/Equipment";
import { ITEM, ITEM_NAME, ITEM_SRC, EQUIPMENT_RANK } from "db://assets/Enums";
import EffectManager from "db://assets/RunTime/EffectManager";

import EventManager from "db://assets/RunTime/EventManager";

const { ccclass, property } = _decorator;

@ccclass("StartManager")
export class StartManager extends Component {
    @property(Node)
    player: Node = null;
    @property(Node)
    doYouWantEntry: Node = null;
    @property(Node)
    Main: Node = null;

    protected async onLoad() {
        // this.doYouWantEntry.active = false;
        //初始化数据

        // await this.preLoadMain();

        this.Main.active = false;
    }

    private async preLoadMain() {
        director.preloadScene(SCENE_ENUM.Main, (err) => {
            if (err) {
                console.error("预加载场景失败:", err);
            } else {
                console.log("主场景预加载完成");
            }
        });
    }

    areaClick() {
        const touchPos = this.node.worldPosition.clone();
        // EffectManager.Instance.playClick(new Vec2(touchPos.x, touchPos.y));

        EventManager.Instance.emit(EVENT_ENUM.PLAYER_MOVE, touchPos);

        this.scheduleOnce(() => {
            this.doYouWantToEntry();
        }, 1);
    }

    doYouWantToEntry() {
        this.scheduleOnce(() => {
            this.doYouWantEntry.active = true;
        }, 1);
        this.node.getChildByName("Guide").active = false;
    }

    handleEntry() {
        EventManager.Instance.clear();
        // director.loadScene(SCENE_ENUM.Main);
        this.Main.active = true;
        this.doYouWantEntry.active = false;
    }
    handleEntryCancel() {
        this.doYouWantEntry.active = false;
    }

    protected start(): void {}
}
