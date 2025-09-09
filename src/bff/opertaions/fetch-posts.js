import { getComments, getPosts } from '@/bff/api'
import { postDto } from '@/bff/dto/post-dto'
import { getCommentsCount } from '@/bff/utils'
import { commentDto } from '@/bff/dto'

export const fetchPosts = async () => {
	try {
		const [posts, comments] = await Promise.all([getPosts(), getComments()])
		const postsDto = posts.map(postDto)
		const commentsDto = comments.map(commentDto)

		return {
			error: null,
			res: postsDto.map((post) => ({
				...post,
				commentsCount: getCommentsCount(commentsDto, post.id),
			})),
		}
	} catch (error) {
		console.log('Ошибка при получении постов', error)
		return null
	}
}
