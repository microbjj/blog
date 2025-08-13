import { sessions } from '../sessions.js'
import { ROLE } from '../constants'
import { setUserRole } from '../api/index.js'

export const updateUserRole = async (userSession, userId, newRoleId) => {
	const accessRoles = [ROLE.ADMINISTRATOR]

	if (!sessions.access(userSession, accessRoles)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		}
	}

	await setUserRole(userId, newRoleId)

	return {
		error: null,
		res: true,
	}
}
