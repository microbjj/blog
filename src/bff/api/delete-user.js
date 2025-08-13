export const deleteUser = async (id) => {
	const response = await fetch(`http://localhost:3005/users/${id}`, {
		method: 'DELETE',
		headers: {
			'Content-Type': 'application/json',
		},
	})

	return await response.json()
}
