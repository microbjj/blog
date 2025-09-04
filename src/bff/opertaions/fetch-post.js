import { getComments, getPost, getUsers } from '@/bff/api'
import { postDto } from '@/bff/dto/post-dto'
import { commentDto } from '@/bff/dto/comment-dto'

export const fetchPost = async (id) => {
	try {
		const responsePost = await getPost(id)
		const responseComments = await getComments(id)

		const users = await getUsers()

		const comments = responseComments.map((dBcomment) => commentDto(dBcomment))

		const commentsWithAuthors = comments.map((comment) => {
			const user = users.find((user) => user.id === comment.authorId)
			return {
				...comment,
				author: user.login,
			}
		})
		return {
			error: null,
			res: { ...postDto(responsePost), comments: commentsWithAuthors },
		}
	} catch (error) {
		console.log('Ошибка при получении товаров', error)
		return null
	}
}
