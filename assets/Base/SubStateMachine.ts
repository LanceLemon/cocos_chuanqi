import {
    _decorator,
    Node,
    Component,
    path,
    AnimationClip,
    Animation,
} from "cc";
import { FSM_PARAM_TYPE, STATE_PARAM } from "db://assets/Enums";
import State from "db://assets/Base/State";
import { StateMachine } from "db://assets/Base/StateMachine";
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

@ccclass("SubStateMachine")
export abstract class SubStateMachine {
    private _currentState: State = null;
    stateMachines: Map<string, State> = new Map();

    constructor(protected fsm: StateMachine) {}

    get currentState() {
        return this._currentState;
    }
    set currentState(newState: State) {
        this._currentState = newState;
        this._currentState.run();
    }

    abstract run();
}
