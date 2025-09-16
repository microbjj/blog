import { setPostData } from '@/actions/set-post-data'

export const loadPostAsync = (requestServer, postId) => async (dispatch) => {
	const { res, error } = await requestServer('fetchPost', postId)

	if (error) {
		return await error
	}
	dispatch(setPostData(res))
}
