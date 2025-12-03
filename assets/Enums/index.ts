export enum EQUIPMENT_TYPES {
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
}

export enum ITEM_TYPE {
    CRYSTAL = "CRYSTAL",
    COIN = "COIN",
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
    MOVE = "MOVE",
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
}

export enum ITEM_SRC {
    red_pill_ball = "00938",
    gold = "01695",
    coin = "03108",
    water = "10027",
    box = "10045",
    green_book = "10142",
    blue_ring = "12802",
}
export enum ITEM {
    red_pill_ball,
    gold,
    coin,
    water,
    box,
    green_book,
    blue_ring,
}
export enum ITEM_NAME {
    red_pill_ball = "red_pill_ball",
    gold = "gold",
    coin = "coin",
    water = "water",
    box = "box",
    green_book = "green_book",
    blue_ring = "blue_ring",
}
