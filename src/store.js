import { postReducer, postsReducer, userReducer, usersReducer } from './reducers/index.js'
import { combineReducers, configureStore } from '@reduxjs/toolkit'

const reducer = combineReducers({
	user: userReducer,
	users: usersReducer,
	post: postReducer,
	posts: postsReducer,
})

export const store = configureStore({ reducer: reducer })
