//src/JS/store.js
import { createStore } from 'redux'
import rootReducer from '../JS/Reducers/Rootreducer'

const store = createStore(rootReducer)
export default store;