import { Comments, PostContent } from '@/pages/post/components'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router'
import { useEffect } from 'react'
import { useServerRequest } from '@/hooks'
import { loadPostAsync } from '@/actions'
import { selectPost } from '@/selectors/select-post'

export function Post() {
	const { id } = useParams()
	const dispatch = useDispatch()
	const requestServer = useServerRequest()
	const post = useSelector(selectPost)
	// const comments = useSelector(({ post }) => post.comments)

	useEffect(() => {
		dispatch(loadPostAsync(requestServer, id))
	}, [dispatch, requestServer, id])

	if (!post.id) {
		return <div className="text-3xl">Load..</div>
	}
	return (
		<div>
			<PostContent post={post} />
			<Comments comments={post.comments} postId={post.id} />
		</div>
	)
}
