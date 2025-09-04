import { getRegisteredDate } from '../utils'

export const createComment = async (postId, userId, content) => {
	const response = await fetch('http://localhost:3005/comments', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			author_id: userId,
			post_id: postId,
			content: content,
			published_at: getRegisteredDate(),
		}),
	})

	return await response.json()
}
