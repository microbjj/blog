export const deletePostById = async (id) => {
	const response = await fetch(`http://localhost:3005/posts/${id}`, {
		method: 'DELETE',
	})

	return await response.json()
}
