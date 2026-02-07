import {
    _decorator,
    Component,
    EffectAsset,
    Material,
    Node,
    Sprite,
    Animation,
    EventTouch,
    Vec2,
    UITransform,
    Vec3,
    Camera,
} from "cc";
import { EVENT_ENUM } from "db://assets/Enums";
import EventManager from "db://assets/RunTime/EventManager";
const { ccclass, property } = _decorator;

// 物体震动时长
export const GRID_SHAKE_TIME = 0.3;
// 物体震动周期次数
export const GRID_SHAKE_COUNT = 1.2;
// 波浪强度
export const WAVE_POWER = 0.5;
// 波浪移动速度
export const WAVE_SPEED = 2400;
// 波浪影响范围
export const WAVE_EFFECT_RANGE = 1000;

export interface WaveInfo {
    pos: Vec2;
    startTime: number;
}

@ccclass("wave")
export class wave extends Component {
    @property(Camera)
    camera: Camera = null!;

    @property(EffectAsset)
    effect: EffectAsset = null!;

    @property(Material)
    material: Material = null!;

    timer: number = 0;

    _sprite: Sprite = null!;
    _uitransform: UITransform = null!;

    waves: WaveInfo[] = [];

    protected onLoad(): void {
        this._sprite = this.node.getComponent(Sprite);
        this._uitransform = this.node.getComponent(UITransform);
        let material = this._sprite.getSharedMaterial(0);
        this.material = material;

        this.material.setProperty("GRID_SHAKE_TIME", GRID_SHAKE_TIME);
        this.material.setProperty("GRID_SHAKE_COUNT", GRID_SHAKE_COUNT);
        this.material.setProperty("WAVE_POWER", WAVE_POWER);
        this.material.setProperty("WAVE_SPEED", WAVE_SPEED);
        this.material.setProperty("WAVE_EFFECT_RANGE", WAVE_EFFECT_RANGE);
    }
    start() {
        // this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        EventManager.Instance.on(EVENT_ENUM.WAVE, (pos: Vec2) => {
            this.vec2_0 = pos;
            this.pushNewWave();
        });
    }

    update(deltaTime: number) {
        let now = Date.now();
        let maxTime = WAVE_EFFECT_RANGE / WAVE_SPEED + GRID_SHAKE_TIME;
        while (this.waves.length > 0) {
            let wave = this.waves[0];

            if ((now - wave.startTime) / 1000 > maxTime) {
                this.waves.shift();
            } else {
                break;
            }
        }

        // this.material.setProperty("waveCount", this.waves.length);

        let wave = this.waves[0];
        if (wave) {
            let transform = this.node.getComponent(UITransform);

            // wave.pos已经是相对于节点左下角的坐标，直接作为像素坐标使用
            let pixelX = wave.pos.x;
            let pixelY = wave.pos.y;
            let time = (now - wave.startTime) / 1000;

            const size = this._uitransform.contentSize;

            // 设置effect中的属性
            this.material.setProperty("waveX", pixelX);
            this.material.setProperty("waveY", pixelY);
            this.material.setProperty("waveTime", time);

            this.material.setProperty("pixleWidth", size.width);
            this.material.setProperty("pixleHeight", size.height);
        }
    }

    protected onDestroy(): void {
        this.node.off(Node.EventType.TOUCH_END, this.onTouchStart, this);
    }

    lastInputTime: number = 0;
    lastWavePos: Vec2 = Vec2.ZERO;

    vec3_0 = new Vec3();
    vec2_0 = new Vec2();
    onTouchStart(event: EventTouch) {
        event.getUILocation(this.vec2_0);

        this.pushNewWave();
    }

    private pushNewWave() {
        let now = Date.now();
        this.vec3_0.set(this.vec2_0.x, this.vec2_0.y, 0);

        this._uitransform.convertToNodeSpaceAR(this.vec3_0, this.vec3_0);
        console.log("world:", this.vec3_0);

        //  计算 UV 坐标 (0-1 范围)
        const spriteWidth = this._uitransform.width;
        const spriteHeight = this._uitransform.height;
        const anchorX = this._uitransform.anchorX;
        const anchorY = this._uitransform.anchorY;

        // 计算相对于 Sprite 左下角的坐标
        const relativeX = this.vec3_0.x + spriteWidth * anchorX;
        const relativeY =
            spriteHeight - (this.vec3_0.y + spriteHeight * anchorY);
        console.log("offset:", spriteWidth * anchorX, spriteHeight * anchorY);

        // 转换为 UV 坐标 (0-1)
        const uvX = relativeX / spriteWidth;
        const uvY = relativeY / spriteHeight;

        let finalLocation = new Vec2(relativeX, relativeY);

        if (
            now -
                this.lastInputTime +
                Vec2.distance(this.lastWavePos, finalLocation) >
            140
        ) {
            let info = {
                pos: finalLocation,
                startTime: now,
            };
            console.log("push,", finalLocation.x, finalLocation.y);
            this.waves.push(info);

            EventManager.Instance.emit(EVENT_ENUM.CAMERA_SHAKE, info);

            // 更新最后输入时间和位置
            this.lastInputTime = now;
            this.lastWavePos = finalLocation;
        }
    }
}
