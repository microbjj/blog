
export const getUsers = async () => {
	const loadUsers = await fetch('http://localhost:3005/users')
	return loadUsers.json()
}
