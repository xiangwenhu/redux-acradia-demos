import { legacy_createStore as create } from 'redux';
import rootReducer from './reducer';
import { connectStore } from 'redux-acradia';



export default function configureStore() {
    const store = create(rootReducer);
    connectStore(store)
    return store
}
