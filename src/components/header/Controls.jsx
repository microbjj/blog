import { Link, useNavigate } from 'react-router'

export function Controls() {
	const navigate = useNavigate()

	return (
		<div className="flex flex-col gap-y-2 w-[215px] items-end">
			<div className="flex gap-x-2">
				<Link
					to="/login"
					className="border border-gray-500 rounded-md px-4 py-1 hover:text-white hover:bg-blue-950"
				>
					Войти
				</Link>
			</div>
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
