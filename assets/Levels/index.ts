import level1 from "db://assets/Levels/level1";
import level2 from "db://assets/Levels/level2";
import {
    CARD_TYPE,
    EQUIPMENT_RANK,
    EQUIPMENT_TYPE,
    ITEM_SRC,
    ITEM_TYPE,
} from "../Enums";
import { _decorator, Node, SpriteFrame, Enum } from "cc";

export interface IItemInfo {
    itemName: string;
    description: string;
    price: number;
    imageSrc: ITEM_SRC;
    type: EQUIPMENT_TYPE | ITEM_TYPE | null;
    rank?: EQUIPMENT_RANK | null;
}

export interface ICard {
    src: CARD_TYPE | null;
    nextType: CARD_TYPE | null;
}

export interface ILevel {
    itemsInfo?: Array<IItemInfo>;
    boardInfo?: Array<Array<ICard>>;
    srcToNext?: Map<CARD_TYPE, CARD_TYPE>;
}

const levels: Record<string, ILevel> = {
    level1,
    level2,
};

export default levels;
