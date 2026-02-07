import {
    _decorator,
    CCInteger,
    Component,
    instantiate,
    Node,
    Prefab,
    Sprite,
    SpriteFrame,
    tween,
    Vec3,
    Event,
} from "cc";
import { EFFECT_TYPE, EVENT_ENUM } from "db://assets/Enums";
import levels, { ICard, ILevel } from "db://assets/Levels";
import DataManager from "db://assets/RunTime/DataManager";
import { Card, CardEvent } from "db://assets/script/Card/Card";
import EventManager from "db://assets/RunTime/EventManager";
import { AudioMgr } from "db://assets/RunTime/AudioManager";
import { EDITOR } from "cc/env";
const { ccclass, property } = _decorator;

@ccclass("CardManager")
export class CardManager extends Component {
    @property([SpriteFrame])
    cardSpriteFrame: SpriteFrame[] = [];

    @property(Prefab)
    cardPrefab: Prefab = null;

    @property(CCInteger)
    levelIndex: number = 1;

    level: ILevel;

    start() {
        this.node.on(EVENT_ENUM.CHECK_BOARD, this.checkBoard.bind(this));
        this.node.on(EVENT_ENUM.ARRANGE_BOARD, this.arrangeBoard.bind(this));
        this.node.on(EVENT_ENUM.FINAL_LEVEL, (event: CardEvent) => {});

        this.init();
    }

    protected onDestroy(): void {
        this.node.off(EVENT_ENUM.CHECK_BOARD, this.checkBoard.bind(this));
        this.node.off(EVENT_ENUM.ARRANGE_BOARD, this.arrangeBoard.bind(this));
        DataManager.Instance.reset();
    }

    init() {
        this.initLevel();

        const { cardsInfo, boardColCount, boardRowCount } =
            DataManager.Instance;
        const cardNodes: Card[][] = [[]];

        for (let i = 0; i < boardRowCount; i++) {
            cardNodes[i] = [];
            for (let j = 0; j < boardColCount; j++) {
                // 创建格子
                const [X, Y] = DataManager.Instance.indexToPosition(i, j);
                // this.cellManager.createCellAt(X, Y);
                // 创建牌
                const card = this.createCardBy(cardsInfo[i][j]);
                // 设置牌
                card.node.name = `r${i}-c${j}`;
                card.node.setPosition(X, Y);
                // 添加牌到数据中心
                cardNodes[i][j] = card;
            }
        }

        DataManager.Instance.cards = cardNodes;

        this.adaptPos();
    }

    private initLevel() {
        const level = levels[`level${this.levelIndex}`];
        if (level) {
            this.clearLevel();
            this.level = level;
            DataManager.Instance.cardsInfo = this.level.boardInfo;
            DataManager.Instance.boardRowCount =
                this.level.boardInfo.length || 0;
            DataManager.Instance.boardColCount =
                this.level.boardInfo[0].length || 0;

            console.log(
                `读取 ${DataManager.Instance.boardRowCount} X ${DataManager.Instance.boardColCount} 关卡`,
            );
        }
    }

    clearLevel() {
        this.node.destroyAllChildren();
        DataManager.Instance.reset();
        this.level = null;
    }

    /**
     * 适配位置,居中
     */
    adaptPos() {
        const { boardRowCount, boardColCount } = DataManager.Instance;

        const disX =
            (DataManager.CELL_X_OFFSET * (boardColCount - 1) +
                DataManager.CELL_X_PADDING) /
            2;
        const disY =
            (DataManager.CELL_Y_OFFSET * (boardRowCount - 1)) / 2 - 360;

        this.node.setPosition(-disX, disY);
    }

    createCardBy(cardsInfo: ICard) {
        const cardFaceSrc = cardsInfo.src;
        const flowerNode = instantiate(this.cardPrefab);
        const flower = flowerNode.getComponent(Card);
        flower.cardType = cardFaceSrc;
        flower.updateLevel();
        const sprite = flower.sprite;
        sprite.spriteFrame = this.cardSpriteFrame.find(
            (item) => item.name === cardFaceSrc,
        );

        this.node.addChild(flowerNode);

        return flower;
    }

    checkBoard() {
        const arrays = DataManager.Instance.findAllThreeOrMoreSequences();
        return;

        if (arrays && arrays.length > 0) {
            // 先收集所有需要处理的卡片，避免在遍历时修改数据
            const cardsToProcess = new Map<
                Card,
                {
                    action: "move" | "upgrade";
                    targetPosition?: [row: number, col: number];
                }
            >();

            // 创建一个集合来跟踪已经被处理的卡片，防止重复处理
            const processedCards = new Set<Card>();

            arrays.forEach((array) => {
                // 检查当前序列中是否有已经被处理过的卡片
                const hasProcessedCard = array.some((card) =>
                    processedCards.has(card),
                );

                if (hasProcessedCard) {
                    return; // 如果序列中有已处理的卡片，则跳过整个序列
                }

                // 根据游戏规则决定哪些卡片升级，哪些删除
                for (let i = 0; i < array.length; i++) {
                    const card = array[i];

                    // 如果这张卡已经被其他序列处理过，跳过
                    if (processedCards.has(card)) {
                        continue;
                    }

                    // 最高级的不变动
                    if (card.level >= 3) {
                        break;
                    }

                    // 升级中间的一张
                    if (i === 1) {
                        cardsToProcess.set(card, { action: "upgrade" });
                        processedCards.add(card); // 标记为已处理
                    } else if (i === 0 || i == 2) {
                        cardsToProcess.set(card, {
                            action: "move",
                            targetPosition: DataManager.Instance.findCard(
                                array[1],
                            ),
                        });
                        // const result = DataManager.Instance.removeCard(card);
                        processedCards.add(card); // 标记为已处理
                    }
                }
            });

            // 统一处理所有卡片
            cardsToProcess.forEach((processInfo, card) => {
                if (processInfo.action === "upgrade") {
                    this.cardLevelUp(card);
                    AudioMgr.inst.playOneShot("merge", 0.5);
                } else if (processInfo.action === "move") {
                    card.arriveAt(
                        processInfo.targetPosition[0],
                        processInfo.targetPosition[1],
                        () => {
                            this.removeCard(card);
                        },
                    );
                }
            });
        }
    }

    arrangeBoard() {
        const children = this.node.children;

        // 按照 y 坐标值从小到大排序
        children.sort((a, b) => b.position.y - a.position.y);

        // 更新 siblingIndex，使排序生效
        for (let i = 0; i < children.length; i++) {
            children[i].setSiblingIndex(i);
        }
    }

    cardLevelUp(card: Card) {
        const index = this.cardSpriteFrame.findIndex(
            (item) => item.name === card.cardType,
        );
        if (index % 3 === 2) return;
        if (EDITOR) console.warn("before cardLevelUp:", card.level);
        card.levelUp(this.cardSpriteFrame[index + 1]);
        if (EDITOR) console.warn("after cardLevelUp:", card.level);

        const pos = card.node.worldPosition.clone();
        pos.y += 50;
    }

    removeCard(card: Card) {
        const isCreatNew = Math.random() < 0.5;
        const [row, col] = DataManager.Instance.findCard(card);
        if (row === undefined || col === undefined) return;

        const result = DataManager.Instance.removeCard(card);
        if (EDITOR)
            if (!result) console.error("removeCard:", card.name, "失败");
        card.remove();

        if (isCreatNew) {
            const card = this.createCardBy(
                DataManager.Instance.cardsInfo[
                    Math.floor(
                        Math.random() * DataManager.Instance.boardRowCount,
                    )
                ][
                    Math.floor(
                        Math.random() * DataManager.Instance.boardColCount,
                    )
                ],
            );
            card.node.name = `r${row}-c${col}`;
            const [X, Y] = DataManager.Instance.indexToPosition(row, col);
            card.node.setPosition(X, Y);
            card.playAppear();

            DataManager.Instance.cards[row][col] = card;

            this.node.dispatchEvent(new Event(EVENT_ENUM.CHECK_BOARD, false));
        }
    }

    showAllFlower() {
        this.node.children.forEach((child) => {
            child.active = true;
        });
    }
}
