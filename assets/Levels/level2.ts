import { ILevel } from ".";
import { CARD_TYPE } from "../Enums";

const boardInfo = [
    // 1
    [
        {
            src: CARD_TYPE.NONE,
            nextType: CARD_TYPE.NONE,
        },
        {
            src: CARD_TYPE.NONE,
            nextType: CARD_TYPE.NONE,
        },

        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
    ],
    //2
    [
        {
            src: CARD_TYPE.NONE,
            nextType: CARD_TYPE.NONE,
        },
        {
            src: CARD_TYPE.NONE,
            nextType: CARD_TYPE.NONE,
        },

        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
    ],
    //3
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
    ],
    //4
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HANDS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
    ],
    //5
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
    ],
    //6
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //7
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //8
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //9
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //10
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.WINGS_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.HEAD_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //11
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },

        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //12
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },

        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //13
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },

        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //14
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },

        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //15
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },

        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
    //16
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.WEAPON_2_1,
        },

        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.WEAPON_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
        {
            src: CARD_TYPE.FLOWER_7_1,
            nextType: CARD_TYPE.SUIT_2_1,
        },
    ],
];

/**
 * @description: 合成材料映射关系
 * @param k: 材料类型
 * @param v: 下一级材料类型
 */
const srcToNext: Map<CARD_TYPE, CARD_TYPE> = new Map([
    [CARD_TYPE.WINGS_2_1, CARD_TYPE.WINGS_3_1],
    [CARD_TYPE.WEAPON_2_1, CARD_TYPE.WEAPON_3_1],
    [CARD_TYPE.HANDS_2_1, CARD_TYPE.SUIT_3_1],
    [CARD_TYPE.HANDS_2_1, CARD_TYPE.HANDS_3_1],
    [CARD_TYPE.HEAD_2_1, CARD_TYPE.HEAD_3_1],
]);
const level: ILevel = {
    boardInfo,
    srcToNext,
};

export default level;
