import { setPostData } from '@/actions/set-post-data'

export const savePostAsync = (requestServer, newPostData) => async (dispatch) => {
	const { res, error } = await requestServer('savePost', newPostData)
	if (error) {
		return error
	}

	if (res) {
		dispatch(setPostData(res))
		return res.id
	}
}
