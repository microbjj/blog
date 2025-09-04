export const getUserById = async (id) => {
	const response = await fetch(`http://localhost:3005/users/${id}`)
	if (!response.ok) {
		throw new Error(`Ошибка при запросе пользователя: ${id}`)
	}
	return await response.json()
}
