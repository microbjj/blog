import { Comments, PostContent, PostForm } from '@/pages/post/components'
import { useDispatch, useSelector } from 'react-redux'
import { useMatch, useParams } from 'react-router'
import { useEffect, useLayoutEffect } from 'react'
import { useServerRequest } from '@/hooks'
import { loadPostAsync } from '@/actions'
import { selectPost } from '@/selectors/select-post'
import { RESET_POST_DATA } from '@/actions/reset-post-data'

export function Post() {
	const { id } = useParams()
	const isEditing = useMatch('/post/:id/edit')
	const isCreating = useMatch('/post')
	const dispatch = useDispatch()
	const requestServer = useServerRequest()
	const post = useSelector(selectPost)

	useLayoutEffect(() => {
		dispatch(RESET_POST_DATA)
	}, [])

	useEffect(() => {
		if (isCreating) {
			return
		}
		dispatch(loadPostAsync(requestServer, id))
	}, [id])

	return (
		<div>
			{isCreating || isEditing ? (
				<PostForm post={post} />
			) : (
				<>
					<PostContent post={post} />
					<Comments postId={post.id} />
				</>
			)}
		</div>
	)
}
