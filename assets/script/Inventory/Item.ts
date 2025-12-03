import { _decorator, Component, Node, SpriteFrame, Enum } from "cc";
import IEquipment from "db://assets/Base/IEquipment";
import IItem from "db://assets/Base/IItem";
const { ccclass, property } = _decorator;
import { EQUIPMENT_TYPES, ITEM_TYPE } from "db://assets/Enums";

@ccclass("Item")
export class Item extends Component implements IItem {
    @property({
        type: String,
        tooltip: "物品名称",
    })
    itemName: string = "无";

    @property({
        type: String,
        tooltip: "物品描述",
    })
    description: string = "无";

    @property({
        type: Number,
        tooltip: "物品价格",
    })
    price: number = 0.0;

    @property({
        type: SpriteFrame,
        tooltip: "物品图标",
    })
    image: SpriteFrame = null;

    @property({
        type: Enum(ITEM_TYPE),
        tooltip: "物品类型",
    })
    type: ITEM_TYPE = ITEM_TYPE.CRYSTAL;

    init() {}
}
