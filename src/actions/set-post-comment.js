import { ACTION_TYPE } from '@/actions/action-type'

export const setPostComment = (postComment) => ({
	type: ACTION_TYPE.SET_POST_COMMENT,
	payload: postComment,
})
