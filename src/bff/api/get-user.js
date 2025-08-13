import { userDTO } from '../dto/index.js'

export const getUser = async (loginToFind) => {
	const response = await fetch(`http://localhost:3005/users/?login=${loginToFind}`)
	if (response.ok) {
		const users = await response.json()
		const user = users[0]
		if (user) {
			return userDTO(user)
		}
	}
	return null // если пользователь не найден или ошибка
}
