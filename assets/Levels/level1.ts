import { ILevel } from ".";
import {
    EQUIPMENT_RANK,
    EQUIPMENT_TYPE,
    ITEM_NAME,
    ITEM_SRC,
    ITEM_TYPE,
} from "../Enums";

const itemsInfo = [
    {
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.LEGENDARY,
    },
    {
        itemName: ITEM_NAME.box,
        description: "神秘box",
        price: 999,
        imageSrc: ITEM_SRC.box,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.RARE,
    },
    {
        itemName: ITEM_NAME.coin,
        description: "金币",
        price: 1,
        imageSrc: ITEM_SRC.coin,
        type: ITEM_TYPE.COIN,
        rank: EQUIPMENT_RANK.EPIC,
    },
    {
        itemName: ITEM_NAME.suit_Christmas_1,
        description: "圣诞套装1",
        price: 1,
        imageSrc: ITEM_SRC.suit_Christmas_1,
        type: EQUIPMENT_TYPE.SUIT,
        rank: EQUIPMENT_RANK.RARE,
    },
    {
        itemName: ITEM_NAME.water,
        description: "水晶",
        price: 0.5,
        imageSrc: ITEM_SRC.water,
        type: ITEM_TYPE.CRYSTAL,
        rank: EQUIPMENT_RANK.COMMON,
    },
    {
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.LEGENDARY,
    },
    {
        itemName: ITEM_NAME.box,
        description: "神秘box",
        price: 999,
        imageSrc: ITEM_SRC.box,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.RARE,
    },
    {
        itemName: ITEM_NAME.coin,
        description: "金币",
        price: 1,
        imageSrc: ITEM_SRC.coin,
        type: ITEM_TYPE.COIN,
        rank: EQUIPMENT_RANK.EPIC,
    },
    {
        itemName: ITEM_NAME.suit_Christmas_2,
        description: "圣诞套装2",
        price: 1,
        imageSrc: ITEM_SRC.suit_Christmas_2,
        type: EQUIPMENT_TYPE.SUIT,
        rank: EQUIPMENT_RANK.EPIC,
    },
    {
        itemName: ITEM_NAME.water,
        description: "水晶",
        price: 0.5,
        imageSrc: ITEM_SRC.water,
        type: ITEM_TYPE.CRYSTAL,
        rank: EQUIPMENT_RANK.COMMON,
    },
    {
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.LEGENDARY,
    },
    {
        itemName: ITEM_NAME.box,
        description: "神秘box",
        price: 999,
        imageSrc: ITEM_SRC.box,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.RARE,
    },
    {
        itemName: ITEM_NAME.coin,
        description: "金币",
        price: 1,
        imageSrc: ITEM_SRC.coin,
        type: ITEM_TYPE.COIN,
        rank: EQUIPMENT_RANK.EPIC,
    },
    {
        itemName: ITEM_NAME.suit_Christmas_3,
        description: "圣诞套装3",
        price: 1,
        imageSrc: ITEM_SRC.suit_Christmas_3,
        type: EQUIPMENT_TYPE.SUIT,
        rank: EQUIPMENT_RANK.LEGENDARY,
    },
];

const level: ILevel = {
    itemsInfo: itemsInfo,
};

export default level;
