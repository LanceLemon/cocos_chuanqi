import {
    _decorator,
    Component,
    Node,
    SpriteFrame,
    Vec3,
    AnimationClip,
    Prefab,
    Enum,
    AudioClip,
    AudioSource,
    Camera,
    instantiate,
    NodePool,
    Label,
    tween,
    Sprite,
    UITransform,
    Vec2,
    Animation,
} from "cc";
import { EVENT_ENUM, AUDIO } from "../Enums";
import ResourceManager from "./ResourceManager";
import DataManager from "./DataManager";
import EventManager from "./EventManager";
import { AudioMgr } from "./AudioManager";
import Singleton from "db://assets/Base/Singleton";
const { ccclass, property } = _decorator;

@ccclass("EffectManager")
export default class EffectManager extends Singleton {
    static get Instance() {
        return super.GetInstance<EffectManager>();
    }

    @property(Prefab)
    damageNumPrefab: Prefab = null!;
    @property(Prefab)
    boomEffectPrefab: Prefab = null!;
    @property(Prefab)
    coinPrefab: Prefab = null!;

    damageFrames: SpriteFrame[] = [];
    guideAnimClip: AnimationClip;
    audioClip: AudioClip[] = [];
    audioSource: AudioSource;
    bgmSource: AudioSource;

    _damageNumLayer: Node = null!;
    @property(Camera)
    camera: Camera = null!;

    _activeCoins: Node[] = [];
    _tempVec3: Vec3 = new Vec3();

    async init() {
        this._damageNumLayer = DataManager.Instance.DamageNumLayer;

        await this.LoadImg();

        await this.LoadSound();
    }

    private async LoadImg() {
        this.damageFrames = await ResourceManager.Instance.loadDir(
            "img/DamageNumber"
        );
    }

    private async LoadSound() {
        this.audioClip[AUDIO.attack] = await ResourceManager.Instance.loadAudio(
            "Audio/daokanyinxiao"
        );

        this.audioClip[AUDIO.changeSuit] =
            await ResourceManager.Instance.loadAudio("Audio/yifushengyin");
        this.audioClip[AUDIO.click] = await ResourceManager.Instance.loadAudio(
            "Audio/dianji"
        );
        this.audioClip[AUDIO.enemyDead] =
            await ResourceManager.Instance.loadAudio("Audio/guaiwusiwang");
        this.audioClip[AUDIO.itemDrop] =
            await ResourceManager.Instance.loadAudio("Audio/zhuangbeidiaoluo");
        this.audioClip[AUDIO.levelUp] =
            await ResourceManager.Instance.loadAudio("Audio/shengji");
        this.audioClip[AUDIO.openBox] =
            await ResourceManager.Instance.loadAudio("Audio/baoxiangdakai");
    }

    protected update(dt: number): void {}

    playBGM() {
        // AudioMgr.inst.play(this.audioClip[Audio.bgm]);
        AudioMgr.inst.play("Audio/beijingyinyue");
    }

    playAudio(audioIndex: number) {
        AudioMgr.inst.playOneShot(this.audioClip[audioIndex]);
    }
    _attackCount: number = 0;
    creatDamageNumAt(worlPos: Vec3, num: number = 0) {
        // 创建数字
        const newPos = worlPos.clone();
        const damageNum = new Node("DamageNum" + num);
        const offset = new Vec3(0, 250, 0);
        damageNum.setParent(this._damageNumLayer);
        damageNum.setWorldPosition(newPos.add(offset));

        const sp = damageNum.addComponent(Sprite);
        sp.spriteFrame =
            this.damageFrames[this._attackCount++ % this.damageFrames.length];
        const transform = damageNum.getComponent(UITransform);
        damageNum.scale.set(3, 3);

        tween(damageNum)
            .by(0.5, { position: new Vec3(0, 100, 0) })
            .call(() => {
                damageNum.destroy();
            })
            .start();
    }

    playClick(worlPos: Vec2) {
        const { Click } = DataManager.Instance;
        const newPos = new Vec3(worlPos.x, worlPos.y, 0);
        const anim = Click.getComponentInChildren(Animation);
        Click.setWorldPosition(newPos);
        anim.play();

        this.playAudio(AUDIO.click);
    }

    dropItems() {
        const { DropItemsLayer } = DataManager.Instance;
        DropItemsLayer.active = true;
        const children = DropItemsLayer.children;
        for (let i = 0; i < children.length; i++) {
            const child = children[i];
            tween(child)
                .by(0.3, { position: new Vec3(0, 100, 0) }) // 先向上移动
                .by(0.2, { position: new Vec3(0, -30, 0) }) // 向下弹回一点
                .by(0.15, { position: new Vec3(0, 20, 0) }) // 再向上小幅度弹起
                .by(0.1, { position: new Vec3(0, -10, 0) }) // 最后回落
                .call(() => {})
                .start();
        }

        this.playAudio(AUDIO.itemDrop);
    }
}
