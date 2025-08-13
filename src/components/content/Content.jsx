export const Content = ({ children, error }) =>
	error ? (
		<>
			<h2 className="font-bold text-xl self-center mb-4">Ошибка</h2>
			<h2>{error}</h2>
		</>
	) : (
		children
	)
