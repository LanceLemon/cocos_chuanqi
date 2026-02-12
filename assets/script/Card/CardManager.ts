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
    macro,
} from "cc";
import { CARD_TYPE, EFFECT_TYPE, EVENT_ENUM } from "db://assets/Enums";
import levels, { ICard, ILevel } from "db://assets/Levels";
import DataManager from "db://assets/RunTime/DataManager";
import { Card, CardEvent } from "db://assets/script/Card/Card";
import EventManager from "db://assets/RunTime/EventManager";
import { AudioMgr } from "db://assets/RunTime/AudioManager";
import { EDITOR } from "cc/env";
import { CellManager } from "db://assets/script/Cell/CellManager";
const { ccclass, property } = _decorator;

@ccclass("CardManager")
export class CardManager extends Component {
    @property([SpriteFrame])
    cardSpriteFrame: SpriteFrame[] = [];

    @property(Prefab)
    cardPrefab: Prefab = null;

    @property(CCInteger)
    levelIndex: number = 1;

    @property(CellManager)
    cellManager: CellManager = null;

    @property([Card])
    level2_cards: Card[] = [];
    @property([Card])
    final_cards: Card[] = [];

    level: ILevel;

    start() {
        // this.node.on(EVENT_ENUM.CHECK_BOARD, this.checkBoard.bind(this));
        this.node.on(EVENT_ENUM.ARRANGE_BOARD, this.arrangeBoard.bind(this));
        this.node.on(EVENT_ENUM.FINAL_LEVEL, (event: CardEvent) => {});

        this.init();
    }

    protected onDestroy(): void {
        this.node.off(EVENT_ENUM.CHECK_BOARD, this.merge3To1.bind(this));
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

        const disX = (DataManager.CELL_X_OFFSET * boardColCount) / 2;
        const disY =
            (DataManager.CELL_Y_OFFSET * (boardRowCount - 1)) / 2 - 360;

        this.node.setPosition(-357, 366);
    }

    createCardBy(cardsInfo: ICard) {
        const cardFaceSrc = cardsInfo?.src;
        const nextLevelCardType = cardsInfo.nextType;

        return this.creatNewCard(cardFaceSrc, nextLevelCardType);
    }

    merge3To1() {
        const arrays = DataManager.Instance.findAllThreeOrMoreSequences();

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
                    card.arriveByIndex(
                        processInfo.targetPosition[0],
                        processInfo.targetPosition[1],
                        0.0,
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

    removeCard(card: Card, destroy: boolean = true) {
        const result = DataManager.Instance.removeCard(card);
        if (EDITOR)
            if (!result) console.error("removeCard:", card.name, "失败");
        if (destroy) card.remove();
    }

    showAllFlower() {
        this.node.children.forEach((child) => {
            child.active = true;
        });
    }

    level2_mergeIndex: number = 0;
    level3_mergeIndex: number = 0;

    mergeCards() {
        // const map = DataManager.Instance.maxCardsPerType;
        // let mergeCount = 0;
        // map.forEach((value, key) => {
        //     const newCard = this.mergeCardsByType(key);
        //     console.warn("newCard:", newCard);
        //     if (++mergeCount > 2) return;
        // });

        let mergeCount = 0; // 合成计数器，初始化为0

        DataManager.Instance.cards.forEach((card_row, index) => {
            card_row.forEach((card) => {
                const targetNode = this.findCloseNodeToMergeIn(
                    card,
                    this.level2_cards.slice(
                        this.level2_mergeIndex,
                        this.level2_mergeIndex + 2,
                    ),
                );

                if (targetNode != null) {
                    this.removeCard(card, false);
                    card.arriveAt(targetNode.worldPosition, 0.3, () => {
                        card.remove();
                        targetNode.active = true;
                    });
                }
            });
        });

        this.level2_cards.forEach((card) => {
            if (card?.node?.active == true) {
                const targetNode = this.findCloseNodeToMergeIn(
                    card,
                    this.final_cards,
                );

                if (targetNode != null) {
                    this.removeCard(card, false);
                    card.arriveAt(targetNode.worldPosition, 0.3, () => {
                        card.remove();
                        targetNode.active = true;
                    });
                }
            }
        });

        this.level2_mergeIndex += 2;
    }

    mergeCardsByType(cardType: CARD_TYPE): Card | null {
        console.warn("mergeCardsByType:", cardType);

        const cards = DataManager.Instance.findAllCardsCanMerge(cardType);

        // 判断是否满足合并条件:数量
        if (cards.length < DataManager.Instance.maxCardsPerType.get(cardType))
            return null;
        // 判断是否满足合并条件:位置
        let [row, col] = DataManager.Instance.findCard(cards[0]);
        if (row === null || col === null) {
            console.error("mergeCardsByType:", cardType, "无位置");
            return null;
        }
        console.warn("mergeCards:", cards);
        for (let i = 0; i < cards.length; i++) {
            this.removeCard(cards[i], false);
            cards[i].arriveByIndex(row, col, 0.3, () => {
                // this.removeCard(cards[i]);
                cards[i].remove();
            });
        }
        // 创建新的融合后卡片
        const map = this.level.srcToNext;
        const card = this.creatNewCard(cardType, map.get(cardType));
        const [X, Y] = DataManager.Instance.indexToPosition(row, col);
        card.node.setPosition(X, Y);
        // card.playAppear();
        card.node.scale = new Vec3(4, 4, 4);

        DataManager.Instance.cards[row][col] = card;

        return card;
    }

    creatNewCard(src: CARD_TYPE, nextType?: CARD_TYPE): Card {
        const cardFaceSrc = src;
        const cardNode = instantiate(this.cardPrefab);
        const card = cardNode.getComponent(Card);
        card.init(src, nextType, 0.0);
        card.cardType = cardFaceSrc;
        card.nextLevelCardType = nextType;
        card.updateLevel();
        const sprite = card.sprite;
        // 随机选取一个 SpriteFrame
        const randomIndex = Math.floor(
            Math.random() * this.cardSpriteFrame.length,
        );
        sprite.spriteFrame = this.cardSpriteFrame[randomIndex];

        this.node.addChild(cardNode);

        return card;
    }

    findCloseNodeToMergeIn(card: Card, cards: Card[]): Node | null {
        let targetNode: Node | null = null;
        let distance = 999999;
        cards.forEach((level2_card) => {
            if (
                !level2_card?.node?.active &&
                level2_card?.cardType == card?.nextLevelCardType
            ) {
                let dist = Vec3.distance(
                    card?.node?.worldPosition,
                    level2_card?.node?.worldPosition,
                );
                if (dist < distance) {
                    distance = dist;
                    targetNode = level2_card?.node;
                }
            }
        });

        return targetNode;
    }
}
