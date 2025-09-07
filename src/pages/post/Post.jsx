import { Comments, PostContent, PostForm } from '@/pages/post/components'
import { useDispatch, useSelector } from 'react-redux'
import { useMatch, useParams } from 'react-router'
import { useEffect } from 'react'
import { useServerRequest } from '@/hooks'
import { loadPostAsync } from '@/actions'
import { selectPost } from '@/selectors/select-post'

export function Post() {
	const { id } = useParams()
	const isEditing = useMatch('/post/:id/edit')
	const dispatch = useDispatch()
	const requestServer = useServerRequest()
	const post = useSelector(selectPost)

	if (!id) {
		console.log('No ID')
		return
	}

	useEffect(() => {
		dispatch(loadPostAsync(requestServer, id))
	}, [id])

	if (!post.id) {
		return <div className="text-3xl">Load..</div>
	}
	return (
		<div>
			{isEditing ? (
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
