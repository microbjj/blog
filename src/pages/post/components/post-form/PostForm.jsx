import { useRef } from 'react'
import { Input } from '@/components'
import { SpecialPanel } from '../special-panel/SpecialPanel'
import { sanitazeContent } from './utils/sanitaze-content'
import { useDispatch } from 'react-redux'
import { savePostAsync } from '@/actions'
import { useNavigate } from 'react-router'
import { useServerRequest } from '@/hooks'

export function PostForm({ post }) {
	const imageRef = useRef(null)
	const titleRef = useRef(null)
	const contentRef = useRef(null)
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const requestServer = useServerRequest()

	const onSave = async () => {
		const newImageUrl = imageRef.current.value
		const newTitle = titleRef.current.value
		const newContent = sanitazeContent(contentRef.current.innerHTML)

		try {
			await dispatch(
				savePostAsync(requestServer, {
					id: post.id,
					imageUrl: newImageUrl,
					title: newTitle,
					content: newContent,
				}),
			)
		} catch (error) {
			console.log('savePostAsync error', error)
		} finally {
			navigate(`/post/${post.id}`)
		}
	}

	return (
		<div className="flex flex-col px-20 mb-6">
			<div className="mr-20">
				<Input
					ref={imageRef}
					placeholder="Ссылка на изображение"
					className="w-md object-contain object-top float-left mr-8 mb-4 h-60"
					defaultValue={post.imageUrl}
				/>

				<div className="flex justify-between items-start mb-4 flex-col">
					<Input
						ref={titleRef}
						placeholder="Название статьи"
						defaultValue={post.title}
						className="text-base font-bold w-full mb-2"
					/>
					<SpecialPanel
						publishedAt={post.publishedAt}
						editButton={
							<i
								onClick={onSave}
								className="fa fa-floppy-o  cursor-pointer"
								aria-hidden="true"
							></i>
						}
					/>
				</div>
				<div
					ref={contentRef}
					contentEditable={true}
					suppressContentEditableWarning={true}
					className="text-base whitespace-pre-line"
				>
					{post.content}
				</div>
			</div>
		</div>
	)
}
