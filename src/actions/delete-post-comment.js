import { ACTION_TYPE } from '@/actions/action-type'

export const deletePostComment = (id) => ({
	type: ACTION_TYPE.DELETE_COMMENT,
	payload: { id },
})
