import { useLayoutEffect, useRef, useState } from 'react'
import { Input } from '@/components'
import { SpecialPanel } from '../special-panel/SpecialPanel'
import { sanitazeContent } from './utils/sanitaze-content'
import { useDispatch } from 'react-redux'
import { openModal, savePostAsync } from '@/actions'
import { useNavigate } from 'react-router'
import { useServerRequest } from '@/hooks'

export function PostForm({ post }) {
	const [imageUrlValue, setImageUrlValue] = useState(post.imageUrl)
	const [titleValue, setTitleValue] = useState(post.title)

	const contentRef = useRef(null)
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const requestServer = useServerRequest()

	useLayoutEffect(() => {
		setImageUrlValue(post.imageUrl)
		setTitleValue(post.title)
	}, [post.title, post.imageUrl])

	const onSave = async () => {
		const newContent = sanitazeContent(contentRef.current.innerHTML)

		let nextPage = ''
		try {
			nextPage = await dispatch(
				savePostAsync(requestServer, {
					id: post.id,
					imageUrl: imageUrlValue,
					title: titleValue,
					content: newContent,
				}),
			)
		} catch (error) {
			console.log('savePostAsync error', error)
		} finally {
			setTitleValue('')
			setImageUrlValue('')
			post.id === '' ? navigate(`/post/${nextPage}`) : navigate(`/post/${post.id}`)
		}
	}

	const onCommentDelete = (postId) => {
		dispatch(
			openModal({
				text: 'Удалить статью?',
				postId,
			}),
		)
	}

	const date = post.publishedAt ? post.publishedAt : new Date().toISOString()

	return (
		<div className="flex flex-col px-20 gap-y-4">
			<SpecialPanel
				publishedAt={date}
				editButton={
					<i
						onClick={onSave}
						className="fa fa-floppy-o cursor-pointer"
						aria-hidden="true"
					></i>
				}
				deleteButton={
					!post.publishedAt ? (
						''
					) : (
						<i
							onClick={() => onCommentDelete(post.id)}
							className="fa fa-trash-o cursor-pointer"
							aria-hidden="true"
						></i>
					)
				}
			/>
			<div className="flex items-center gap-x-2">
				<Input
					placeholder="Ссылка на изображение"
					className="w-full"
					value={imageUrlValue}
					onChange={(e) => setImageUrlValue(e.target.value)}
				/>
				<Input
					placeholder="Название статьи"
					className="text-base font-bold w-full"
					value={titleValue}
					onChange={(e) => setTitleValue(e.target.value)}
				/>
			</div>

			<div
				ref={contentRef}
				contentEditable={true}
				suppressContentEditableWarning={true}
				className="text-base whitespace-pre-line border border-gray-500 py-1 px-2 rounded-md h-100 text-wrap"
			>
				{post.content}
			</div>
		</div>
	)
}
