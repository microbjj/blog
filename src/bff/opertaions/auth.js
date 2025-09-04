import { getUser } from '@/bff/api'
import { sessions } from '@/bff/sessions'

export const auth = async (authLogin, authPassword) => {
	const user = await getUser(authLogin)

	if (!user) {
		return {
			error: 'Пользователь не найден',
			res: null,
		}
	}

	const { id, login, password, roleId } = user

	if (authPassword !== password) {
		return {
			error: 'Неверный логин или пароль',
			res: null,
		}
	}

	const hash = await sessions.create(user)

	return {
		error: null,
		res: {
			id,
			login,
			roleId,
			session: hash,
		},
	}
}
