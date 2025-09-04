export function PostContent({ post }) {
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
					<div className="flex gap-x-2 items-center justify-between w-full">
						<div className="flex gap-x-2 items-center">
							<i className="fa fa-calendar-o" aria-hidden="true"></i>
							<span className="text-sm text-gray-700">
								{new Date(post.publishedAt).toLocaleDateString('ru-RU')}
							</span>
						</div>
						<div className="flex items-center gap-x-2 text-[18px]">
							<i className="fa fa-pencil-square-o" aria-hidden="true"></i>
							<i className="fa fa-trash-o" aria-hidden="true"></i>
						</div>
					</div>
				</div>
				<p className="text-base">{post.content}</p>
			</div>
		</div>
	)
}
