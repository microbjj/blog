import { useSelector } from 'react-redux'
import { SelectUserSession } from '@/selectors'
import { server } from '@/bff'
import { useCallback } from 'react'

export const useServerRequest = () => {
	const session = useSelector(SelectUserSession)

	return useCallback(
		(operation, ...params) => {
			const request = ['register', 'auth', 'fetchPost', 'fetchPosts'].includes(
				operation,
			)
				? params
				: [session, ...params]
			return server[operation](...request)
		},
		[session],
	)
}
