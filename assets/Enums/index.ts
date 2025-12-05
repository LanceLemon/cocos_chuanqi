export enum EQUIPMENT_TYPE {
    HEAD = "HEAD", //头
    BODY = "BODY", //身
    HANDS = "HANDS", //手
    LEGS = "LEGS", //腿
    FEET = "FEET", //脚
    WEAPON = "WEAPON", //武器
    SHIELD = "SHIELD", //盾
    RING = "RING", //耳环
    NECKLACE = "NECKLACE", //项链
    AMULET = "AMULET", //魔戒
    BELT = "BELT", //腰带
    BACK = "BACK", //背
    WINGS = "WINGS", //翅膀
    SUIT = "SUIT", //套装
}
export enum EQUIPMENT_RANK {
    POOR,
    COMMON,
    UNCOMMON,
    RARE,
    EPIC,
    LEGENDARY,
    UNKNOWN,
    NONE,
}

export enum ITEM_TYPE {
    CRYSTAL = "CRYSTAL",
    COIN = "COIN",
}

export enum ENTITY_TYPE {
    ZOMBIE = "ZOMBIE",
    SKELETON = "SKELETON",
    GHOST = "GHOST",
    SPIDER = "SPIDER",
    BAT = "BAT",
    WOLF = "WOLF",
    CAT = "CAT",
    DOG = "DOG",
    RAT = "RAT",
    MOUSE = "MOUSE",
    SHEEP = "SHEEP",
    PLAYER = "PLAYER",
}

export enum PHY_GROUP {
    DEFAULT = 1 << 0, // 默认,墙体等障碍物
    PLAYER = 1 << 1,
    P_BULLET = 1 << 2,
    ENEMY = 1 << 3,
    E_BULLET = 1 << 4,
}

export enum AUDIO {
    click = 0,
    leave = 1,
    unbelievable = 2,
    in = 3,
    bgm = 4,
}

export enum FSM_PARAM_TYPE {
    TRIGGER = "TRIGGER",
    NUMBER = "NUMBER",
}

export enum STATE_PARAM {
    IDLE = "IDLE",
    WALK = "WALK",
    ATTACK = "ATTACK",
    HURT = "HURT",
    DEAD = "DEAD",
    COLLISION = "COLLISION",
    TRIGGER = "TRIGGER",
    SHOOT = "SHOOT",
    GET_COIN = "GET_COIN",
    GET_GOLD = "GET_GOLD",
}

export enum EVENT_ENUM {
    NEXT_LEVEL = "NEXT_LEVEL",

    NEXT_GUIDE = "NEXT_GUIDE",
    START_GUIDE = "START_GUIDE",
    STOP_GUIDE = "CLEAR_GUIDE",

    GAME_OVER = "GAME_OVER",
    GAME_WIN = "GAME_WIN",

    CARD_SELECTED = "CARD_SELECTED",
    CARD_MATCH = "CARD_MATCH",
    CARD_DISMATCH = "CARD_DISMATCH",

    BLOCK_TOUCH_EVENT = "BLOCK_TOUCH_EVENT",
    UNBLOCK_TOUCH_EVENT = "UNBLOCK_TOUCH_EVENT",
    GENERATE_GUIDE = "GENERATE_GUIDE",

    ARRANGE_BALLS = "ARRANGE_BALLS",
    EMIT_BALLS = "EMIT_BALLS",

    EQUIP_ROCKET = "EQUIP_ROCKET",
    EQUIP_GATLING_GUN = "EQUIP_GATLING_GUN",
    EQUIP_SHOT_GUN = "EQUIP_SHOT_GUN",
    EQUIP_DAO_GUN = "EQUIP_DAO_GUN",

    COIN_CHANGE = "COIN_CHANGE",
    BULLET_CHARGE = "BULLET_CHARGE",
    BULLET_CHARGE_START = "BULLET_CHARGE_START",
    BULLET_CHARGE_END = "BULLET_CHARGE_END",

    LEVEL_UP = "LEVEL_UP",

    PLAYER_HP_CHANGE = "PLAYER_HP_CHANGE",
    PLAYER_ATTACK_CHECK = "PLAYER_ATTACK_CHECK",
    PLAYER_MOVE = "PLAYER_MOVE",
    PLAYER_AUTO_ATTACK = "PLAYER_AUTO_ATTACK",
    PLAYER_ATTACK_STOP = "PLAYER_ATTACK_STOP",
    PLAYER_GET_BOX = "PLAYER_GET_BOX",
}
//#region item
export enum ITEM_SRC {
    red_pill_ball = "00938",
    gold = "01695",
    coin = "03108",
    water = "10027",
    box = "10045",
    green_book = "10142",
    blue_ring = "12802",
    suit_Christmas_1 = "suit_Christmas_1",
    suit_Christmas_2 = "suit_Christmas_2",
    suit_Christmas_3 = "suit_Christmas_3",
}
export enum ITEM {
    red_pill_ball,
    gold,
    coin,
    water,
    box,
    green_book,
    blue_ring,
    suit_Christmas_1,
    suit_Christmas_2,
    suit_Christmas_3,
}
export enum ITEM_NAME {
    red_pill_ball = "red_pill_ball",
    gold = "gold",
    coin = "coin",
    water = "water",
    box = "box",
    green_book = "green_book",
    blue_ring = "blue_ring",
    suit_Christmas_1 = "suit_Christmas_1",
    suit_Christmas_2 = "suit_Christmas_2",
    suit_Christmas_3 = "suit_Christmas_3",
}

//#endregion

//#region SCENE
export enum SCENE_ENUM {
    Loading = "Loading",
    Entry = "Entry",
    Main = "Main",
}
//#endregion
