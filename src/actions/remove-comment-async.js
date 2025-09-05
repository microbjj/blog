import { deletePostComment } from '@/actions/delete-post-comment'

export const removeCommentAsync = (requestServer, id) => async (dispatch) => {
	const { res } = await requestServer('removePostComment', id)
	if (res) {
		dispatch(deletePostComment(res))
	}
}
