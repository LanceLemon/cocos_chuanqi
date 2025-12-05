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

@ccclass("StateMachine")
export abstract class StateMachine extends Component {
    private _currentState: State = null;
    params: Map<string, IParamsValue> = new Map();
    stateMachines: Map<string, State> = new Map();
    animationCom: Animation = null!;

    getPrams(paramName: string) {
        if (this.params.has(paramName)) {
            return this.params.get(paramName).value;
        }
    }

    /**
     *
     * @param paramName trigger是消耗型的,使用一次就会全部被重置
     * @param value
     */
    setPrams(paramName: string, value: IParamsValue) {
        if (this.params.has(paramName)) {
            this.params.set(paramName, value);
            this.run();
            this.resetTrigger();
        }
    }

    get currentState() {
        return this._currentState;
    }
    set currentState(newState: State) {
        this._currentState = newState;
        this._currentState.run();
    }

    abstract init();

    resetTrigger() {
        for (const [_, value] of this.params) {
            if (value.type === FSM_PARAM_TYPE.TRIGGER) {
                value.value = false;
            }
        }
    }

    abstract run();
}
