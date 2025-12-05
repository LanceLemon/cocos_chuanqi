import {
    _decorator,
    Component,
    Node,
    Camera,
    Graphics,
    Prefab,
    NodePool,
    instantiate,
} from "cc";
const { ccclass, property } = _decorator;
import { Enemy } from "./Enemy";
import {
    ENTITY_TYPE,
    EVENT_ENUM,
    STATE_PARAM,
    FSM_PARAM_TYPE,
} from "../../Enums";
import DataManager from "../../RunTime/DataManager";
import EventManager from "db://assets/RunTime/EventManager";
import Singleton from "db://assets/Base/Singleton";

@ccclass("EnemyManager")
export class EnemyManager extends Singleton {
    static get Instance() {
        return super.GetInstance<EnemyManager>();
    }

    enemyPrefab: Prefab = null!;

    _enemyPool: NodePool = null!;

    _timer: number = 0;
    _canSpawn: boolean = true;

    _maxEnemyNum: number = 16;
    _enemyCount: number = 0;

    public static _timeCooldown: number = 1;
    start() {
        const enemy = new Enemy(ENTITY_TYPE.ZOMBIE);
        this._enemyPool = new NodePool();

        for (let i = 0; i < 1024; i++) {
            const enemy = instantiate(this.enemyPrefab);
            this._enemyPool.put(enemy);
        }

        EventManager.Instance.on(EVENT_ENUM.GAME_OVER, this.GameOver, this);
    }
    update(deltaTime: number) {
        if (!this._canSpawn) return;

        this._timer += deltaTime;
        if (
            this._enemyCount < this._maxEnemyNum &&
            this._timer >= EnemyManager._timeCooldown
        ) {
            this._timer = 0;
            this.spawnEnemy();
        }
    }

    spawnEnemy(): Node {
        const enemy = this._enemyPool.get();
        if (!enemy) return;
        enemy.setPosition(Math.random() * 64 - 32, 2.2, -9.139);

        DataManager.Instance.Enemies.push(enemy);

        return enemy;
    }

    recycleEnemy(enemy: Node) {
        this._enemyPool?.put(enemy);
    }

    GameOver() {
        this._canSpawn = false;
        this._enemyPool.clear();
    }
}
