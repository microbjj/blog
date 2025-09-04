export const getUsers = async () => {
	const response = await fetch('http://localhost:3005/users')
	if (!response.ok) {
		throw new Error(`Ошибка при запросе пользователей!`)
	}
	return await response.json()
}
