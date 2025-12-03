import { _decorator, SpriteFrame } from "cc";

export default interface IItem {
    itemName: string;
    description: string;
    price: number;
    image: SpriteFrame;
}
