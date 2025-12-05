import { _decorator, Component, Node } from "cc";
const { ccclass, property } = _decorator;

@ccclass("StartManager")
export class StartManager extends Component {
    protected onLoad(): void {}

    start() {}

    update(deltaTime: number) {}

    handleEntry() {}
}
