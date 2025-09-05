export const deleteComment = async (id) => {
	const response = await fetch(`http://localhost:3005/comments/${id}`, {
		method: 'DELETE',
	})

	return await response.json()
}
