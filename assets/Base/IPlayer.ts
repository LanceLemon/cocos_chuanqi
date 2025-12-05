import { _decorator, Vec2 } from "cc";
import IEntity from "db://assets/Base/IEntity";
import { ENTITY_TYPE } from "db://assets/Enums";
export default interface IPlayer extends IEntity {
    init(): void;
    showDamage(num: number): void;
    levelUP(): void;
    equip(): void;
    GameOver(): void;
    moving(targetPosition: Vec2): void;
}
