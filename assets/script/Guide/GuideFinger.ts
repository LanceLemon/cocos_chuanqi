import { _decorator, Component, Node, Sprite, Vec3 } from "cc";
import { EVENT_ENUM } from "db://assets/Enums";
import DataManager from "db://assets/RunTime/DataManager";
import EventManager from "db://assets/RunTime/EventManager";
import { Card } from "db://assets/script/Card/Card";
const { ccclass, property } = _decorator;

@ccclass("GuideFinger")
export class GuideFinger extends Component {
    _curCard: Card = null;
    _sprite: Sprite = null;
    start() {
        EventManager.Instance.once(
            EVENT_ENUM.NEXT_GUIDE,
            this.updateGuide,
            this,
        );

        this._sprite = this.node.getComponent(Sprite);
        this._sprite.enabled = false;
    }

    _offset = new Vec3(64, -32, 0);
    updateGuide() {
        const _curCard = DataManager.Instance.guideCards.shift();
        if (!_curCard) {
            this._sprite.enabled = false;
            return;
        }

        this._sprite.enabled = true;

        this.node.setWorldPosition(
            _curCard.node.worldPosition.clone().add(this._offset),
        );
        console.log("updateGuide", this.node.worldPosition);
    }
}
