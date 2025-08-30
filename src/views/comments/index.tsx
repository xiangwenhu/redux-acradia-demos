import React from 'react';
import { counterSlice } from '../../store/slices/counter';


// eslint-disable-next-line react-refresh/only-export-components
export default () => {

    const count = counterSlice.useReduxState(s => s.count);

    return <div>
        <div>count: {count}</div>

        <div>
            <button onClick={() => counterSlice.actions.add(1)}>+1</button>
            <button onClick={() => counterSlice.actions.decrement(1)}>-1</button>
        </div>
    </div>
}