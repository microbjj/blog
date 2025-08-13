import { userDTO } from '../dto/index.js'

export const getUsers = async () => {
	const response = await fetch('http://localhost:3005/users')
	if (response.ok) {
		const users = await response.json()
		return users.map(userDTO)
	}
	return [] // если пользователь не найден или ошибка
}
