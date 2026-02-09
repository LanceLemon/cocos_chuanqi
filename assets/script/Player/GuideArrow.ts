import { _decorator, Component, Node, Vec3 } from "cc";
const { ccclass, property } = _decorator;

@ccclass("GuideArrow")
export class GuideArrow extends Component {
    @property(Node)
    guideArrowTarget: Node = null!;
    start() {}

    update(deltaTime: number) {
        // 确保 guideArrow 和 guideArrowTarget 都存在
        if (!this.node || !this.guideArrowTarget) return;

        // 获取 guideArrow 和 guideArrowTarget 的世界坐标
        const arrowWorldPos = this.node.worldPosition;
        const targetWorldPos = this.guideArrowTarget.worldPosition;

        // 计算方向向量（从 arrow 指向 target）
        const direction = new Vec3();
        Vec3.subtract(direction, targetWorldPos, arrowWorldPos);

        // 计算角度（弧度转角度）
        const angle = Math.atan2(direction.y, direction.x) * (180 / Math.PI);

        // 设置 guideArrow 的旋转（绕 Z 轴旋转）
        this.node.eulerAngles = new Vec3(0, 0, angle + 10);
    }
}
