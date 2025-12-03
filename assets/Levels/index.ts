import level1 from "db://assets/Levels/level1";
import level2 from "db://assets/Levels/level2";
import { EQUIPMENT_TYPES, ITEM_SRC, ITEM_TYPE } from "../Enums";
import { _decorator, Node, SpriteFrame, Enum } from "cc";

export interface IItemInfo {
    itemName: string;
    description: string;
    price: number;
    imageSrc: ITEM_SRC;
    type: EQUIPMENT_TYPES | ITEM_TYPE;
}

export interface ILevel {
    itemsInfo: Array<IItemInfo>;
}

const levels: Record<string, ILevel> = {
    level1,
    level2,
};

export default levels;
