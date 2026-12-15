<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard | JPTax Client Portal</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
    <script defer src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js"></script>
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
<body class="bg-slate-50 min-h-screen font-sans" x-data="{ showUpload: false }">
    <!-- Navbar -->
    <nav class="bg-navy text-white py-4 px-6 md:px-12 sticky top-0 z-50 shadow-md">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
            <div class="flex items-center gap-8">
                <h1 class="font-serif text-2xl font-bold tracking-tight">JP<span class="text-copper">Tax</span></h1>
                <div class="hidden md:flex items-center gap-6 text-sm text-slate-300">
                    <a href="#" class="hover:text-white transition-colors border-b-2 border-copper pb-1">Dashboard</a>
                    <a href="#" class="hover:text-white transition-colors">Tax Documents</a>
                    <a href="#" class="hover:text-white transition-colors">Resources</a>
                </div>
            </div>
            
            <div class="flex items-center gap-4">
                <div class="hidden sm:block text-right">
                    <p class="text-sm font-semibold">{{ $user->name }}</p>
                    <p class="text-xs text-slate-400">{{ $user->email }}</p>
                </div>
                <div class="w-10 h-10 rounded-full bg-copper/20 border border-copper/30 flex items-center justify-center text-copper font-bold">
                    {{ substr($user->name, 0, 1) }}
                </div>
                <form action="{{ route('logout') }}" method="POST">
                    @csrf
                    <button type="submit" class="p-2 text-slate-300 hover:text-white transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                    </button>
                </form>
            </div>
        </div>
    </nav>

    <main class="max-w-7xl mx-auto py-10 px-6 md:px-12">
        @if(session('success'))
            <div class="mb-6 p-4 bg-green-100 border border-green-200 text-green-700 rounded-xl flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                {{ session('success') }}
            </div>
        @endif

        @if(session('error'))
            <div class="mb-6 p-4 bg-red-100 border border-red-200 text-red-700 rounded-xl flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                {{ session('error') }}
            </div>
        @endif

        <div class="mb-10">
            <h2 class="text-navy text-3xl font-serif font-bold mb-2">Welcome back, {{ explode(' ', $user->name)[0] }}</h2>
            <p class="text-slate-500">Manage your tax documents and engagement letters in your secure vault.</p>
        </div>

        <div class="grid lg:grid-cols-3 gap-8">
            <!-- Left Column: Primary Stats & Onboarding -->
            <div class="lg:col-span-1 space-y-8">
                <!-- Engagement Letter Status -->
                <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                    <h3 class="text-sm font-bold text-navy uppercase tracking-widest mb-4">Onboarding Status</h3>
                    <div class="flex items-center gap-4 mb-6">
                        @if($engagementLetter)
                            <div class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                            </div>
                            <div>
                                <p class="text-sm font-bold text-navy">Engagement Letter Signed</p>
                                <p class="text-xs text-slate-400">Signed on {{ $engagementLetter->created_at->format('M d, Y') }}</p>
                            </div>
                        @else
                            <div class="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                            </div>
                            <div>
                                <p class="text-sm font-bold text-navy">Action Required</p>
                                <p class="text-xs text-slate-400">Signature pending for 2024</p>
                            </div>
                        @endif
                    </div>
                    @if(!$engagementLetter)
                        {{-- <a href="{{ route('engagement-letter') }}" class="block text-center bg-copper text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-copper/90 transition-all shadow-md shadow-copper/20">Sign Letter Now</a> --}}
                    @else
                        <button class="w-full border border-slate-200 text-navy py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                            View Signed PDF
                        </button>
                    @endif
                </div>

                <!-- Support Box -->
                <div class="bg-navy p-6 rounded-2xl text-white relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-copper/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>
                    <h3 class="text-lg font-bold mb-2 relative z-10">Need Assistance?</h3>
                    <p class="text-white/70 text-sm mb-6 relative z-10">Your dedicated CPA is ready to help with any tax or payroll questions.</p>
                    <button class="bg-white/10 hover:bg-white/20 text-white text-sm font-bold py-2.5 px-6 rounded-lg transition-all border border-white/10">Contact Support</button>
                </div>
            </div>

            <!-- Right Column: Document Vault -->
            <div class="lg:col-span-2 space-y-8">
                <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
                        <h3 class="text-navy font-bold flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                            Document Vault
                        </h3>
                        <button @click="showUpload = true" class="bg-navy text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-navy/90 transition-all flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                            Upload File
                        </button>
                    </div>

                    @if($documents->isEmpty())
                        <div class="py-20 text-center">
                            <div class="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                            </div>
                            <p class="text-slate-400 font-medium italic">No documents found in your vault.</p>
                            <p class="text-slate-400 text-xs mt-1 px-4">Upload your tax forms, W-2s, or identification to get started.</p>
                        </div>
                    @else
                        <div class="overflow-x-auto">
                            <table class="w-full text-left">
                                <thead class="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-widest">
                                    <tr>
                                        <th class="px-6 py-4">Document Name</th>
                                        <th class="px-6 py-4">Type</th>
                                        <th class="px-6 py-4">Date</th>
                                        <th class="px-6 py-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100">
                                    @foreach($documents as $doc)
                                        <tr class="hover:bg-slate-50 transition-colors">
                                            <td class="px-6 py-4 flex items-center gap-3">
                                                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-navy/20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                                                <div>
                                                    <p class="text-sm font-bold text-navy">{{ $doc->name }}</p>
                                                    <p class="text-[10px] text-slate-400">{{ $doc->size }}</p>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4">
                                                <span class="bg-navy/5 text-navy px-2 py-1 rounded text-[10px] font-bold uppercase">{{ $doc->type }}</span>
                                            </td>
                                            <td class="px-6 py-4 text-sm text-slate-500">
                                                {{ $doc->created_at->format('M d, Y') }}
                                            </td>
                                            <td class="px-6 py-4 text-right">
                                                <button class="text-copper hover:text-copper/80 font-bold text-sm">Download</button>
                                            </td>
                                        </tr>
                                    @endforeach
                                </tbody>
                            </table>
                        </div>
                    @endif
                </div>

                <!-- Recent Activity -->
                <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                    <h3 class="text-navy font-bold mb-4">Recent Activity</h3>
                    <div class="space-y-4">
                        <div class="flex items-start gap-4 pb-4 border-b border-slate-50">
                            <div class="bg-copper/10 text-copper p-2 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            </div>
                            <div>
                                <p class="text-sm text-navy font-medium">Account created successfully</p>
                                <p class="text-xs text-slate-400">Welcome to JP Tax Client Portal!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <footer class="mt-20 border-t border-slate-200 py-10 px-6 text-center">
        <p class="text-slate-400 text-xs">If you notice any discrepancies, please call us at (317) 779-7406.</p>
        <p class="text-slate-400 text-[10px] uppercase tracking-widest mt-4">&copy; 2024 JP Tax & Accounting LLC. Secure SSL Environment.</p>
        <p class="text-slate-400 text-[10px] uppercase tracking-widest mt-2">Designed and Developed by LI-MAT SOFT SOLUTIONS PVT LTD</p>
    </footer>

    <!-- Upload Modal -->
    <div x-show="showUpload" class="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true" x-cloak>
        <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div x-show="showUpload" @click="showUpload = false" x-transition:enter="ease-out duration-300" x-transition:enter-start="opacity-0" x-transition:enter-end="opacity-100" x-transition:leave="ease-in duration-200" x-transition:leave-start="opacity-100" x-transition:leave-end="opacity-0" class="fixed inset-0 bg-navy/80 backdrop-blur-sm transition-opacity" aria-hidden="true"></div>

            <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div x-show="showUpload" x-transition:enter="ease-out duration-300" x-transition:enter-start="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" x-transition:enter-end="opacity-100 translate-y-0 sm:scale-100" x-transition:leave="ease-in duration-200" x-transition:leave-start="opacity-100 translate-y-0 sm:scale-100" x-transition:leave-end="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95" class="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <form action="{{ route('documents.upload') }}" method="POST" enctype="multipart/form-data">
                    @csrf
                    <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                        <div class="sm:flex sm:items-start">
                            <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-copper/10 sm:mx-0 sm:h-10 sm:w-10 text-copper">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                            </div>
                            <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                <h3 class="text-lg leading-6 font-bold text-navy" id="modal-title">Upload New Document</h3>
                                <div class="mt-4 space-y-4">
                                    <div>
                                        <label class="block text-sm font-medium text-slate-700 mb-1">Document Type</label>
                                        <select name="type" required class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-copper/50">
                                            <option value="tax_form">Tax Form (W-2/1099)</option>
                                            <option value="id_residency">Identification / Residency</option>
                                            <option value="expense_record">Expense Record</option>
                                            <option value="other">Other Supporting Document</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label class="block text-sm font-medium text-slate-700 mb-1">Select File</label>
                                        <input type="file" name="document" required class="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-copper/10 file:text-copper hover:file:bg-copper/20" />
                                        <p class="mt-1 text-[10px] text-slate-400 italic">Max size: 10MB. Accepted formats: PDF, JPG, PNG.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="bg-slate-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse gap-2">
                        <button type="submit" class="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-copper text-base font-bold text-white hover:bg-copper/90 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm transition-all">Upload Document</button>
                        <button type="button" @click="showUpload = false" class="mt-3 w-full inline-flex justify-center rounded-lg border border-slate-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-slate-700 hover:bg-slate-50 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-all">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</body>
</html>
