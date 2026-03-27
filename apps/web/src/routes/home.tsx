import { useSession } from "../lib/auth-client";

export function HomePage() {
	const { data: session, isPending } = useSession();

	if (isPending) {
		return (
			<div className="flex min-h-[60vh] items-center justify-center">
				<div className="animate-pulse text-muted-foreground">Loading...</div>
			</div>
		);
	}

	return (
		<div className="mx-auto max-w-2xl py-16 text-center">
			<h1 className="mb-4 text-4xl font-bold tracking-tight">
				Welcome to Quickstarter
			</h1>
			<p className="mb-8 text-lg text-muted-foreground">
				A full-stack hackathon starter template with authentication, theming,
				and database ready to go.
			</p>

			{session?.user ? (
				<div className="rounded-lg border border-border bg-card p-6 text-left">
					<h2 className="mb-2 text-lg font-semibold">
						Welcome back, {session.user.name || session.user.email}!
					</h2>
					<p className="text-muted-foreground">
						You are signed in. Start building your hackathon project by editing
						the routes in <code className="rounded bg-muted px-1.5 py-0.5 text-sm">apps/web/src/routes/</code>.
					</p>
				</div>
			) : (
				<div className="flex flex-col items-center gap-4">
					<a
						href="/login"
						className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
					>
						Get Started
					</a>
					<p className="text-sm text-muted-foreground">
						Sign in to access all features
					</p>
				</div>
			)}

			<div className="mt-16 grid gap-6 text-left sm:grid-cols-3">
				<div className="rounded-lg border border-border p-4">
					<h3 className="mb-2 font-semibold">Type-Safe API</h3>
					<p className="text-sm text-muted-foreground">
						Hono RPC gives you end-to-end type safety from backend to frontend.
					</p>
				</div>
				<div className="rounded-lg border border-border p-4">
					<h3 className="mb-2 font-semibold">Auth Built In</h3>
					<p className="text-sm text-muted-foreground">
						Email/password and OAuth ready with Better Auth. Just add your keys.
					</p>
				</div>
				<div className="rounded-lg border border-border p-4">
					<h3 className="mb-2 font-semibold">SQLite to Postgres</h3>
					<p className="text-sm text-muted-foreground">
						Develop with SQLite locally. Switch to Postgres with one env var.
					</p>
				</div>
			</div>
		</div>
	);
}
