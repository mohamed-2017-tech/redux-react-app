//src/JS/Reducers/rootReducers.js
import { ADD_ARTICLE } from "../Constants/actions-Type";

const initialState = {
    posts: [
        {
            id: 1,
            title: 'my first post 1',
            content: 'my first content 1'
        }
    ]
}
const rootReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_ARTICLE:
            return {
                posts: [...state.posts, action.payload]
            }
        default:
            return state
    }
}

export default rootReducer