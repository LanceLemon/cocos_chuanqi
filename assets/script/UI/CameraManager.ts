import { _decorator, Component, Node, Tween, tween, Vec3 } from "cc";
import { EVENT_ENUM } from "db://assets/Enums";
import EventManager from "db://assets/RunTime/EventManager";
const { ccclass, property } = _decorator;

@ccclass("CameraManager")
export class CameraManager extends Component {
    private shakeTween: Tween<Node> | null = null;
    start() {
        EventManager.Instance.on(EVENT_ENUM.CAMERA_SHAKE, () => {
            this.startShakeUpdate();
        });
    }
    private isShaking: boolean = false;
    private shakeTimer: number = 0;
    private strength: number = 0;
    private shakeDuration: number = 0;
    private originalPosition: Vec3 = new Vec3();
    private vibration: number = 0;
    update(deltaTime: number) {
        if (this.isShaking) {
            this.shakeTimer += deltaTime;

            // 检查是否还在震动时间内
            if (this.shakeTimer < this.shakeDuration) {
                // 使用 Math.random 生成随机震动偏移
                const offsetX = (Math.random() - 0.5) * this.strength;
                const offsetY = (Math.random() - 0.5) * this.strength;

                // 应用震动偏移
                this.node.setPosition(
                    this.originalPosition.x + offsetX,
                    this.originalPosition.y + offsetY,
                    this.originalPosition.z
                );
            } else {
                // 震动时间结束，恢复原始位置
                this.node.setPosition(Vec3.ZERO);
                this.isShaking = false;
            }
        }
    }

    startShakeUpdate(
        duration: number = 0.5,
        strength: number = 32,
        vibration: number = 10
    ): void {
        // 保存原始位置
        this.originalPosition = this.node.position.clone();

        // 设置震动参数
        this.isShaking = true;
        this.shakeDuration = duration;
        this.shakeTimer = 0;
        this.strength = strength;
        this.vibration = vibration;

        // 立即应用一次震动偏移
        const offsetX = (Math.random() - 0.5) * strength;
        const offsetY = (Math.random() - 0.5) * strength;
        this.node.setPosition(
            this.originalPosition.x + offsetX,
            this.originalPosition.y + offsetY,
            this.originalPosition.z
        );
    }

    /**
     * 开始相机震动
     * @param duration 震动持续时间（秒）
     * @param strength 震动强度
     * @param vibration 震动频率（每秒震动次数）
     */
    startShake(
        duration: number = 0.5,
        strength: number = 0.5,
        vibration: number = 10
    ): void {
        // 如果当前有震动效果，先停止
        if (this.shakeTween) {
            this.shakeTween.stop();
            this.shakeTween = null;
        }

        // 保存原始位置
        const originalPosition = this.node.position.clone();
        const startTime = Date.now();

        // 计算总震动次数 - 确保震动次数足够
        const totalShakes = Math.max(10, Math.floor(vibration * duration * 2)); // 乘以2确保震动频率足够

        // 创建震动效果
        this.shakeTween = tween(this.node).sequence(
            ...Array.from(
                { length: totalShakes },
                () =>
                    tween()
                        .call(() => {
                            // 每次回调时随机改变位置
                            const offsetX = (Math.random() - 0.5) * strength;
                            const offsetY = (Math.random() - 0.5) * strength;
                            const shakePosition = new Vec3(
                                originalPosition.x + offsetX,
                                originalPosition.y + offsetY,
                                originalPosition.z
                            );
                            this.node.setPosition(shakePosition);
                        })
                        .delay(0.016) // 约60fps的间隔，确保平滑震动
            )
        );

        // 执行震动并在结束后恢复原始位置
        this.shakeTween.start();

        // 在震动结束后恢复原始位置
        setTimeout(() => {
            this.node.setPosition(originalPosition);
            if (this.shakeTween) {
                this.shakeTween.stop();
                this.shakeTween = null;
            }
        }, duration * 1000);
    }

    /**
     * 停止相机震动
     */
    stopShake(): void {
        if (this.shakeTween) {
            this.shakeTween.stop();
            this.shakeTween = null;
        }
        // 恢复原始位置
        this.node.setPosition(
            this.node.position.x,
            this.node.position.y,
            this.node.position.z
        );
    }

    /**
     * 简化版震动效果 - 一次性震动
     * @param strength 震动强度
     * @param duration 震动持续时间
     */
    simpleShake(strength: number = 10, duration: number = 0.15): void {
        if (this.shakeTween) {
            this.shakeTween.stop();
        }

        const originalPos = this.node.position.clone();

        this.shakeTween = tween(this.node)
            .by(duration, { position: new Vec3(strength, strength, 0) })
            .to(duration, originalPos)
            .by(duration, { position: new Vec3(-strength, -strength, 0) })
            .to(duration, originalPos)
            .by(duration, { position: new Vec3(strength, -strength, 0) })
            .to(duration, originalPos)
            .start();
    }
}
