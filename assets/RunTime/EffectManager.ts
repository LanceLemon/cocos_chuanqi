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
} from "cc";
import { EVENT_ENUM } from "../Enums";
import ResourceManager from "./ResourceManager";
import DataManager from "./DataManager";
import EventManager from "./EventManager";
import { AudioMgr } from "./AudioManager";
const { ccclass, property } = _decorator;

const Audio = Enum({
    click: 0,
    match: 1,
    dismatch: 2,
    bgm: 3,
});

@ccclass("EffectManager")
export default class EffectManager extends Component {
    @property(Prefab)
    damageNumPrefab: Prefab = null!;
    @property(Prefab)
    boomEffectPrefab: Prefab = null!;
    @property(Prefab)
    coinPrefab: Prefab = null!;

    boomFrames: SpriteFrame[];
    boomAnimClip: AnimationClip;
    boomSmokeAnimClip: AnimationClip;
    guideAnimClip: AnimationClip;
    audioClip: AudioClip[] = [];
    audioSource: AudioSource;
    bgmSource: AudioSource;

    _damageNumLayer: Node = null!;
    @property(Camera)
    camera: Camera = null!;
    _damageNumPool: NodePool = null!;
    _boomEffectPool: NodePool = null!;
    _coinPool: NodePool = null!;

    _activeCoins: Node[] = [];
    _tempVec3: Vec3 = new Vec3();

    async init() {
        this.boomFrames = await ResourceManager.Instance.loadDir(
            "majong/effect"
        );
        this.boomAnimClip = await ResourceManager.Instance.loadAnimation(
            "majong/Animation/boom"
        );

        this.audioClip[Audio.bgm] = await ResourceManager.Instance.loadAudio(
            "majong/VM音效/BGM"
        );
    }

    protected onLoad(): void {
        // this.createAnimClip();
        this.audioSource = this.addComponent(AudioSource);
        this.bgmSource = this.addComponent(AudioSource);
    }

    protected start(): void {
        this._damageNumLayer = this.node.getChildByName("damageNumLayer");
        // this.camera = this.node.getComponentInChildren(Camera);
        this._damageNumPool = new NodePool();
        this._boomEffectPool = new NodePool();
        this._coinPool = new NodePool();
        for (let i = 0; i < 1024; i++) {
            const bulletNode = instantiate(this.damageNumPrefab);
            this._damageNumPool.put(bulletNode);

            const boomNode = instantiate(this.boomEffectPrefab);
            this._boomEffectPool.put(boomNode);

            const coinNode = instantiate(this.coinPrefab);
            this._coinPool.put(coinNode);
        }
    }

    protected update(dt: number): void {
        DataManager.Instance.playerNode?.getWorldPosition(this._tempVec3);
        this.collectCoinTo(this._tempVec3, dt);
    }

    private collectCoinTo(targetPos: Vec3, dt: number) {
        for (let i = 0; i < this._activeCoins.length; i++) {
            const coin = this._activeCoins[i];
            // 获取当前金币的位置
            const coinPos = coin.worldPosition.clone();

            // 计算从金币指向玩家的方向向量
            const displacement = targetPos.clone().subtract(coinPos);

            // 设置一个移动速度（可以根据需要调整）
            const speed = 20;

            // 更新金币位置，使其朝向玩家移动
            if (Vec3.distance(coinPos, targetPos) < 10)
                coin.worldPosition = coinPos.add(
                    displacement.normalize().multiplyScalar(speed * dt)
                );
        }

        for (let i = 0; i < this._activeCoins.length; i++) {
            const coin = this._activeCoins[i];
            // 获取当前金币的位置
            const coinPos = coin.worldPosition.clone();

            // 计算从金币指向玩家的方向向量
            const direction = targetPos.clone().subtract(coinPos);

            if (direction.length() < 0.1) {
                this.recycleCoin(coin);
                DataManager.Instance.goldCount += 1;
                EventManager.Instance.emit(EVENT_ENUM.COIN_CHANGE);
                continue;
            }
        }
    }

    playBGM() {
        // AudioMgr.inst.play(this.audioClip[Audio.bgm]);
        AudioMgr.inst.play("majong/VM音效/BGM");
    }

    playAudio(audioIndex: number) {
        AudioMgr.inst.playOneShot(this.audioClip[audioIndex]);
    }

    creatDamageNumAt(worlPos: Vec3, num: number = 0) {
        const pos = this.camera.convertToUINode(worlPos, this._damageNumLayer);
        // 创建爆炸
        const boom = this._boomEffectPool.get();
        boom.setParent(this._damageNumLayer);
        boom.setPosition(pos);
        // 创建数字
        const newPos = pos.add(new Vec3(5, 5, 0));
        const damageNum = this._damageNumPool.get();
        damageNum.setParent(this._damageNumLayer);
        damageNum.setPosition(newPos);
        const label = damageNum?.getComponent(Label);
        label.string = num.toString();

        //回收受伤数字和爆炸
        this.scheduleOnce(() => {
            this._damageNumPool.put(damageNum);
            this._boomEffectPool.put(boom);
        }, 1);
    }

    createCoinAt(worlPos: Vec3) {
        const coin = this._coinPool.get();
        coin.setParent(DataManager.Instance.CoinLayer);
        coin.setPosition(worlPos);

        this._activeCoins.push(coin);
    }

    recycleCoin(coin: Node) {
        this._activeCoins.splice(this._activeCoins.indexOf(coin), 1);
        this._coinPool.put(coin);
    }
}
