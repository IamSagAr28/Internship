<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard | JPTax</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <script defer src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        navy: '#0A192F',
                        copper: '#B87333',
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-gray-50 min-h-screen font-sans flex">
    
    <!-- Sidebar -->
    <aside class="w-64 bg-navy text-white min-h-screen shadow-lg flex flex-col">
        <div class="py-6 px-6 border-b border-white/10">
            <h1 class="text-2xl font-bold tracking-tight">JP<span class="text-copper">Tax</span></h1>
            <p class="text-xs text-slate-400 mt-1 uppercase tracking-wider">Admin Panel</p>
        </div>
        <nav class="flex-1 px-4 py-6 space-y-2">
            <a href="{{ route('admin.dashboard') }}" class="flex items-center px-4 py-3 rounded-lg hover:bg-white/10 transition-colors {{ request()->routeIs('admin.dashboard') ? 'bg-copper text-white' : 'text-slate-300' }}">
                <span class="font-medium text-sm">Dashboard</span>
            </a>
            <a href="{{ route('admin.landing-pages.index') }}" class="flex items-center px-4 py-3 rounded-lg hover:bg-white/10 transition-colors {{ request()->routeIs('admin.landing-pages.*') ? 'bg-copper text-white' : 'text-slate-300' }}">
                <span class="font-medium text-sm">Landing Pages</span>
            </a>
            <!-- Keep back to site -->
            <a href="/" class="flex items-center px-4 py-3 mt-8 rounded-lg hover:bg-white/10 transition-colors text-slate-400">
                <span class="font-medium text-sm">← Back to Site</span>
            </a>
        </nav>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col">
        <!-- Header -->
        <header class="bg-white border-b border-slate-200 py-4 px-8 flex justify-between items-center shadow-sm">
            <h2 class="text-xl font-bold text-navy">@yield('header_title', 'Dashboard')</h2>
            <div class="flex items-center gap-4">
                <span class="text-sm font-medium text-slate-600">Admin User</span>
            </div>
        </header>

        <!-- Page Content -->
        <div class="p-8 flex-1 overflow-y-auto bg-slate-50">
            @if(session('success'))
                <div class="bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded mb-6 text-sm font-medium">
                    {{ session('success') }}
                </div>
            @endif
            
            @yield('content')
        </div>
    </main>

    @stack('scripts')
</body>
</html>
