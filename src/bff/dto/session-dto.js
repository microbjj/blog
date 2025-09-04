export const sessionDto = (dbSession) => ({
	id: dbSession.id,
	userId: dbSession.user_id,
})
