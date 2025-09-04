import { getUser, createUser } from '../api'
import { sessions } from '../sessions.js'
import { ROLE } from '../constants'

export const register = async (regLogin, regPassword) => {
	const user = await getUser(regLogin)

	if (user) {
		return {
			error: 'Такой логин уже существует',
			res: null,
		}
	}

	const newUser = await createUser(regLogin, regPassword, ROLE.READER)
	const hash = await sessions.create(newUser)

	return {
		error: null,
		res: {
			id: newUser.id,
			login: newUser.login,
			roleId: ROLE.READER,
			session: hash,
		},
	}
}
