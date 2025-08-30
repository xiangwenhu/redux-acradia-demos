import { combineReducers } from 'redux';
import {counterSlice} from '../slices/counter';

// 示例：引入你的各个 slice reducer
// import userReducer from './user';
// import counterReducer from './counter';

const rootReducer = combineReducers({
  // user: userReducer,
  // counter: counterReducer,
  // 这里添加你的其他 reducer
    [counterSlice.namespace]: counterSlice.reducer,
});

export default rootReducer;