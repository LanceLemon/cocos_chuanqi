import { _decorator, Camera, Vec3, Graphics, Node } from "cc";

export default interface IEntity {
    node: Node;
    attackRadius: number;
    isHurting: boolean;
    _hp: number;
    maxHp: number;
    canMove: boolean;
    canAttack: boolean;

    init(): void;
    stopMoving(): void;
    attack(): void;
    getDamage(num: number): void;
    doDamage(): void;

    die(): void;
}
