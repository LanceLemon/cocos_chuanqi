import Singleton from "db://assets/Base/Singleton";

interface IItem {
    func: Function;
    ctx: unknown;
}

export default class EventManager extends Singleton {
    static get Instance() {
        return super.GetInstance<EventManager>();
    }

    private eventDic: Map<string, Array<IItem>> = new Map();

    on(eventName: string, func: Function, ctx?: unknown) {
        if (!this.eventDic.has(eventName)) {
            this.eventDic.set(eventName, [{ func, ctx }]);
        }
        this.eventDic.get(eventName)?.push({ func, ctx });
    }
    once(eventName: string, func: Function, ctx?: unknown) {
        if (!this.eventDic.has(eventName)) {
            this.eventDic.set(eventName, []);
        }
        // 检查是否已存在相同的回调函数，避免重复注册
        const eventList = this.eventDic.get(eventName);
        const isExist = eventList.some(
            (item) => item.func === func && item.ctx === ctx
        );

        if (!isExist) {
            eventList.push({ func, ctx });
        }
    }

    off(eventName: string, func: Function) {
        if (!this.eventDic.has(eventName)) {
            return;
        } else {
            const index = this.eventDic
                .get(eventName)
                .findIndex((i) => i.func === func);
            index > -1 && this.eventDic.get(eventName).splice(index, 1);
        }
    }

    emit(eventName: string, ...params: unknown[]) {
        if (this.eventDic.has(eventName)) {
            this.eventDic.get(eventName).forEach(({ func, ctx }) => {
                //如果有上下文,则绑定上下文;否则直接执行
                ctx ? func.apply(ctx, params) : func(...params);
            });
        }
    }

    clear() {
        this.eventDic.clear();
    }
}
