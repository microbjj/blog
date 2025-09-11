import { useEffect, useState } from 'react'
import { useServerRequest } from '@/hooks'
import { useDispatch, useSelector } from 'react-redux'
import { setPostIsLoading, setPosts } from '@/actions'
import { selectPostIsLoading, selectPosts } from '@/selectors'
import { Pagination, PostCard } from './components'
import { PAGINATION_LIMIT } from '@/constants'
import { getLastPage } from '@/pages/main/utils/get-last-page'

export function Main() {
	const dispatch = useDispatch()
	const [page, setPage] = useState(1)
	const [lastPage, setLastPage] = useState(1)
	const requestServer = useServerRequest()
	const posts = useSelector(selectPosts)
	const isLoading = useSelector(selectPostIsLoading)

	useEffect(() => {
		dispatch(setPostIsLoading(true))
		const getPosts = async () => {
			try {
				const { res, error } = await requestServer(
					'fetchPosts',
					page,
					PAGINATION_LIMIT,
				)
				if (error) {
					console.log('Ошибка:', error)
				}
				dispatch(setPosts(res.posts))
				setLastPage(getLastPage(res.links))
			} catch (error) {
				console.log('Ошибка при загрузке постов:', error)
			}
		}
		void getPosts()
	}, [page])

	if (isLoading) {
		return <div>Loading posts..</div>
	}

	return (
		<>
			<div className="grid grid-cols-3 gap-6 mx-auto">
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
			{lastPage > 1 && (
				<Pagination page={page} setPage={setPage} lastPage={lastPage} />
			)}
		</>
	)
}
