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
    UIOpacity,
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
    critialDamageNumPrefab: Prefab = null!;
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

        await this.LoadPrefab();
    }

    private async LoadImg() {
        this.damageFrames = await ResourceManager.Instance.loadFrameDir(
            "img/DamageNumber"
        );
    }
    private async LoadPrefab() {
        this.damageNumPrefab = await ResourceManager.Instance.loadPrefab(
            "prefabs/普通攻击"
        );
        this.critialDamageNumPrefab = await ResourceManager.Instance.loadPrefab(
            "prefabs/暴击"
        );
    }

    protected update(dt: number): void {}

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
    creatDamageNumPrefabAt(worlPos: Vec3, num: number = 0) {
        const random = Math.random();
        let damageNum;
        let isCriatial = false;
        if (random > 0.3) isCriatial = true;

        if (isCriatial) damageNum = instantiate(this.critialDamageNumPrefab);
        else damageNum = instantiate(this.damageNumPrefab);
        // 创建数字
        const newPos = worlPos.clone();
        const offset = new Vec3(0, 250, 0);
        damageNum.setParent(this._damageNumLayer);
        damageNum.setWorldPosition(newPos.add(offset));

        const label = damageNum.getComponent(Label);
        if (isCriatial) {
            label.string = "暴" + num.toString();
        } else label.string = num.toString();

        const moveTween = tween(damageNum)
            .by(0.8, { position: new Vec3(0, 150, 0) }, { easing: "sineOut" })
            .call(() => {
                damageNum.destroy();
            });
        const opacityCOm = damageNum.getComponent(UIOpacity);
        const opacituyTween = tween(opacityCOm).to(
            0.8,
            { opacity: 0 },
            { easing: "fade" }
        );

        tween(damageNum).parallel(moveTween, opacituyTween).start();
    }

    playClick(worlPos: Vec2) {
        const { Click } = DataManager.Instance;
        const newPos = new Vec3(worlPos.x, worlPos.y, 0);
        const anim = Click.getComponentInChildren(Animation);
        Click.setWorldPosition(newPos);
        anim.play();

        AudioMgr.inst.playOneShot("Audio/dianji");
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

        AudioMgr.inst.playOneShot("Audio/zhuangbeidiaoluo");
    }
}
