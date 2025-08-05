import { getRegisteredDate } from './generate-date.js'

export const createUser = async (login, password, role_id) => {
	const response = await fetch('http://localhost:3005/users', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			login,
			password,
			registered_at: getRegisteredDate(),
			role_id,
		}),
	})

	return await response.json()
}
