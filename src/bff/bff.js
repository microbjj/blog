import { getUser } from './get-user.js'
import { createSession } from './create-session.js'
import { createUser } from './create-user.js'
import { ROLES } from './constants'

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
			res: createSession(user.role_id),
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

		await createUser(regLogin, regPassword, ROLES.READER)

		return {
			error: null,
			res: createSession(ROLES.READER),
		}
	},
}
