import { _decorator, Component, Node } from "cc";
import { EVENT_ENUM } from "db://assets/Enums";
import DataManager from "db://assets/RunTime/DataManager";
import EventManager from "db://assets/RunTime/EventManager";
import { Card } from "db://assets/script/Card/Card";
const { ccclass, property } = _decorator;

@ccclass("GuideFinger")
export class GuideFinger extends Component {
    _curCard: Card = null;
    start() {
        EventManager.Instance.on(EVENT_ENUM.NEXT_GUIDE, this.updateGuide, this);
    }
    updateGuide() {
        const _curCard = DataManager.Instance.guideCards.shift();
        if (!_curCard) return;
        this.node.setWorldPosition(_curCard.node.worldPosition);
        console.log("updateGuide", this.node.worldPosition);
    }
}
