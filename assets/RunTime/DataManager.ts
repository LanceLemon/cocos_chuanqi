import Singleton from "../Base/Singleton";
import {
    _decorator,
    Component,
    Node,
    Vec3,
    AudioClip,
    find,
    Camera,
    Button,
} from "cc";
import { EVENT_ENUM } from "../Enums";
import ResourceManager from "db://assets/RunTime/ResourceManager";
import EffectManager from "./EffectManager";
import { GameManager } from "db://assets/script/GameManager";
import { IItemInfo } from "db://assets/Levels";
import { Enemy } from "db://assets/script/Enemy/Enemy";

export default class DataManager extends Singleton {
    static get Instance() {
        return super.GetInstance<DataManager>();
    }

    itemsInfo: Array<IItemInfo> = [];

    reset() {
        console.warn("reset");
    }

    async init() {}

    //#region 敌人和玩家管理
    private _enemies: Array<Node> = [];

    playerTargetPos: Vec3 = new Vec3();
    playerAutoAttackTarget: Enemy = null;

    get Enemies(): Array<Node> {
        // this.sortEnemies();
        return this._enemies;
    }

    set Enemies(value: Array<Node>) {
        this._enemies = value;
    }

    playerHP: number;
    isMoving: boolean = false;
    static playerAttackRadius: number = 220;

    private _playerNode: Node;
    public get PlayerNode() {
        if (this._playerNode == null) this._playerNode = find("Canvas/Player");
        return this._playerNode;
    }

    //#endregion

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

    //#region UI节点获取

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
    _damageNumLayer: Node;
    public get DamageNumLayer() {
        if (this._damageNumLayer == null)
            this._damageNumLayer = find("Canvas/UI/Damage_Num_Layer");
        return this._damageNumLayer;
    }
    _click: Node;
    public get Click() {
        if (this._click == null) this._click = find("Canvas/UI/Click");
        return this._click;
    }
    _character: Node;
    public get Character() {
        if (this._character == null)
            this._character = find(
                "Canvas/Character_State_Card/Equipment/Character"
            );
        return this._character;
    }
    _dressUpNow: Node;
    public get DressUpNow() {
        if (this._dressUpNow == null)
            this._dressUpNow = find("Canvas/UI/Dress_Up_Now");
        return this._dressUpNow;
    }
    _dressUpConfirm: Button;
    public get DressUpConfirm() {
        if (this._dressUpConfirm == null)
            this._dressUpConfirm = find(
                "Canvas/UI/Dress_Up_Now/Confirm"
            ).getComponent(Button);
        return this._dressUpConfirm;
    }
    //#endregion

    //#region 掉落物管理

    dropItems: Array<Node> = [];

    _dropItemsLayer: Node;
    public get DropItemsLayer() {
        if (this._dropItemsLayer == null)
            this._dropItemsLayer = find("Canvas/DropItemsLayer");
        if (this._dropItemsLayer == null)
            console.error("DropItemsLayer is null");
        return this._dropItemsLayer;
    }
    _boxButton: Node;
    public get BoxButton() {
        if (this._boxButton == null) this._boxButton = find("Canvas/UI/Box");
        if (this._boxButton == null) console.error("_boxButton is null");
        return this._boxButton;
    }

    //#endregion
}
