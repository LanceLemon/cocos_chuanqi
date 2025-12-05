import { AnimationClip } from "cc";

import { SubStateMachine } from "db://assets/Base/SubStateMachine";
import { StateMachine } from "db://assets/Base/StateMachine";
import { STATE_PARAM } from "db://assets/Enums";
import State from "db://assets/Base/State";

export default class MoveSubStateMachine extends SubStateMachine {
    constructor(fsm: StateMachine) {
        super(fsm);
        this.stateMachines.set(
            STATE_PARAM.IDLE,
            new State(fsm, STATE_PARAM.IDLE, AnimationClip.WrapMode.Loop)
        );
    }

    run() {}
}
