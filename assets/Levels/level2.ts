import { ILevel } from ".";
import { CARD_TYPE } from "../Enums";

const boardInfo = [
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
    [
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_4_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_2,
        },
        {
            src: CARD_TYPE.FLOWER_6_2,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_2,
            nextType: CARD_TYPE.SECOND_FLOWER_1,
        },
        {
            src: CARD_TYPE.FLOWER_1_1,
            nextType: CARD_TYPE.SECOND_FLOWER_3,
        },
    ],
];

/**
 * @description: 合成材料映射关系
 * @param k: 材料类型
 * @param v: 下一级材料类型
 */
const srcToNext: Map<CARD_TYPE, CARD_TYPE> = new Map([
    [CARD_TYPE.FLOWER_1_1, CARD_TYPE.SECOND_FLOWER_1],
    [CARD_TYPE.FLOWER_4_2, CARD_TYPE.SECOND_FLOWER_1],
    [CARD_TYPE.FLOWER_1_2, CARD_TYPE.SECOND_FLOWER_1],
    [CARD_TYPE.SECOND_FLOWER_1, CARD_TYPE.THIRD_FLOWER_1],
]);
const level: ILevel = {
    boardInfo,
    srcToNext,
};

export default level;
