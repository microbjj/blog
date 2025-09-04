export const getComments = async (postId) => {
	const response = await fetch(`http://localhost:3005/comments/?post_id=${postId}`)
	if (!response.ok) {
		throw new Error(`Ошибка при запросе комментариев: ${postId}`)
	}
	return await response.json()
}
