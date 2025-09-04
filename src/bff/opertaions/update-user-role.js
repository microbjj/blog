import { sessions } from '../sessions.js'
import { ROLE } from '../constants'
import { setUserRole } from '@/bff/api'

export const updateUserRole = async (userSession, userId, newRoleId) => {
	const accessRoles = [ROLE.ADMINISTRATOR]

	const access = await sessions.access(userSession, accessRoles)
	if (!access) {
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
