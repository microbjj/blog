import { getComments, getPosts } from '@/bff/api'
import { postDto } from '@/bff/dto/post-dto'
import { getCommentsCount } from '@/bff/utils'
import { commentDto } from '@/bff/dto'

export const fetchPosts = async (searchPhrase, page, limit) => {
	try {
		const [{ posts, links }, comments] = await Promise.all([
			getPosts(searchPhrase, page, limit),
			getComments(),
		])
		const postsDto = posts.map(postDto)
		const commentsDto = comments.map(commentDto)

		return {
			error: null,
			res: {
				posts: postsDto.map((post) => ({
					...post,
					commentsCount: getCommentsCount(commentsDto, post.id),
				})),
				links,
			},
		}
	} catch (error) {
		console.log('Ошибка при получении статей', error)
		return null
	}
}
