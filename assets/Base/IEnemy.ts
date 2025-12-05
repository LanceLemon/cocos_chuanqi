import { _decorator, Vec3 } from "cc";
import IEntity from "db://assets/Base/IEntity";
import { ENTITY_TYPE } from "db://assets/Enums";
export default interface IEnemy extends IEntity {
    enemyType: ENTITY_TYPE;
    init(): void;
    moving(deltaTime: number): void;

    showDamage(num: number): void;
    GameOver(): void;

    isAlive: boolean;
}
