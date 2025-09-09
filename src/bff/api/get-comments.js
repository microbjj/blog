export const getComments = async (postId) => {
	const url = postId
		? `http://localhost:3005/comments/?post_id=${postId}`
		: 'http://localhost:3005/comments'

	const response = await fetch(url)

	if (!response.ok) {
		throw new Error(`Ошибка при запросе комментариев: ${postId}`)
	}
	return await response.json()
}
