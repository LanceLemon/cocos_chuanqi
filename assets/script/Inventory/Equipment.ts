import {
    _decorator,
    Component,
    Node,
    SpriteFrame,
    Enum,
    Sprite,
    CCString,
    CCFloat,
    CCInteger,
} from "cc";
import IEquipment from "db://assets/Base/IEquipment";
const { ccclass, property } = _decorator;
import { EQUIPMENT_RANK, EQUIPMENT_TYPE, ITEM_TYPE } from "db://assets/Enums";

@ccclass("Equipment")
export class Equipment extends Component implements IEquipment {
    @property({
        tooltip: "装备名称",
    })
    itemName: string = "无";

    @property({
        tooltip: "装备描述",
    })
    description: string = "无";

    @property({
        type: CCFloat,
        tooltip: "装备价格",
    })
    price: number = 0.0;

    @property({
        type: SpriteFrame,
        tooltip: "装备图标",
    })
    image: SpriteFrame = null;

    @property({
        type: Enum(EQUIPMENT_TYPE),
        tooltip: "装备类型",
    })
    type: EQUIPMENT_TYPE | ITEM_TYPE | null;

    @property({
        type: Enum(EQUIPMENT_RANK),
        tooltip: "装备级别",
    })
    equipmentRank: EQUIPMENT_RANK | null;

    _sprite: Sprite = null;

    init(
        itemName: string,
        description: string,
        price: number,
        image: SpriteFrame,
        type?: EQUIPMENT_TYPE | ITEM_TYPE | null,
        rank?: EQUIPMENT_RANK | null
    ) {
        this.itemName = itemName;
        this.description = description;
        this.price = price;
        this.image = image;
        type && (this.type = type);
        rank && (this.equipmentRank = rank);

        this._sprite = this.addComponent(Sprite);
        this._sprite.spriteFrame = image;
    }
}
