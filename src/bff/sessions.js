import { v4 as uuidv4 } from 'uuid'

export const sessions = {
	list: {},
	create(user) {
		const hash = uuidv4()
		this.list[hash] = user
		return hash
	},
	remove(hash) {
		delete this.list[hash]
	},
}
