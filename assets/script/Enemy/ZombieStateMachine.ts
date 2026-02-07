import {
    _decorator,
    Node,
    Component,
    path,
    AnimationClip,
    Animation,
} from "cc";
import { FSM_PARAM_TYPE, STATE_PARAM } from "../../Enums";
import State from "db://assets/Base/State";
import { StateMachine } from "../../Base/StateMachine";
const { ccclass, property } = _decorator;

type ParamsValueType = boolean | number;

export interface IParamsValue {
    type: FSM_PARAM_TYPE;
    value: ParamsValueType;
}

/**
 *
 * @returns 得到一个默认为false的trigger
 */
export const getInitParamsTrigger = () => {
    return {
        type: FSM_PARAM_TYPE.TRIGGER,
        value: false,
    };
};

@ccclass("ZombieStateMachine")
export class ZombieStateMachine extends StateMachine {
    init() {
        this.animationCom = this.node.getComponentInChildren(Animation);
        this.initParams();
        this.initStateMachines();
        this.initAnimationEvents();
    }

    initParams() {
        this.params.set(STATE_PARAM.IDLE, getInitParamsTrigger());
        this.params.set(STATE_PARAM.HURT, getInitParamsTrigger());
        this.params.set(STATE_PARAM.DEAD, getInitParamsTrigger());
        this.params.set(STATE_PARAM.ATTACK, getInitParamsTrigger());
        this.params.set(STATE_PARAM.WALK, getInitParamsTrigger());
    }

    initStateMachines() {
        this.stateMachines.set(
            STATE_PARAM.IDLE,
            new State(this, STATE_PARAM.IDLE, AnimationClip.WrapMode.Loop)
        );
        this.stateMachines.set(
            STATE_PARAM.HURT,
            new State(this, STATE_PARAM.HURT, AnimationClip.WrapMode.Normal)
        );
        this.stateMachines.set(
            STATE_PARAM.DEAD,
            new State(this, STATE_PARAM.DEAD, AnimationClip.WrapMode.Normal)
        );
        this.stateMachines.set(
            STATE_PARAM.ATTACK,
            new State(this, STATE_PARAM.ATTACK, AnimationClip.WrapMode.Normal)
        );
        this.stateMachines.set(
            STATE_PARAM.WALK,
            new State(this, STATE_PARAM.WALK, AnimationClip.WrapMode.Loop)
        );
    }

    initAnimationEvents() {
        this.animationCom.on(Animation.EventType.FINISHED, () => {
            const name = this.animationCom.defaultClip.name;
            const whiteList = [STATE_PARAM.ATTACK, STATE_PARAM.HURT];

            if (whiteList.some((item) => item === name)) {
                this.setPrams(STATE_PARAM.IDLE, {
                    type: FSM_PARAM_TYPE.TRIGGER,
                    value: true,
                });
            }
        });
    }

    resetTrigger() {
        for (const [_, value] of this.params) {
            if (value.type === FSM_PARAM_TYPE.TRIGGER) {
                value.value = false;
            }
        }
    }

    run() {
        switch (this.currentState) {
            case this.stateMachines.get(STATE_PARAM.IDLE):
                //可转到DEAD,且优先级最高
                if (this.getPrams(STATE_PARAM.DEAD)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.DEAD
                    );
                    break;
                }
                if (this.getPrams(STATE_PARAM.ATTACK)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.ATTACK
                    );
                    break;
                }

                //可转到MOVE,优先级最低
                if (this.getPrams(STATE_PARAM.HURT)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.HURT
                    );
                    break;
                }
                if (this.getPrams(STATE_PARAM.WALK)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.WALK
                    );
                    break;
                }
            case this.stateMachines.get(STATE_PARAM.HURT):
                if (this.getPrams(STATE_PARAM.DEAD)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.DEAD
                    );
                    break;
                }

                if (!this.getPrams(STATE_PARAM.HURT)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.IDLE
                    );
                    break;
                }

            case this.stateMachines.get(STATE_PARAM.ATTACK):
                if (this.getPrams(STATE_PARAM.DEAD)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.DEAD
                    );
                    break;
                }
                if (this.getPrams(STATE_PARAM.IDLE)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.IDLE
                    );
                    break;
                }
                break;

            case this.stateMachines.get(STATE_PARAM.DEAD):
                break;

            case this.stateMachines.get(STATE_PARAM.WALK):
                if (this.getPrams(STATE_PARAM.ATTACK)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.ATTACK
                    );
                    break;
                }
                if (!this.getPrams(STATE_PARAM.WALK)) {
                    this.currentState = this.stateMachines.get(
                        STATE_PARAM.IDLE
                    );
                    break;
                }
            default:
                this.currentState = this.stateMachines.get(STATE_PARAM.IDLE);
                break;
        }
    }
}
