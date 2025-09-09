export const getPosts = async () => {
	const response = await fetch(`http://localhost:3005/posts`)
	if (!response.ok) {
		throw new Error(`Ошибка при запросе списка постов`)
	}
	return await response.json()
}
