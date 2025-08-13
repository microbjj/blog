export const getRoles = async () => {
	const loadedRoles = await fetch(`http://localhost:3005/roles`)
	if (loadedRoles) {
		return await loadedRoles.json()
	}
}
