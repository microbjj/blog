import { getRegisteredDate } from '@/bff/utils'

export const createPost = async (data) => {
	const response = await fetch('http://localhost:3005/posts', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			title: data.title,
			image_url: data.imageUrl,
			content: data.content,
			published_at: getRegisteredDate(),
		}),
	})

	return await response.json()
}
