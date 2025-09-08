import { ROLE } from '@/constants'
import { sessions } from '@/bff/sessions'
import { deleteComment, deletePostById, getComments } from '@/bff/api'

export const removePost = async (userSession, id) => {
	const accessRoles = [ROLE.ADMINISTRATOR]
	const access = await sessions.access(userSession, accessRoles)
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		}
	}

	await deletePostById(id)
	const comments = await getComments(id)
	await Promise.all(comments.map(({ id: commentId }) => deleteComment(commentId)))

	return {
		error: null,
		res: true,
	}
}
