import { ROLES } from '../constants'
import { removeComment } from './session'

export const createSession = (roleId) => {
	const session = {
		logOut() {
			Object.keys(createSession).forEach((key) => {
				delete createSession[key]
			})
		},
	}

	switch (roleId) {
		case ROLES.ADMINISTRATOR: {
			session.removeComment = removeComment
			break
		}
		case ROLES.MODERATOR: {
			session.removeComment = removeComment
			break
		}
		case ROLES.READER: {
			break
		}

		default: // nothing
	}

	return session
}
