export function SpecialPanel({ publishedAt, editButton }) {
	return (
		<div className="flex gap-x-2 items-center justify-between w-full">
			<div className="flex gap-x-2 items-center">
				<i className="fa fa-calendar-o" aria-hidden="true"></i>
				<span className="text-sm text-gray-700">
					{new Date(publishedAt).toLocaleDateString('ru-RU')}
				</span>
			</div>
			<div className="flex items-center gap-x-2 text-[18px]">
				{editButton}
				<i className="fa fa-trash-o cursor-pointer" aria-hidden="true"></i>
			</div>
		</div>
	)
}
