import { v4 as uuidv4 } from 'uuid'
import { createSession, deleteSession, getSession, getUserById } from '@/bff/api'

export const sessions = {
	async create(user) {
		const hash = uuidv4()
		await createSession(hash, user.id)
		return hash
	},
	async remove(hash) {
		await deleteSession(hash)
	},
	async access(hash, accessRoles) {
		try {
			const session = await getSession(hash)
			const user = await getUserById(session.user_id)

			return !!user && accessRoles.includes(user.role_id)
		} catch (error) {
			return null
		}
	},
}
