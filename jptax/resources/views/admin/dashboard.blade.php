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
<body class="bg-gray-50 min-h-screen font-sans" x-data="{ tab: 'leads' }">
    <!-- Sidebar / Header -->
    <div class="bg-navy text-white py-6 px-8 shadow-lg">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
            <div>
                <h1 class="text-2xl font-bold tracking-tight">JP<span class="text-copper">Tax</span> <span class="text-sm font-normal text-slate-400 ml-2">Administration</span></h1>
            </div>
            <a href="/" class="text-sm text-slate-300 hover:text-white transition-colors">← Back to Site</a>
        </div>
    </div>

    <main class="max-w-7xl mx-auto py-10 px-8">
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Leads</p>
                <p class="text-3xl font-bold text-navy">{{ $leads->count() }}</p>
            </div>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Appointments</p>
                <p class="text-3xl font-bold text-navy">{{ $appointments->count() }}</p>
            </div>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Signed Letters</p>
                <p class="text-3xl font-bold text-navy">{{ $letters->count() }}</p>
            </div>
        </div>

        <!-- Navigation Tabs -->
        <div class="flex gap-4 mb-6 border-b border-gray-200">
            <button @click="tab = 'leads'" :class="tab === 'leads' ? 'border-navy text-navy font-bold' : 'border-transparent text-gray-400'" class="pb-3 px-2 border-b-2 transition-all text-sm uppercase tracking-wide">Leads</button>
            <button @click="tab = 'appointments'" :class="tab === 'appointments' ? 'border-navy text-navy font-bold' : 'border-transparent text-gray-400'" class="pb-3 px-2 border-b-2 transition-all text-sm uppercase tracking-wide">Appointments</button>
            <button @click="tab = 'letters'" :class="tab === 'letters' ? 'border-navy text-navy font-bold' : 'border-transparent text-gray-400'" class="pb-3 px-2 border-b-2 transition-all text-sm uppercase tracking-wide">Engagement Letters</button>
        </div>

        <!-- Content Area -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <!-- Leads Table -->
            <template x-if="tab === 'leads'">
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                        <thead class="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <tr>
                                <th class="px-6 py-4">Name</th>
                                <th class="px-6 py-4">Email</th>
                                <th class="px-6 py-4">Service</th>
                                <th class="px-6 py-4">Date</th>
                                <th class="px-6 py-4">Message</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            @forelse($leads as $lead)
                                <tr class="hover:bg-gray-50 transition-colors">
                                    <td class="px-6 py-4 text-sm font-semibold text-navy">{{ $lead->name }}</td>
                                    <td class="px-6 py-4 text-sm text-gray-600">{{ $lead->email }}</td>
                                    <td class="px-6 py-4 text-xs font-bold text-gray-500 uppercase">{{ $lead->service ?? 'N/A' }}</td>
                                    <td class="px-6 py-4 text-sm text-gray-400">{{ $lead->created_at->format('M d, Y') }}</td>
                                    <td class="px-6 py-4 text-xs text-gray-500 max-w-xs truncate">{{ $lead->message }}</td>
                                </tr>
                            @empty
                                <tr><td colspan="5" class="px-6 py-10 text-center text-gray-400 italic">No leads found.</td></tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>
            </template>

            <!-- Appointments Table -->
            <template x-if="tab === 'appointments'">
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                        <thead class="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <tr>
                                <th class="px-6 py-4">Client</th>
                                <th class="px-6 py-4">Email</th>
                                <th class="px-6 py-4">Scheduled For</th>
                                <th class="px-6 py-4">Duration</th>
                                <th class="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            @forelse($appointments as $app)
                                <tr class="hover:bg-gray-50 transition-colors">
                                    <td class="px-6 py-4 text-sm font-semibold text-navy">{{ $app->name }}</td>
                                    <td class="px-6 py-4 text-sm text-gray-600">{{ $app->email }}</td>
                                    <td class="px-6 py-4 text-sm text-navy">{{ $app->appointment_date }} at {{ $app->appointment_time }}</td>
                                    <td class="px-6 py-4 text-sm text-gray-400">30 min</td>
                                    <td class="px-6 py-4"><span class="bg-green-100 text-green-700 px-2 py-1 rounded text-[10px] font-bold uppercase">Confirmed</span></td>
                                </tr>
                            @empty
                                <tr><td colspan="5" class="px-6 py-10 text-center text-gray-400 italic">No appointments booked.</td></tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>
            </template>

            <!-- Letters Table -->
            <template x-if="tab === 'letters'">
                <div class="overflow-x-auto">
                    <table class="w-full text-left">
                        <thead class="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <tr>
                                <th class="px-6 py-4">Client</th>
                                <th class="px-6 py-4">Email</th>
                                <th class="px-6 py-4">Method</th>
                                <th class="px-6 py-4">Date Signed</th>
                                <th class="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            @forelse($letters as $letter)
                                <tr class="hover:bg-gray-50 transition-colors">
                                    <td class="px-6 py-4 text-sm font-semibold text-navy">{{ $letter->name }}</td>
                                    <td class="px-6 py-4 text-sm text-gray-600">{{ $letter->email }}</td>
                                    <td class="px-6 py-4 text-xs font-bold text-navy bg-navy/5 px-2 py-1 rounded w-fit uppercase">{{ $letter->signature_type }}</td>
                                    <td class="px-6 py-4 text-sm text-gray-400">{{ $letter->created_at->format('M d, Y') }}</td>
                                    <td class="px-6 py-4"><button class="text-copper text-xs font-bold hover:underline">View Signature</button></td>
                                </tr>
                            @empty
                                <tr><td colspan="5" class="px-6 py-10 text-center text-gray-400 italic">No signed letters yet.</td></tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>
            </template>
        </div>
    </main>
</body>
</html>
