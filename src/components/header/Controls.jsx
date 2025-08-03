import { Link, useNavigate } from 'react-router'
import { Button } from '../button/Button.jsx'

export function Controls() {
	const navigate = useNavigate()

	return (
		<div className="flex flex-col gap-y-2 w-[215px] items-end">
			<Link to="/login">
				<Button>Войти</Button>
			</Link>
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
