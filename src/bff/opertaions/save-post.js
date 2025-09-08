import { ROLE } from '@/bff/constants'
import { sessions } from '@/bff/sessions'
import { createPost, updatePost } from '@/bff/api'

export const savePost = async (userSession, data) => {
	const accessRoles = [ROLE.ADMINISTRATOR]

	const access = await sessions.access(userSession, accessRoles)
	if (!access) {
		return {
			error: 'Доступ запрещен',
			res: null,
		}
	}

	const isCreating = data.id === ''
	const update = isCreating ? await createPost(data) : await updatePost(data)

	return {
		error: null,
		res: update,
	}
}
