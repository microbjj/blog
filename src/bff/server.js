import {
	auth,
	logout,
	register,
	fetchRoles,
	fetchUsers,
	updateUserRole,
	deleteCurrentUser,
} from './opertaions'

export const server = {
	fetchRoles,
	fetchUsers,
	updateUserRole,
	deleteCurrentUser,
	register,
	logout,
	auth,
}
