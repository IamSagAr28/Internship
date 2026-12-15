<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login | JPTax Client Portal</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        navy: '#0A192F',
                        copper: '#B87333',
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        serif: ['Playfair Display', 'serif'],
                    },
                }
            }
        }
    </script>
</head>
<body class="bg-navy min-h-screen flex items-center justify-center p-6 font-sans">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-0 left-0 w-96 h-96 bg-copper/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-copper/5 rounded-full blur-3xl translate-x-1/4 translate-y-1/4"></div>
    </div>

    <div class="w-full max-w-md relative z-10">
        <!-- Logo -->
        <div class="text-center mb-8">
            <h1 class="text-white font-serif text-3xl font-bold tracking-tight">JP<span class="text-copper">Tax</span></h1>
            <p class="text-slate-400 text-sm mt-2">Secure Client Portal</p>
        </div>

        <div class="bg-white/10 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
            <h2 class="text-white text-xl font-semibold mb-6">Welcome Back</h2>

            @if ($errors->any())
                <div class="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg mb-6">
                    {{ $errors->first() }}
                </div>
            @endif

            <form action="{{ route('login') }}" method="POST" class="space-y-5">
                @csrf
                <div>
                    <label class="block text-slate-300 text-sm font-medium mb-1.5">Email Address</label>
                    <input type="email" name="email" required placeholder="name@company.com" 
                        class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-copper/50 transition-all">
                </div>
                <div>
                    <div class="flex justify-between items-center mb-1.5">
                        <label class="block text-slate-300 text-sm font-medium">Password</label>
                        <a href="#" class="text-copper text-xs hover:underline">Forgot password?</a>
                    </div>
                    <input type="password" name="password" required placeholder="••••••••" 
                        class="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-copper/50 transition-all">
                </div>

                <div class="flex items-center">
                    <input type="checkbox" name="remember" id="remember" class="w-4 h-4 rounded border-white/10 bg-white/5 text-copper focus:ring-copper/50">
                    <label for="remember" class="ml-2 text-slate-400 text-sm">Remember me for 30 days</label>
                </div>

                <button type="submit" class="w-full bg-copper hover:bg-copper/90 text-white font-bold py-3.5 rounded-lg transition-all shadow-lg shadow-copper/20 mt-2">
                    Sign In to Portal
                </button>
            </form>

            <div class="mt-8 pt-8 border-t border-white/10 text-center">
                <p class="text-slate-500 text-xs">
                    Need an account? <span class="text-slate-300">Portals are created automatically upon onboarding.</span>
                </p>
                <a href="/" class="inline-block mt-4 text-slate-400 hover:text-white transition-colors text-sm">
                    ← Back to Website
                </a>
            </div>
        </div>
        
        <p class="text-center text-slate-600 text-[10px] mt-8 uppercase tracking-widest">
            &copy; 2024 JP Tax & Accounting LLC. All Rights Reserved.
        </p>
    </div>
</body>
</html>
