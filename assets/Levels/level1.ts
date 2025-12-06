import { Item } from "db://assets/script/Inventory/Item";
import { ILevel } from ".";
import {
    EQUIPMENT_RANK,
    EQUIPMENT_TYPE,
    ITEM_NAME,
    ITEM_SRC,
    ITEM_TYPE,
} from "../Enums";

// 定义所有可用的物品源和名称映射关系
const itemSourceMap: Record<ITEM_NAME, ITEM_SRC> = {
    [ITEM_NAME.red_pill_ball]: ITEM_SRC.red_pill_ball,
    [ITEM_NAME.gold]: ITEM_SRC.gold,
    [ITEM_NAME.coin]: ITEM_SRC.coin,
    [ITEM_NAME.water]: ITEM_SRC.water,
    [ITEM_NAME.box]: ITEM_SRC.box,
    [ITEM_NAME.green_book]: ITEM_SRC.green_book,
    [ITEM_NAME.blue_ring]: ITEM_SRC.blue_ring,
    [ITEM_NAME.holy_cup]: ITEM_SRC.holy_cup,
    [ITEM_NAME.fire_book]: ITEM_SRC.fire_book,
    [ITEM_NAME.gold_bar]: ITEM_SRC.gold_bar,
    [ITEM_NAME.bro_spring]: ITEM_SRC.bro_spring,
    [ITEM_NAME.white_tiger]: ITEM_SRC.white_tiger,
    [ITEM_NAME.bro_summer]: ITEM_SRC.bro_summer,
    [ITEM_NAME.iron_order]: ITEM_SRC.iron_order,
    [ITEM_NAME.fish_armor]: ITEM_SRC.fish_armor,
    [ITEM_NAME.red_paper]: ITEM_SRC.red_paper,
    [ITEM_NAME.demon_resistance]: ITEM_SRC.demon_resistance,
    [ITEM_NAME.skull_box]: ITEM_SRC.skull_box,
    [ITEM_NAME.suit_Christmas_1]: ITEM_SRC.suit_Christmas_1,
    [ITEM_NAME.suit_Christmas_2]: ITEM_SRC.suit_Christmas_2,
    [ITEM_NAME.suit_Christmas_3]: ITEM_SRC.suit_Christmas_3,
};

// 获取除套装外的所有物品名称
const nonSuitItems = Object.keys(itemSourceMap).filter(
    (item) =>
        item !== ITEM_NAME.suit_Christmas_1 &&
        item !== ITEM_NAME.suit_Christmas_2 &&
        item !== ITEM_NAME.suit_Christmas_3
) as ITEM_NAME[];

// 随机生成等级
const getRandomRank = (): EQUIPMENT_RANK => {
    const ranks = [
        EQUIPMENT_RANK.POOR,
        EQUIPMENT_RANK.COMMON,
        EQUIPMENT_RANK.UNCOMMON,
        EQUIPMENT_RANK.RARE,
        EQUIPMENT_RANK.EPIC,
        EQUIPMENT_RANK.LEGENDARY,
    ];
    return ranks[Math.floor(Math.random() * ranks.length)];
};

// 套装物品列表
const suitItems: ITEM_NAME[] = [
    ITEM_NAME.suit_Christmas_3,
    ITEM_NAME.suit_Christmas_2,
    ITEM_NAME.suit_Christmas_1,
];

// 生成40个随机物品
const generateRandomItems = () => {
    const items = [];
    // 创建一个数组副本并打乱顺序以减少重复
    const shuffledItems = [...nonSuitItems].sort(() => Math.random() - 0.5);

    for (let i = 0; i < 40; i++) {
        // 循环使用打乱后的物品列表
        const itemName = shuffledItems[i % shuffledItems.length];
        const imageSrc = itemSourceMap[itemName];

        items.push({
            itemName,
            description: `${itemName} description`,
            price: parseFloat((Math.random() * 10).toFixed(2)),
            imageSrc,
            type: ITEM_TYPE.COIN,
            rank: getRandomRank(),
        });
    }

    // 在指定位置插入套装物品
    // 插入到第10、20、30位置（索引从0开始）
    const suitPositions = [10, 20, 30];
    const suitRank = [
        EQUIPMENT_RANK.LEGENDARY,
        EQUIPMENT_RANK.EPIC,
        EQUIPMENT_RANK.RARE,
    ];

    // 从后往前插入，避免索引变化影响
    for (let i = suitPositions.length - 1; i >= 0; i--) {
        const position = suitPositions[i];
        const suitItem = suitItems[i];
        const rank = suitRank[i];

        items.splice(position, 0, {
            itemName: suitItem,
            description: `${suitItem} description`,
            price: parseFloat((Math.random() * 10 + 5).toFixed(2)), // 套装价格稍高
            imageSrc: itemSourceMap[suitItem],
            type: EQUIPMENT_TYPE.SUIT,
            rank: rank,
        });
    }

    return items;
};

const itemsInfo = [
    {
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPE.SUIT,
    },
    {
        itemName: ITEM_NAME.box,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.bro_spring,
        type: EQUIPMENT_TYPE.RING,
    },
    {
        itemName: ITEM_NAME.coin,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.coin,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.LEGENDARY,
    },
    {
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.demon_resistance,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.LEGENDARY,
    },
    {
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPE.RING,
    },
    {
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPE.RING,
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
        itemName: ITEM_NAME.box,
        description: "神秘box",
        price: 999,
        imageSrc: ITEM_SRC.box,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.RARE,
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
        itemName: ITEM_NAME.box,
        description: "神秘box",
        price: 999,
        imageSrc: ITEM_SRC.box,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.RARE,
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
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.LEGENDARY,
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
        itemName: ITEM_NAME.blue_ring,
        description: "神秘戒指",
        price: 0.5,
        imageSrc: ITEM_SRC.blue_ring,
        type: EQUIPMENT_TYPE.RING,
        rank: EQUIPMENT_RANK.LEGENDARY,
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
    {
        itemName: ITEM_NAME.coin,
        description: "金币",
        price: 1,
        imageSrc: ITEM_SRC.coin,
        type: ITEM_TYPE.COIN,
        rank: EQUIPMENT_RANK.EPIC,
    },
];

const level: ILevel = {
    // itemsInfo: itemsInfo,
    itemsInfo: generateRandomItems(),
};

export default level;
