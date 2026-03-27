import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import { Layout } from "./components/layout";
import { HomePage } from "./routes/home";
import { LoginPage } from "./routes/login";

export function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route path="/" element={<HomePage />} />
					<Route path="/login" element={<LoginPage />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
