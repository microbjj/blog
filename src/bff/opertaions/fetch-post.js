import { getComments, getPost, getUsers } from '@/bff/api'
import { postDto } from '@/bff/dto/post-dto'
import { commentDto } from '@/bff/dto/comment-dto'

export const fetchPost = async (id) => {
	try {
		const [responsePost, responseComments, users] = await Promise.all([
			getPost(id),
			getComments(id),
			getUsers(),
		])

		const comments = responseComments.map(commentDto)
		const commentsWithAuthors = comments.map((comment) => {
			const user = users.find((user) => user.id === comment.authorId)
			return {
				...comment,
				author: user.login,
			}
		})
		return {
			res: { ...postDto(responsePost), comments: commentsWithAuthors },
			error: null,
		}
	} catch (error) {
		return {
			res: null,
			error: {
				message: error.message,
			},
		}
	}
}
