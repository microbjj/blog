export const getUser = async (loginToFind) => {
	const getUser = await fetch(`http://localhost:3005/users/?login=${loginToFind}`)
	if (getUser) {
		const user = await getUser.json()
		return await user[0]
	}
}
