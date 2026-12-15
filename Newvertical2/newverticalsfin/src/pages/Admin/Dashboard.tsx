export default function Dashboard() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
                    <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <h3 className="tracking-tight text-sm font-medium">Welcome</h3>
                    </div>
                    <div className="text-2xl font-bold">Admin</div>
                    <p className="text-xs text-muted-foreground mt-2">
                        Use the sidebar to manage contacts and blogs.
                    </p>
                </div>
            </div>
        </div>
    );
}
