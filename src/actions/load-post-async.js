import { setPostData } from '@/actions/set-post-data'

export const loadPostAsync = (requestServer, postId) => async (dispatch) => {
	const { res } = await requestServer('fetchPost', postId)
	if (res) {
		dispatch(setPostData(res))
	}
}
