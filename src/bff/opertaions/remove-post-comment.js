import { deleteComment } from '@/bff/api'
import { ROLE } from '@/constants'
import { sessions } from '@/bff/sessions'

export const removePostComment = async (userSession, commentId) => {
	const accessRoles = [ROLE.ADMINISTRATOR, ROLE.MODERATOR]

	const access = await sessions.access(userSession, accessRoles)
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		}
	}

	await deleteComment(commentId)

	return {
		error: null,
		res: commentId,
	}
}
