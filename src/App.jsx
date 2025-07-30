import { Route, Routes } from 'react-router'
import { Header } from './components/index.js'

export function App() {
	const Main = ({ children }) => (
		<div className="grow flex flex-col px-4 py-8 mt-30 bg-amber-100">{children}</div>
	)
	const Footer = () => <div className="px-4 py-8">Footer</div>
	return (
		<div className="flex flex-col h-screen container m-auto bg-white">
			<Header />
			<Main>
				<Routes>
					<Route path="/" element={<div>Главная страница</div>} />
					<Route path="/login" element={<div>Авторизация</div>} />
					<Route path="/register" element={<div>Регистрация</div>} />
					<Route path="/users" element={<div>Пользователи</div>} />
					<Route path="/post" element={<div>Новая статья</div>} />
					<Route path="/post/:postId" element={<div>Статья</div>} />
					<Route path="*" element={<div>Ошибка 404</div>} />
				</Routes>
			</Main>
			<Footer />
		</div>
	)
}
