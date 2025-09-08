export const removePostAsync = (requestServer, id) => async () => {
	await requestServer('removePost', id)
}
