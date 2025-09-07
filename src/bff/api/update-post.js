export const updatePost = async ({ id, imageUrl, title, content }) => {
	const response = await fetch(`http://localhost:3005/posts/${id}`, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			image_url: imageUrl,
			title,
			content,
		}),
	})

	return await response.json()
}
