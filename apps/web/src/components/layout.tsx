import { Outlet } from "react-router";

import { useSession } from "../lib/auth-client";

export function Layout() {
	const { data: session, isPending } = useSession();

	return (
		<div className="min-h-screen bg-background text-foreground">
			<header className="border-b border-border">
				<div className="container mx-auto flex h-16 items-center justify-between px-4">
					<a href="/" className="text-xl font-bold">
						Quickstarter
					</a>
					<nav className="flex items-center gap-4">
						{isPending ? (
							<span className="text-sm text-muted-foreground">Loading...</span>
						) : session?.user ? (
							<div className="flex items-center gap-3">
								<span className="text-sm">{session.user.email}</span>
								<button
									type="button"
									onClick={() => {
										fetch("/api/auth/sign-out", { method: "POST" }).then(() => {
											window.location.href = "/";
										});
									}}
									className="rounded-md bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
								>
									Sign Out
								</button>
							</div>
						) : (
							<a
								href="/login"
								className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
							>
								Sign In
							</a>
						)}
					</nav>
				</div>
			</header>
			<main className="container mx-auto px-4 py-8">
				<Outlet />
			</main>
		</div>
	);
}
