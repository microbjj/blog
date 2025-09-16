export const getSession = async (hash) => {
	const response = await fetch(`http://localhost:3005/sessions/${hash}`)
	if (response.ok) {
		return await response.json()
	}
	return Promise.reject(new Error('Сессии не существует'))
}
