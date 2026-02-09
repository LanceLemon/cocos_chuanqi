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
    bgm,
    openBox,
    attack,
    click,
    enemyDead,
    levelUp,
    changeSuit,
    itemDrop,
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
    RESUME_GUIDE = "RESUME_GUIDE",
    END_CARD_GUIDE = "END_CARD_GUIDE",

    GAME_OVER = "GAME_OVER",
    GAME_WIN = "GAME_WIN",

    CARD_SELECTED = "CARD_SELECTED",
    CARD_MATCH = "CARD_MATCH",
    CARD_DISMATCH = "CARD_DISMATCH",

    NEW_ITEM_REQUEST = "NEW_ITEM_REQUEST",
    NEW_ITEM_RESPONSE = "NEW_ITEM_RESPONSE",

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

    ENEMY_ATTACK_CHECK = "ENEMY_ATTACK_CHECK",
    ENEMY_AUTO_ATTACK = "ENEMY_AUTO_ATTACK",

    PLAYER_HP_CHANGE = "PLAYER_HP_CHANGE",
    PLAYER_ATTACK_CHECK = "PLAYER_ATTACK_CHECK",
    PLAYER_MOVE = "PLAYER_MOVE",
    PLAYER_AUTO_ATTACK = "PLAYER_AUTO_ATTACK",
    PLAYER_ATTACK_STOP = "PLAYER_ATTACK_STOP",
    PLAYER_GET_BOX = "PLAYER_GET_BOX",

    CAMERA_SHAKE = "CAMERA_SHAKE",
    WAVE = "WAVE",

    CHECK_BOARD = "CHECK_BOARD",
    ARRANGE_BOARD = "ARRANGE_BOARD",
    FINAL_LEVEL = "FINAL_LEVEL",

    TOUCH = "TOUCH",
}
//#region item
export enum ITEM_SRC {
    red_pill_ball = "6",
    gold = "6级宝石包",
    coin = "39",
    water = "59",
    box = "188",
    green_book = "294",
    blue_ring = "1245",
    holy_cup = "2191",
    iron_order = "2219",
    fish_armor = "6036",
    red_paper = "10078",
    demon_resistance = "10126",
    skull_box = "14047",
    fire_book = "33013",
    gold_bar = "70002",
    bro_spring = "复活丹",
    white_tiger = "白虎源石",
    bro_summer = "转生卷轴",

    suit_1 = "魔神_套装",
    suit_2 = "白_套装",
    suit_3 = "绿_套装",
    suit_4 = "血鬼_套装",
}
export enum ITEM {
    red_pill_ball,
    gold,
    coin,
    water,
    box,
    green_book,
    blue_ring,

    holy_cup,
    fire_book,
    gold_bar,
    bro_spring,
    white_tiger,
    bro_summer,
    iron_order,
    fish_armor,
    red_paper,
    demon_resistance,
    skull_box,

    suit_1,
    suit_2,
    suit_3,
    suit_4,
}
export enum ITEM_NAME {
    red_pill_ball = "red_pill_ball",
    gold = "gold",
    coin = "coin",
    water = "water",
    box = "box",
    holy_cup = "holy_cup",
    iron_order = "iron_order",
    fish_armor = "fish_armor",
    red_paper = "red_paper",
    demon_resistance = "demon_resistance",
    skull_box = "skull_box",
    fire_book = "fire_book",
    gold_bar = "gold_bar",
    bro_spring = "bro_spring",
    white_tiger = "white_tiger",
    bro_summer = "bro_summer",

    green_book = "green_book",
    blue_ring = "blue_ring",
    suit_1 = "天魔神甲套装",
    suit_2 = "大雪绝锋套装",
    suit_3 = "烈阳煌日套装",
    suit_4 = "血神妖鬼套装",
}

//#endregion

//#region SCENE
export enum SCENE_ENUM {
    Loading = "Loading",
    Entry = "Entry",
    Main = "main",
}
//#endregion

export enum CARD_TYPE {
    FLOWER_1_1 = "1.1",
    FLOWER_1_2 = "1.2",
    FLOWER_1_3 = "1.3",
    FLOWER_2_1 = "2.1",
    FLOWER_2_2 = "2.2",
    FLOWER_2_3 = "2.3",
    FLOWER_3_1 = "3.1",
    FLOWER_3_2 = "3.2",
    FLOWER_3_3 = "3.3",
    FLOWER_4_1 = "4.1",
    FLOWER_4_2 = "4.2",
    FLOWER_4_3 = "4.3",
    FLOWER_5_1 = "5.1",
    FLOWER_5_2 = "5.2",
    FLOWER_5_3 = "5.3",
    FLOWER_6_1 = "6.1",
    FLOWER_6_2 = "6.2",
    FLOWER_6_3 = "6.3",
    FLOWER_7_1 = "7.1",
    FLOWER_7_2 = "7.2",
    FLOWER_7_3 = "7.3",

    SECOND_FLOWER_1 = "9.1",
    SECOND_FLOWER_2 = "9.2",
    SECOND_FLOWER_3 = "9.3",
    SECOND_FLOWER_4 = "SECOND_FLOWER_4",
    SECOND_FLOWER_5 = "SECOND_FLOWER_5",
    SECOND_FLOWER_6 = "SECOND_FLOWER_6",
    SECOND_FLOWER_7 = "SECOND_FLOWER_7",
    SECOND_FLOWER_8 = "SECOND_FLOWER_8",
    SECOND_FLOWER_9 = "SECOND_FLOWER_9",
    SECOND_FLOWER_10 = "SECOND_FLOWER_10",
    SECOND_FLOWER_11 = "SECOND_FLOWER_11",
    SECOND_FLOWER_12 = "SECOND_FLOWER_12",
    SECOND_FLOWER_13 = "SECOND_FLOWER_13",

    THIRD_FLOWER_1 = "8.1",
    THIRD_FLOWER_2 = "8.2",
    THIRD_FLOWER_3 = "8.3",
    THIRD_FLOWER_4 = "THIRD_FLOWER_4",
    THIRD_FLOWER_5 = "THIRD_FLOWER_5",
    THIRD_FLOWER_6 = "THIRD_FLOWER_6",
    THIRD_FLOWER_7 = "THIRD_FLOWER_7",
    THIRD_FLOWER_8 = "THIRD_FLOWER_8",
    THIRD_FLOWER_9 = "THIRD_FLOWER_9",
    THIRD_FLOWER_10 = "THIRD_FLOWER_10",
    THIRD_FLOWER_11 = "THIRD_FLOWER_11",
}

export enum EFFECT_TYPE {
    PLUS_ONE = "PLUS_ONE",
    SPARKLE = "SPARKLE",
}
