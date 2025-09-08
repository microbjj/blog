import { ACTION_TYPE } from '@/actions'

const initPostsState = {}

export const postsReducer = (state = initPostsState, action) => {
	switch (action.type) {
		case ACTION_TYPE.DELETE_POST: {
			return {
				...state,
				posts: state.posts.filter((post) => post.id !== action.payload.id),
			}
		}
		default:
			return state
	}
}
