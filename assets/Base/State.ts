import { animation, AnimationClip } from "cc";
import { StateMachine } from "db://assets/Base/StateMachine";

/**
 * 动画状态机
 * animationClip
 * animationCom
 */
export default class State {
    private animationClip: AnimationClip;

    /**
     *
     * @param fsm 状态机
     * @param path 动画加载路径/名称
     * @param wrapMode 动画播放模式
     */
    constructor(
        private fsm: StateMachine,
        public path: string,
        private wrapMode: AnimationClip.WrapMode = AnimationClip.WrapMode.Normal
    ) {
        this.init();
    }

    init() {
        this.animationClip = this.fsm.animationCom.clips.find(
            (clip) => clip.name === this.path
        );
        if (!this.animationClip) {
            console.error(`动画不存在:${this.path}`);
        } else {
            console.log(`动画已加载:${this.path}`);
        }
    }
    run() {
        this.fsm.animationCom.defaultClip = this.animationClip;
        this.fsm.animationCom.play();
        // console.log(`player动画开始播放:${this.path}`);
    }
}
