import { ROLE } from '@/constants'
import { sessions } from '@/bff/sessions'
import { deleteUser } from '@/bff/api'

export const deleteCurrentUser = async (userSession, userId) => {
	const accessRoles = [ROLE.ADMINISTRATOR]

	const access = await sessions.access(userSession, accessRoles)
	if (!access) {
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
