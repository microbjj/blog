import { useEffect } from 'react'
import { useServerRequest } from '@/hooks'
import { useDispatch, useSelector } from 'react-redux'
import { setPostIsLoading, setPosts } from '@/actions'
import { selectPostIsLoading, selectPosts } from '@/selectors'
import { PostCard } from './components'

export function Main() {
	const dispatch = useDispatch()
	const requestServer = useServerRequest()
	const posts = useSelector(selectPosts)
	const isLoading = useSelector(selectPostIsLoading)

	useEffect(() => {
		dispatch(setPostIsLoading(true))
		const getPosts = async () => {
			try {
				const { res, error } = await requestServer('fetchPosts')
				if (error) {
					console.log('Ошибка:', error)
				}
				dispatch(setPosts(res))
			} catch (error) {
				console.log('Ошибка при загрузке постов:', error)
			}
		}
		void getPosts()
	}, [])

	if (isLoading) {
		return <div>Loading posts..</div>
	}
	return (
		<div className="flex flex-wrap gap-10 justify-center">
			{posts.map((post) => (
				<PostCard
					key={post.id}
					id={post.id}
					title={post.title}
					imageUrl={post.imageUrl}
					publishedAt={post.publishedAt}
					commentsCount={post.commentsCount}
				/>
			))}
		</div>
	)
}
