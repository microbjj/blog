import { sessions } from '../sessions.js'
import { ROLE } from '../constants'
import { deleteUser, setUserRole } from '../api/index.js'

export const deleteCurrentUser = async (userSession, userId) => {
	const accessRoles = [ROLE.ADMINISTRATOR]

	if (!sessions.access(userSession, accessRoles)) {
		return {
			error: 'Доступ запрещен',
			res: null,
		}
	}

	await deleteUser(userId)

	return {
		error: null,
		res: true,
	}
}
