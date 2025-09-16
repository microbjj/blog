import { createComment, getUserById, getUsers } from '@/bff/api'
import { commentDto } from '@/bff/dto/comment-dto'
import { ROLE } from '@/constants'
import { sessions } from '@/bff/sessions'

export const addComment = async (userSession, postId, userId, content) => {
	const accessRoles = [ROLE.ADMINISTRATOR, ROLE.MODERATOR, ROLE.READER]

	const access = await sessions.access(userSession, accessRoles)
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		}
	}

	const comment = await createComment(postId, userId, content)
	const user = await getUserById(userId)

	return {
		res: { ...commentDto(comment), author: user.login },
		error: null,
	}
}
