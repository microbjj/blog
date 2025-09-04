export const createSession = async (hash, userId) => {
	const response = await fetch('http://localhost:3005/sessions', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			id: hash,
			user_id: userId,
		}),
	})

	return await response.json()
}
