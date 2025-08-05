import { getUser } from './get-user.js'
import { createSession } from './create-session.js'
import { createUser } from './create-user.js'
import { ROLES } from '../constants'
import { sessions } from './sessions.js'

export const server = {
	async authorize(authLogin, authPassword) {
		const user = await getUser(authLogin)

		if (!user) {
			return {
				error: 'Пользователь не найден',
				res: null,
			}
		}

		if (authPassword !== user.password) {
			return {
				error: 'Неверный логин или пароль',
				res: null,
			}
		}

		return {
			error: null,
			res: {
				id: user.id,
				login: user.login,
				roleId: user.role_id,
				session: sessions.create(user),
			},
		}
	},

	async register(regLogin, regPassword) {
		const user = await getUser(regLogin)

		if (user) {
			return {
				error: 'Такой логин уже существует',
				res: null,
			}
		}

		const newUser = await createUser(regLogin, regPassword, ROLES.READER)
		console.log(newUser)
		return {
			error: null,
			res: {
				id: newUser.id,
				login: newUser.login,
				roleId: ROLES.READER,
				session: sessions.create(newUser),
			},
		}
	},

	async logout(session) {
		sessions.remove(session)
	},
}
