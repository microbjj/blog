import { SpecialPanel } from '@/pages/post/components/special-panel/SpecialPanel'
import { useNavigate } from 'react-router'
import { openModal } from '@/actions'
import { useDispatch } from 'react-redux'
import { Loader } from '@/components'

export function PostContent({ post }) {
	const dispatch = useDispatch()
	const navigate = useNavigate()

	const onEdit = () => navigate(`/post/${post.id}/edit`)

	const onCommentDelete = (postId) => {
		dispatch(
			openModal({
				text: 'Удалить статью?',
				postId,
			}),
		)
	}

	if (!post.id) {
		return <Loader />
	}

	return (
		<div className="flex flex-col px-20 mb-6">
			<div className="mr-20">
				<img
					src={post.imageUrl}
					alt={post.title}
					className="w-md object-contain object-top float-left mr-8 mb-4"
				/>
				<div className="flex justify-between items-start mb-4 flex-col">
					<h2 className="text-xl font-bold mb-2">{post.title}</h2>
					<SpecialPanel
						publishedAt={post.publishedAt}
						editButton={
							<i
								className="fa fa-pencil-square-o cursor-pointer"
								onClick={onEdit}
								aria-hidden="true"
							></i>
						}
						deleteButton={
							<i
								onClick={() => onCommentDelete(post.id)}
								className="fa fa-trash-o cursor-pointer"
								aria-hidden="true"
							></i>
						}
					/>
				</div>
				<p className="text-base">{post.content}</p>
			</div>
		</div>
	)
}
