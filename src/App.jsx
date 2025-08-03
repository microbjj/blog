import { Route, Routes } from 'react-router'
import { Header } from './components/index.js'
import { Footer } from './components/footer/Footer.jsx'
import { Auth, Home } from './pages'

export function App() {
	const Main = ({ children }) => (
		<div className="grow flex flex-col px-4 py-8 mt-30 bg-white">{children}</div>
	)
	return (
		<div className="flex flex-col h-screen container m-auto bg-white">
			<Header />
			<Main>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/login" element={<Auth />} />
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
