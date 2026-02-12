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
    static CELL_X_OFFSET = 52.5;
    static CELL_Y_OFFSET = 50;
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
     * 查找一个w格子宽,h高的空位
     * @param w 宽度
     * @param h 高度
     * @returns 返回第一个空位的[row, col]坐标，如果没有找到则返回null
     */
    findEmptyPosition(w: number, h: number): [row: number, col: number] | null {
        for (let i = 0; i <= this.boardRowCount - h; i++) {
            for (let j = 0; j <= this.boardColCount - w; j++) {
                let isEmpty = true;

                // 检查从(i,j)开始的w*h区域是否都为空
                for (let row = i; row < i + h; row++) {
                    for (let col = j; col < j + w; col++) {
                        if (this.cards[row][col]) {
                            isEmpty = false;
                            break;
                        }
                    }
                    if (!isEmpty) break;
                }

                if (isEmpty) {
                    return [i, j]; // 返回第一个空位的起始位置
                }
            }
        }

        return [null, null]; // 没有找到合适的空位
    }

    /**
     * 查找一个w格子宽,h高的空位，若不存在则尝试移动其余格子以创造空位
     * @param w 宽度
     * @param h 高度
     * @returns 返回第一个空位的[row, col]坐标，如果没有找到且无法创造则返回null
     */
    findOrCreateEmptyPosition(
        w: number,
        h: number,
    ): [row: number, col: number] | null {
        // 1. 先尝试查找现有的空位
        const existingEmptyPos = this.findEmptyPosition(w, h);
        if (existingEmptyPos) {
            return existingEmptyPos;
        }

        // 2. 如果没有找到，尝试移动卡片创造空位
        const moves: {
            card: Card;
            from: [number, number];
            to: [number, number];
        }[] = [];

        // 遍历棋盘，寻找可以移动的卡片
        for (let row = 0; row < this.boardRowCount; row++) {
            for (let col = 0; col < this.boardColCount; col++) {
                const card = this.cards[row][col];
                if (!card) continue;

                // 寻找相邻的空位
                const adjacentEmptyPositions = this.findAdjacentEmptyPositions(
                    row,
                    col,
                );
                if (adjacentEmptyPositions.length > 0) {
                    const targetPos = adjacentEmptyPositions[0]; // 取第一个空位作为目标
                    const [targetRow, targetCol] = targetPos;

                    // 移动卡片
                    this.cards[targetRow][targetCol] = card;
                    this.cards[row][col] = null;
                    moves.push({
                        card,
                        from: [row, col],
                        to: [targetRow, targetCol],
                    });

                    // 检查是否已经创造出足够的空位
                    const newEmptyPos = this.findEmptyPosition(w, h);
                    if (newEmptyPos) {
                        console.log("成功通过移动卡片创造出空位:", newEmptyPos);

                        // 调用被移动卡片的 arriveAt 方法更新位置
                        this.updateMovedCardsPosition(moves);
                        return newEmptyPos;
                    }
                }
            }
        }

        // 3. 如果仍然无法创造空位，恢复之前的移动并返回null
        console.warn("无法通过移动卡片创造出满足条件的空位");
        this.revertMoves(moves); // 恢复移动操作
        return null;
    }

    /**
     * 更新被移动卡片的位置
     * @param moves 移动记录
     */
    private updateMovedCardsPosition(
        moves: { card: Card; from: [number, number]; to: [number, number] }[],
    ): void {
        for (const move of moves) {
            const { card, to } = move;
            const [targetRow, targetCol] = to;

            // 调用卡片的 arriveAt 方法更新位置
            card.arriveByIndex(targetRow, targetCol);
        }
    }

    /**
     * 查找指定位置周围的空位
     * @param row 当前行索引
     * @param col 当前列索引
     * @returns 周围空位的坐标列表
     */
    private findAdjacentEmptyPositions(
        row: number,
        col: number,
    ): [number, number][] {
        const directions = [
            [-1, 0], // 上
            [1, 0], // 下
            [0, -1], // 左
            [0, 1], // 右
        ];
        const emptyPositions: [number, number][] = [];

        for (const [dRow, dCol] of directions) {
            const newRow = row + dRow;
            const newCol = col + dCol;

            if (
                newRow >= 0 &&
                newRow < this.boardRowCount &&
                newCol >= 0 &&
                newCol < this.boardColCount &&
                !this.cards[newRow][newCol]
            ) {
                emptyPositions.push([newRow, newCol]);
            }
        }

        return emptyPositions;
    }

    /**
     * 恢复之前执行的移动操作
     * @param moves 移动记录
     */
    private revertMoves(
        moves: { card: Card; from: [number, number]; to: [number, number] }[],
    ): void {
        for (let i = moves.length - 1; i >= 0; i--) {
            const move = moves[i];
            const { card, from, to } = move;
            const [fromRow, fromCol] = from;
            const [toRow, toCol] = to;

            this.cards[fromRow][fromCol] = card;
            this.cards[toRow][toCol] = null;
        }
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
        [CARD_TYPE.SUIT_2_1, 14],
        [CARD_TYPE.WINGS_2_1, 4],
        [CARD_TYPE.WEAPON_2_1, 2],
        [CARD_TYPE.HANDS_2_1, 2],
        [CARD_TYPE.HEAD_2_1, 4],

        [CARD_TYPE.SUIT_3_1, 2],
        [CARD_TYPE.WINGS_3_1, 2],
        [CARD_TYPE.WEAPON_3_1, 2],
        [CARD_TYPE.HANDS_3_1, 2],
        [CARD_TYPE.HEAD_3_1, 2],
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
