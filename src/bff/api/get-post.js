export const getPost = async (id) => {
	const response = await fetch(`http://localhost:3005/posts/${id}`)
	if (!response.ok) {
		throw new Error(`Ошибка при запросе продукта: ${id}`)
	}
	return await response.json()
}
