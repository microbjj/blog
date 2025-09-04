import { getRoles } from '../api'
import { sessions } from '../sessions.js'
import { ROLE } from '../constants'

export const fetchRoles = async (userSession) => {
	const accessRoles = [ROLE.ADMINISTRATOR]

	const access = await sessions.access(userSession, accessRoles)
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		}
	}

	const roles = await getRoles()

	return {
		error: null,
		res: roles,
	}
}
