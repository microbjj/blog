export const getPost = async (id) => {
	const response = await fetch(`http://localhost:3005/posts/${id}`)

	if (response.status === 200) {
		return await response.json()
	}

	let errorMessage
	switch (response.status) {
		case 404:
			errorMessage = `Такой статьи не существует`
			break
		default:
			errorMessage = `Ошибка при запросе статьи: ${id}`
	}

	return Promise.reject(new Error(errorMessage))
}
