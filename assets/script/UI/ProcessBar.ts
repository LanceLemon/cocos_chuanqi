import { _decorator, Component, Node, ProgressBar } from "cc";
import { AUDIO, EVENT_ENUM } from "db://assets/Enums";
import EffectManager from "db://assets/RunTime/EffectManager";
import EventManager from "db://assets/RunTime/EventManager";
const { ccclass, property } = _decorator;

@ccclass("ProcessBar")
export class ProcessBar extends Component {
    _processBar: ProgressBar = null!;
    _attached: boolean = false;
    start() {
        this._processBar = this.getComponent(ProgressBar);
        this._processBar.progress = 0;
    }

    update(deltaTime: number) {
        if (this._processBar.progress > 0 && !this._attached)
            this._processBar.progress -= deltaTime / 2;
    }

    progressPlus() {
        this.node.getChildByPath("Button/手套").active = false;

        EffectManager.Instance.playAudio(AUDIO.click);

        this._processBar.progress += 0.16;
        if (this._processBar.progress >= 1) {
            this._attached = true;
            this._processBar.progress = 1;
            EventManager.Instance.emit(EVENT_ENUM.GAME_OVER);

            console.log("game over");
        }
    }
}
