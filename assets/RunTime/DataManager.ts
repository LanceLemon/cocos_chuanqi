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
import EffectManager from "./EffectManager";
import { GameManager } from "db://assets/script/GameManager";
import { IItemInfo } from "db://assets/Levels";

export default class DataManager extends Singleton {
    static get Instance() {
        return super.GetInstance<DataManager>();
    }

    itemsInfo: Array<IItemInfo> = [];

    reset() {
        console.warn("reset");
    }

    async init() {}

    private _enemies: Array<Node> = [];

    get Enemies(): Array<Node> {
        // this.sortEnemies();
        return this._enemies;
    }

    set Enemies(value: Array<Node>) {
        this._enemies = value;
    }
    _gameManager;
    public get GameManager() {
        if (this._gameManager == null) {
            const Main = find("Main");
            this._gameManager = Main.getComponent(GameManager);
        }
        if (this._gameManager == null) {
            console.error("game Manager is null");
        }
        return this._gameManager;
    }

    private _inventoryNode: Node;
    public get InventoryNode() {
        if (this._inventoryNode == null)
            this._inventoryNode = find("Canvas/Character_State_Card/Inventory");
        return this._inventoryNode;
    }

    private _equipmentNode: Node;
    public get EquipmentNode() {
        if (this._equipmentNode == null)
            this._equipmentNode = find("Canvas/Character_State_Card/Equipment");
        return this._equipmentNode;
    }
}
