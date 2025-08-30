import { create } from "redux-acradia";


interface CounterState {
    count: number;
}

interface CounterAction {
    add(num: number): void;
    decrement(num: number): void;
}


export const counterSlice = create<CounterState, CounterAction>({
    namespace: "counter",
}, (set, get) => ({
    state: {
        count: 0,
    },
    actions: {
        add(num) {
            return set({ count: get().count + num });
        },
        decrement(num) {
            return set({ count: get().count - num });
        }
    }
}))


