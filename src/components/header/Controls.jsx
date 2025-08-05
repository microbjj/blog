import { Link, useNavigate } from 'react-router'
import { Button } from '../button/Button.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { SelectUserLogin, selectUserRole, SelectUserSession } from '../../selectors'
import { ROLES } from '../../constants'
import { logout } from '../../actions'

export function Controls() {
	const navigate = useNavigate()
	const dispatch = useDispatch()

	const roleId = useSelector(selectUserRole)
	const login = useSelector(SelectUserLogin)
	const session = useSelector(SelectUserSession)

	const userLogout = () => {
		dispatch(logout(session))
		navigate('login')
	}

	return (
		<div className="flex flex-col gap-y-2 w-[215px] items-end">
			{roleId === ROLES.GUEST ? (
				<Link to="/login">
					<Button>Войти</Button>
				</Link>
			) : (
				<div className="flex gap-x-3 items-center">
					<div className="font-bold">{login}</div>
					<button
						onClick={userLogout}
						className="text-xl cursor-pointer hover:text-blue-950"
					>
						<i className="fa fa-sign-out" aria-hidden="true"></i>
					</button>
				</div>
			)}

			<div className="flex gap-x-4">
				<button
					onClick={() => navigate(-1)}
					className="cursor-pointer hover:text-blue-950"
				>
					<i className="fa fa-backward" aria-hidden="true"></i>
				</button>
				<Link to="/post" className="cursor-pointer hover:text-blue-950">
					<i className="fa fa-file-text-o" aria-hidden="true"></i>
				</Link>
				<Link to="/users" className="cursor-pointer hover:text-blue-950">
					<i className="fa fa-users" aria-hidden="true"></i>
				</Link>
			</div>
		</div>
	)
}
