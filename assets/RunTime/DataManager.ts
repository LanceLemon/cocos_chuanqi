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
import { ICard } from "db://assets/Levels";

import { IItemInfo, ILevel } from "db://assets/Levels";
import { Enemy } from "db://assets/script/Enemy/Enemy";
import { Player } from "db://assets/script/Player/Player";
import { Card } from "db://assets/script/Card/Card";
import { EDITOR } from "cc/env";
import { CARD_TYPE } from "db://assets/Enums";

export default class DataManager extends Singleton {
    static get Instance() {
        return super.GetInstance<DataManager>();
    }

    itemsInfo: Array<IItemInfo> = [];

    async init() {}

    level: ILevel | null = null;

    //#region 敌人和玩家管理
    private _enemies: Array<Node> = [];

    playerTargetPos: Vec3 = new Vec3();
    playerAutoAttackTarget: Enemy = null;
    enemyAutoAttackTarget: Player = null;

    get Enemies(): Array<Node> {
        // this.sortEnemies();
        return this._enemies;
    }

    set Enemies(value: Array<Node>) {
        this._enemies = value;
    }

    playerHP: number;
    isMoving: boolean = false;
    static playerAttackRadius: number = 300;
    static enemyAttackRadius: number = 300;

    private _playerNode: Node;
    public get PlayerNode() {
        if (this._playerNode == null) this._playerNode = find("Canvas/Player");
        return this._playerNode;
    }
    #e27107ff;

    //#endregion

    //#region UI节点获取

    private _endCard: Node;
    public get EndCard() {
        if (this._endCard == null) this._endCard = find("Canvas-UI/EndCard");
        return this._endCard;
    }
    private _inventoryNode: Node;
    public get InventoryNode() {
        if (this._inventoryNode == null)
            this._inventoryNode = find(
                "Canvas-UI/Character_State_Card/Inventory",
            );
        return this._inventoryNode;
    }

    private _equipmentNode: Node;
    public get EquipmentNode() {
        if (this._equipmentNode == null)
            this._equipmentNode = find(
                "Canvas-UI/Character_State_Card/Equipment",
            );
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
        if (this._click == null) this._click = find("Canvas-UI/Click");
        return this._click;
    }
    _character: Node;
    public get Character() {
        if (this._character == null)
            this._character = find(
                "Canvas-UI/Character_State_Card/Equipment/Character",
            );
        return this._character;
    }
    _dressUpNow: Node;
    public get DressUpNow() {
        if (this._dressUpNow == null)
            this._dressUpNow = find(
                "Canvas-UI/Character_State_Card/Dress_Up_Now",
            );

        return this._dressUpNow;
    }
    _dressUpConfirm: Button;
    public get DressUpConfirm() {
        if (this._dressUpConfirm == null)
            this._dressUpConfirm = find(
                "Canvas-UI/Character_State_Card/Dress_Up_Now/Confirm",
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

    //#region 消除游戏部分
    cardsInfo: Array<Array<ICard>> = [];
    boardRowCount: number;
    boardColCount: number;

    static CARD_WIDTH = 100;
    static CARD_HEIGHT = 100;
    static CELL_X_OFFSET = 64;
    static CELL_Y_OFFSET = 64;
    static CELL_X_PADDING = 64;

    cards: Card[][] = [[]];

    indexToPosition(row: number, col: number) {
        let X = DataManager.CELL_X_OFFSET * col;
        // if (col > 2) X += DataManager.CELL_X_PADDING;
        let Y = -DataManager.CELL_Y_OFFSET * row;

        return [X, Y];
    }

    postionToIndex(X: number, Y: number) {
        let Row = Math.round(-Y / DataManager.CELL_Y_OFFSET);
        let Col = Math.round(X / DataManager.CELL_X_OFFSET);
        // if (X > 2 * DataManager.CELL_X_OFFSET + DataManager.CELL_X_PADDING)
        //     Col = Math.round(X / DataManager.CELL_X_OFFSET);

        return [Row, Col];
    }

    findCard(card: Card): [row: number, col: number] {
        for (let i = 0; i < this.boardRowCount; i++) {
            for (let j = 0; j < this.boardColCount; j++) {
                if (this.cards[i][j] === card) {
                    return [i, j];
                }
            }
        }

        return [undefined, undefined];
    }

    /**
     * 查找第一个可用的空位
     * @returns 返回空位的[row, col]坐标，如果没有空位则返回null
     */
    findEmptyPosition(): [row: number, col: number] | null {
        for (let i = 0; i < this.boardRowCount; i++) {
            for (let j = 0; j < this.boardColCount; j++) {
                if (!this.cards[i][j]) {
                    return [i, j];
                }
            }
        }
        return [null, null]; // 没有找到空位
    }

    reset() {
        this.cardsInfo = [];
        this.cards = [[]];
    }

    /**
     * 查找四方向上cardType相同的三个及以上的连续序列
     * @param targetCard 目标卡片
     * @returns 包含相同cardType的连续序列
     */
    findSameTypeSequencesInFourDirections(targetCard: Card): Card[] {
        if (!targetCard || !targetCard.cardType) return [];

        const targetType = targetCard.cardType;
        const [startRow, startCol] = this.findCard(targetCard);

        if (startRow === undefined || startCol === undefined) return [];

        // 四个方向：上、右、下、左
        const directions = [
            [-1, 0], // 上
            [0, 1], // 右
            [1, 0], // 下
            [0, -1], // 左
        ];

        let longestSequence: Card[] = [targetCard];

        for (const [dRow, dCol] of directions) {
            const sequence = [targetCard];

            // 向一个方向延伸
            let nextRow = startRow + dRow;
            let nextCol = startCol + dCol;

            while (
                nextRow >= 0 &&
                nextRow < this.boardRowCount &&
                nextCol >= 0 &&
                nextCol < this.boardColCount &&
                this.cards[nextRow][nextCol] &&
                this.cards[nextRow][nextCol].cardType === targetType
            ) {
                sequence.push(this.cards[nextRow][nextCol]);
                nextRow += dRow;
                nextCol += dCol;
            }

            // 向相反方向延伸
            let prevRow = startRow - dRow;
            let prevCol = startCol - dCol;

            while (
                prevRow >= 0 &&
                prevRow < this.boardRowCount &&
                prevCol >= 0 &&
                prevCol < this.boardColCount &&
                this.cards[prevRow][prevCol] &&
                this.cards[prevRow][prevCol].cardType === targetType
            ) {
                sequence.unshift(this.cards[prevRow][prevCol]); // 插入到开头以保持正确顺序
                prevRow -= dRow;
                prevCol -= dCol;
            }

            // 更新最长序列
            if (sequence.length > longestSequence.length) {
                longestSequence = [...sequence];
            }
        }

        // 只返回长度大于等于3的序列
        return longestSequence.length >= 3 ? longestSequence : [];
    }

    /**
     * 查找棋盘上所有的三消序列
     * @returns 所有满足条件的序列集合
     */
    findAllThreeOrMoreSequences(): Card[][] {
        const sequences: Card[][] = [];
        const processed = new Set<string>(); // 使用坐标字符串标记已处理的卡片

        for (let row = 0; row < this.boardRowCount; row++) {
            for (let col = 0; col < this.boardColCount; col++) {
                const card = this.cards[row][col];
                if (!card) continue;

                const key = `${row},${col}`;
                if (processed.has(key)) continue; // 如果卡片已被处理，跳过

                const sequence =
                    this.findSameTypeSequencesInFourDirections(card);

                if (sequence.length >= 3) {
                    // 检查序列中的任何一张卡是否已经被处理过
                    const hasProcessedCard = sequence.some((seqCard) => {
                        const [seqRow, seqCol] = this.findCard(seqCard);
                        if (seqRow !== undefined && seqCol !== undefined) {
                            return processed.has(`${seqRow},${seqCol}`);
                        }
                        return false;
                    });

                    if (!hasProcessedCard) {
                        sequences.push([...sequence]);

                        // 将这个序列中的所有卡片标记为已处理
                        for (const seqCard of sequence) {
                            const [seqRow, seqCol] = this.findCard(seqCard);
                            if (seqRow !== undefined && seqCol !== undefined) {
                                processed.add(`${seqRow},${seqCol}`);
                            }
                        }
                    }
                }
            }
        }

        return sequences;
    }

    /**
     * 删除指定位置的卡片
     * @param row 行索引
     * @param col 列索引
     * @returns 是否删除成功
     */
    removeCardAt(row: number, col: number): boolean {
        if (
            row >= 0 &&
            row < this.boardRowCount &&
            col >= 0 &&
            col < this.boardColCount &&
            this.cards[row] &&
            this.cards[row][col]
        ) {
            this.cards[row][col] = null;
            return true;
        }
        return false;
    }

    /**
     * 删除指定的卡片对象
     * @param card 要删除的卡片
     * @returns 是否删除成功
     */
    removeCard(card: Card): boolean {
        const position = this.findCard(card);

        // 检查 findCard 是否返回了有效的坐标
        if (
            Array.isArray(position) &&
            position.length === 2 &&
            position[0] !== undefined &&
            position[1] !== undefined
        ) {
            const [row, col] = position;
            return this.removeCardAt(row, col);
        }
        if (EDITOR)
            console.warn(
                `Attempting to remove card that doesn't exist in the board: ${card?.name}`,
            );
        return false;
    }

    /**
     * 合成数量映射
     * @param k 下一级别类型
     * @param v 所需合成材料最大数量
     */
    maxCardsPerType: Map<CARD_TYPE, number> = new Map([
        [CARD_TYPE.SECOND_FLOWER_1, 5], // 假设 TYPE_A 类型最多允许 5 张
        [CARD_TYPE.SECOND_FLOWER_2, 3], // 假设 TYPE_B 类型最多允许 3 张
        [CARD_TYPE.SECOND_FLOWER_3, 10], // 假设 TYPE_C 类型最多允许 10 张
        [CARD_TYPE.THIRD_FLOWER_1, 5],
    ]);
    /**
     * 查找所有指定类型的卡片，并根据最大数量限制返回结果
     * @param nextLevelCardType 要查找的卡片类型
     * @returns 包含所有匹配卡片的数组（受最大数量限制）
     */
    findAllCardsCanMerge(nextLevelCardType: CARD_TYPE): Card[] {
        const result: Card[] = [];
        const maxCount = this.maxCardsPerType.get(nextLevelCardType); // 获取最大数量

        for (let row = 0; row < this.boardRowCount; row++) {
            for (let col = 0; col < this.boardColCount; col++) {
                const card = this.cards[row][col];
                if (card && card.nextLevelCardType === nextLevelCardType) {
                    result.push(card);
                    if (result.length == maxCount) return result; // 达到最大数量后提前退出
                }
            }
        }

        return [];
    }
    //#endregion

    //#region guide部分
    guideCards: Card[] = [];

    //#endregion
}
