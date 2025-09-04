import { sessions } from '../sessions.js'
import { ROLE } from '@/constants'
import { getUsers } from '@/bff/api'
import { userDTO } from '@/bff/dto'

export const fetchUsers = async (userSession) => {
	const accessRoles = [ROLE.ADMINISTRATOR]

	const access = await sessions.access(userSession, accessRoles)
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		}
	}

	const users = await getUsers()

	return {
		error: null,
		res: users.map((user) => userDTO(user)),
	}
}
