export const getPosts = async (searchPhrase, page, limit) => {
	const response = await fetch(
		`http://localhost:3005/posts?_page=${page}&_limit=${limit}&title_like=${searchPhrase}`,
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
