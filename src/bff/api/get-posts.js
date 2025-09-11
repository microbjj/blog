export const getPosts = async (page, limit) => {
	const response = await fetch(
		`http://localhost:3005/posts?_page=${page}&_limit=${limit}`,
	)
	if (!response.ok) {
		throw new Error(`Ошибка при запросе списка постов`)
	}

	const posts = await response.json()
	const links = response.headers.get('Link')

	return {
		posts,
		links,
	}
}
