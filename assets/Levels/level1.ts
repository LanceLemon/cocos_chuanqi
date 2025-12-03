import { ILevel } from ".";
import { EQUIPMENT_TYPES, ITEM_NAME, ITEM_SRC, ITEM_TYPE } from "../Enums";

const itemsInfo = [
    {
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPES.RING,
    },
    {
        itemName: ITEM_NAME.box,
        description: "神秘box",
        price: 999,
        imageSrc: ITEM_SRC.box,
        type: EQUIPMENT_TYPES.RING,
    },
    {
        itemName: ITEM_NAME.coin,
        description: "金币",
        price: 1,
        imageSrc: ITEM_SRC.coin,
        type: ITEM_TYPE.COIN,
    },
    {
        itemName: ITEM_NAME.water,
        description: "水晶",
        price: 0.5,
        imageSrc: ITEM_SRC.water,
        type: ITEM_TYPE.CRYSTAL,
    },
];

const level: ILevel = {
    itemsInfo: itemsInfo,
};

export default level;
