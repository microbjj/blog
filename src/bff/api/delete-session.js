export const deleteSession = async (hash) => {
	const response = await fetch(`http://localhost:3005/sessions/${hash}`, {
		method: 'DELETE',
	})

	return await response.json()
}
