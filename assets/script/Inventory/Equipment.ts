import { _decorator, Component, Node, SpriteFrame, Enum, Sprite } from "cc";
import IEquipment from "db://assets/Base/IEquipment";
const { ccclass, property } = _decorator;
import { EQUIPMENT_TYPES } from "db://assets/Enums";

@ccclass("Equipment")
export class Equipment extends Component implements IEquipment {
    @property({
        type: String,
        tooltip: "装备名称",
    })
    itemName: string = "无";

    @property({
        type: String,
        tooltip: "装备描述",
    })
    description: string = "无";

    @property({
        type: Number,
        tooltip: "装备价格",
    })
    price: number = 0.0;

    @property({
        type: SpriteFrame,
        tooltip: "装备图标",
    })
    image: SpriteFrame = null;

    @property({
        type: Enum(EQUIPMENT_TYPES),
        tooltip: "装备类型",
    })
    type: EQUIPMENT_TYPES = EQUIPMENT_TYPES.WEAPON;

    _sprite: Sprite = null;

    init(
        itemName: string,
        description: string,
        price: number,
        image: SpriteFrame,
        type?: EQUIPMENT_TYPES
    ) {
        this.itemName = itemName;
        this.description = description;
        this.price = price;
        this.image = image;
        type && (this.type = type);

        this._sprite = this.addComponent(Sprite);
        this._sprite.spriteFrame = image;
    }
}
