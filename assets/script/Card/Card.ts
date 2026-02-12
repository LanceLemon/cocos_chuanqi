import {
    _decorator,
    Component,
    EventTouch,
    Node,
    Enum,
    tween,
    Vec3,
    Event,
    Sprite,
    SpriteFrame,
    Material,
    CCInteger,
    Color,
    Prefab,
    Animation,
    AnimationClip,
    instantiate,
} from "cc";
import { EDITOR } from "cc/env";
import { CARD_TYPE, EQUIPMENT_TYPE, EVENT_ENUM } from "db://assets/Enums";
import { AudioMgr } from "db://assets/RunTime/AudioManager";
import DataManager from "db://assets/RunTime/DataManager";
import EventManager from "db://assets/RunTime/EventManager";
import InventoryManager from "db://assets/RunTime/InventoryManager";
import { Equipment } from "db://assets/script/Inventory/Equipment";
const { ccclass, property } = _decorator;

export class CardEvent extends Event {
    constructor(name: string, bubbles: boolean, card?: Card) {
        super(name, bubbles);
        this.detail = card;
    }
    public detail: Card = null; // 自定义的属性
}

@ccclass("Card")
export class Card extends Equipment {
    @property({ type: Enum(CARD_TYPE) })
    cardType: CARD_TYPE = CARD_TYPE.FLOWER_1_1;

    @property(Material)
    outlineMtl: Material = null;
    @property(Material)
    highlightMtl: Material = null;
    @property(Node)
    MaxMark: Node = null;

    @property({ type: Enum(CARD_TYPE) })
    nextLevelCardType: CARD_TYPE = CARD_TYPE.FLOWER_1_1;

    @property(CCInteger)
    level: number = 1;

    @property(Sprite)
    sprite: Sprite = null;

    @property(Prefab)
    slotlight_1: Prefab = null;
    @property(Prefab)
    slotlight_2: Prefab = null;
    @property(Prefab)
    slotlight_3: Prefab = null;

    @property(Node)
    slotlight: Node = null;

    @property(Node)
    targetEquipSlot: Node = null;

    static MoveSpeed = 600;
    static scale_bigger = new Vec3(1.2, 1.2, 1.2);
    static scale_smaller = new Vec3(0.9, 0.9, 0.9);

    curScale = new Vec3(1, 1, 1);
    deltaScale = new Vec3(0.21, 0.21, 0);

    protected onLoad(): void {
        this.sprite.customMaterial = null;
    }
    start() {
        // this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
    }

    protected onEnable(): void {
        // 生成动画
        this.playAppear();

        if (this.level == 3) {
            this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        }
    }

    playAppear() {
        tween(this.node)
            .by(0.25, { scale: this.curScale }, { easing: "backOut" })
            .by(
                0.25,
                { scale: this.curScale.clone().negative() },
                { easing: "backOut" },
            )
            .start();
    }

    protected onDisable(): void {
        this.node.setScale(Vec3.ZERO);
    }

    onTouchStart(event: EventTouch) {
        // event.preventSwallow = true;

        // this.node.on(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);

        if (EDITOR)
            console.log("onTouchStart", DataManager.Instance.findCard(this));
        // 将当前节点显示在最上层
        this.node.setSiblingIndex(999);
        this.selectedEffect(true);
        tween(this.node)
            .to(0.05, { scale: Card.scale_bigger }, { easing: "smooth" })
            .to(0.05, { scale: Vec3.ONE }, { easing: "smooth" })
            .start();

        AudioMgr.inst.playOneShot("dianji");

        InventoryManager.Instance.AddEquipment(this);

        tween(this.node)
            .to(
                0.5,
                { worldPosition: this.targetEquipSlot.worldPosition },
                { easing: "smooth" },
            )
            .call(() => {
                this.targetEquipSlot.active = true;
                this.node.destroy();
            })
            .start();
    }

    selectedEffect(isSelected: boolean = true) {
        if (isSelected) {
            this.sprite.customMaterial = this.outlineMtl;
        } else {
            if (this.level == 3) {
                this.sprite.customMaterial = this.highlightMtl;
            } else this.sprite.customMaterial = null;
        }
    }

    onTouchEnd() {
        this.selectedEffect(false);
        this.node.off(Node.EventType.TOUCH_MOVE, this.onTouchMove, this);
        const [row, col] = DataManager.Instance.findCard(this);

        // const Col = Math.round(
        //     this.node.position.x / DataManager.CELL_X_OFFSET,
        // );
        // const Row = Math.round(
        //     -this.node.position.y / DataManager.CELL_Y_OFFSET,
        // );

        const [Row, Col] = DataManager.Instance.postionToIndex(
            this.node.position.x,
            this.node.position.y,
        );

        if (
            Col >= DataManager.Instance.boardColCount ||
            Col < 0 ||
            Row >= DataManager.Instance.boardRowCount ||
            Row < 0
        ) {
            this.arriveByIndex(row, col);
        } else {
            const targetCard = DataManager.Instance.cards[Row][Col];
            if (targetCard === null) {
                DataManager.Instance.removeCard(this);
                DataManager.Instance.cards[Row][Col] = this;
                this.arriveByIndex(Row, Col);
                if (EDITOR) console.warn("占据空位");
            } else if (targetCard === this) {
                this.arriveByIndex(row, col);
            } else if (targetCard.cardType !== this.cardType) {
                this.swapWith(targetCard);
            } else if (targetCard.cardType === this.cardType) {
                this.swapWith(targetCard);
            }
        }
    }

    _tempVec3 = new Vec3();
    onTouchMove(event: EventTouch) {
        const touchPos = event.getUILocation();
        this.node.setWorldPosition(touchPos.x, touchPos.y, 0);
        EventManager.Instance.emit(EVENT_ENUM.TOUCH, touchPos);
    }

    arriveByIndex(
        row: number,
        col: number,
        duration?: number,
        callback?: () => void,
    ) {
        const [X, Y] = DataManager.Instance.indexToPosition(row, col);
        const targetPos = new Vec3(X, Y, 0);

        let _duration = 0;
        if (duration) _duration = duration;
        else
            _duration =
                Vec3.distance(this.node.position, targetPos) / Card.MoveSpeed;

        tween(this.node)
            .call(() => {
                // 将当前节点显示在最上层
                this.node.setSiblingIndex(999);
                this.node.pauseSystemEvents(true);
            })
            .to(
                _duration,
                {
                    position: targetPos,
                },
                { easing: "quadInOut" },
            )
            .call(() => {
                this.node.resumeSystemEvents(true);
                this.node.dispatchEvent(
                    new Event(EVENT_ENUM.CHECK_BOARD, true),
                );
                this.node.dispatchEvent(
                    new Event(EVENT_ENUM.ARRANGE_BOARD, true),
                );

                callback && callback();
            })
            .start();

        if (EDITOR) console.log("arriveAt", [row, col]);
    }
    arriveAt(worldPosition: Vec3, duration?: number, callback?: () => void) {
        let _duration = 0;
        if (duration) _duration = duration;
        else
            _duration =
                Vec3.distance(this.node.worldPosition, worldPosition) /
                Card.MoveSpeed;

        tween(this.node)
            .call(() => {
                // 将当前节点显示在最上层
                this.node.setSiblingIndex(999);
                this.node.pauseSystemEvents(true);
            })
            .to(
                _duration,
                {
                    worldPosition: worldPosition,
                },
                { easing: "quadInOut" },
            )
            .call(() => {
                this.node.resumeSystemEvents(true);
                callback && callback();
            })
            .start();
    }

    swapWith(targetCard: Card) {
        this.node.dispatchEvent(new Event(EVENT_ENUM.STOP_GUIDE, true));

        const [row, col] = DataManager.Instance.findCard(this);
        const [targetRow, targetCol] =
            DataManager.Instance.findCard(targetCard);

        if (EDITOR)
            console.warn("swapWith", [row, col], [targetRow, targetCol]);

        DataManager.Instance.cards[row][col] = targetCard;
        DataManager.Instance.cards[targetRow][targetCol] = this;

        this.arriveByIndex(targetRow, targetCol);
        targetCard.arriveByIndex(row, col);
    }

    updateLevel() {
        switch (this.cardType) {
            case CARD_TYPE.FLOWER_1_1:
            case CARD_TYPE.FLOWER_3_1:
            case CARD_TYPE.FLOWER_5_1:
            case CARD_TYPE.FLOWER_6_1:
            case CARD_TYPE.FLOWER_7_1:
            case CARD_TYPE.FLOWER_1_2:
            case CARD_TYPE.FLOWER_5_2:
            case CARD_TYPE.FLOWER_6_2:
            case CARD_TYPE.FLOWER_7_2:
            case CARD_TYPE.FLOWER_6_2:
            case CARD_TYPE.FLOWER_3_3:
            case CARD_TYPE.FLOWER_4_3:
            case CARD_TYPE.FLOWER_5_3:
            case CARD_TYPE.FLOWER_6_3:
            case CARD_TYPE.FLOWER_7_3:
                this.level = 1;
                this.MaxMark.active = false;
                const t = Math.random() * 100 < 10;
                if (t) this.updateSlotLight(this.slotlight_1);
                break;
            case CARD_TYPE.WINGS_2_1:
            case CARD_TYPE.WEAPON_2_1:
            case CARD_TYPE.SUIT_2_1:
            case CARD_TYPE.HANDS_2_1:
            case CARD_TYPE.HEAD_2_1:
                this.level = 2;
                this.updateSlotLight(this.slotlight_2);
                this.curScale.set(2, 2, 1);
                this.playAppear();

                break;

            case CARD_TYPE.WEAPON_3_1:
            case CARD_TYPE.HANDS_3_1:
            case CARD_TYPE.HEAD_3_1:
            case CARD_TYPE.SUIT_3_1:
            case CARD_TYPE.WINGS_3_1:
                this.level = 3;
                this.updateSlotLight(this.slotlight_3);
                this.curScale.set(3, 3, 1);
                this.playAppear();

                DataManager.Instance.guideCards.push(this);

                this.scheduleOnce(() => {
                    console.log("new guide at", this.node.worldPosition);
                    if (DataManager.Instance.guideCards.length === 1)
                        EventManager.Instance.emit(EVENT_ENUM.NEXT_GUIDE);
                }, 0);
                break;
        }
    }

    private updateSlotLight(slotlight: Prefab) {
        if (this.slotlight) this.slotlight.destroy();
        this.slotlight = instantiate(slotlight);

        if (slotlight === this.slotlight_1) this.slotlight.setScale(1, 1);
        if (slotlight === this.slotlight_2) this.slotlight.setScale(0.6, 0.55);
        this.node.addChild(this.slotlight);
    }

    levelUp(spriteFrame?: SpriteFrame) {
        this.sprite.spriteFrame = spriteFrame;
        this.cardType = spriteFrame.name as CARD_TYPE;
        this.updateLevel();
        this.selectedEffect(false);
    }

    remove() {
        this.node.destroy();
    }
}
