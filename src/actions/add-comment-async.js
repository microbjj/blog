import { setPostComment } from '@/actions/set-post-comment'

export const addCommentAsync =
	(requestServer, postId, userId, content) => async (dispatch) => {
		const { res, error } = await requestServer('addComment', postId, userId, content)
		if (res) {
			dispatch(setPostComment(res))
		}
	}
