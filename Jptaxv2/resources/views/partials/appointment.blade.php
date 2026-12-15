<!-- Appointment Scheduling -->
<section id="book" class="py-20 md:py-28 bg-white border-y border-slate-100">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
        <div class="flex flex-col lg:flex-row bg-slate-50 rounded-3xl overflow-hidden shadow-sm border border-slate-200"
             x-data="{
                 selectedDate: null,
                 selectedTime: '09:00 AM',
                 currentMonth: new Date().getMonth(),
                 currentYear: new Date().getFullYear(),
                 timeSlots: ['09:00 AM','10:00 AM','11:00 AM','01:00 PM','02:00 PM','03:00 PM','04:00 PM'],
                 get daysInMonth() {
                     return new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
                 },
                 get firstDay() {
                     return new Date(this.currentYear, this.currentMonth, 1).getDay();
                 },
                 get monthName() {
                     return new Date(this.currentYear, this.currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' });
                 },
                 prevMonth() { if (this.currentMonth === 0) { this.currentMonth = 11; this.currentYear--; } else { this.currentMonth--; } },
                 nextMonth() { if (this.currentMonth === 11) { this.currentMonth = 0; this.currentYear++; } else { this.currentMonth++; } },
                 selectDay(day) { this.selectedDate = new Date(this.currentYear, this.currentMonth, day); },
                 isSelected(day) { return this.selectedDate && this.selectedDate.getDate() === day && this.selectedDate.getMonth() === this.currentMonth && this.selectedDate.getFullYear() === this.currentYear; },
                 get formattedDate() { return this.selectedDate ? this.selectedDate.toLocaleDateString('en-US', {year:'numeric', month:'long', day:'numeric'}) : 'No date selected'; }
             }"
        >
            <!-- Info side -->
            <div class="bg-navy p-10 lg:p-14 text-white flex-1 flex flex-col justify-between relative overflow-hidden">
                <div class="absolute top-0 right-0 w-64 h-64 bg-copper/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div class="relative z-10">
                    <h2 class="font-serif text-3xl md:text-4xl font-bold mb-4 leading-tight">Book a Free Tax Consultation</h2>
                    <p class="text-white/80 mb-8 max-w-md">Whether you need individual tax filing, complex corporate returns, or comprehensive payroll solutions, let's discuss how JP Tax can help.</p>
                    <ul class="space-y-6">
                        <li class="flex items-start gap-4">
                            <div class="bg-copper/20 p-3 rounded-xl mt-1">
                                <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.069A1 1 0 0121 8.868V15.13a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-lg">Remote Video Call</h4>
                                <p class="text-white/70 text-sm">Via Zoom or Google Meet with our tax professionals.</p>
                            </div>
                        </li>
                        <li class="flex items-start gap-4">
                            <div class="bg-copper/20 p-3 rounded-xl mt-1">
                                <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-lg">15-30 Minutes</h4>
                                <p class="text-white/70 text-sm">Quick, to the point, and strictly focused on your needs.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Booking side -->
            <div class="p-10 lg:p-14 flex-1 bg-white">
                @if(config('features.allow_guest_submissions'))
                    @if(session('success'))
                        <div class="h-full flex flex-col items-center justify-center text-center py-12">
                            <div class="w-20 h-20 rounded-full bg-copper/10 flex items-center justify-center mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                            </div>
                            <h3 class="font-serif text-3xl font-bold text-navy mb-3">Booking Received!</h3>
                            <p class="text-slate-500 text-lg mb-8">{{ session('success') }}</p>
                            <button onclick="window.location.reload()" class="bg-navy text-white px-8 py-3 rounded-md font-semibold hover:bg-navy/90 transition shadow-md">Book Another</button>
                        </div>
                    @else
                        <h3 class="font-bold text-xl mb-6 flex items-center gap-2 text-slate-800">
                            <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                            Select a Date &amp; Time
                        </h3>

                        <form action="{{ route('appointments.store') }}" method="POST" class="space-y-8">
                            @csrf
                            <input type="hidden" name="appointment_date" :value="selectedDate ? selectedDate.toISOString().split('T')[0] : ''">
                            <input type="hidden" name="appointment_time" :value="selectedTime">

                            <div class="flex flex-col md:flex-row gap-8">
                                <!-- Calendar -->
                                <div class="border border-slate-200 rounded-xl p-4 bg-slate-50 w-fit h-fit">
                                    <div class="flex items-center justify-between mb-4">
                                        <button type="button" @click="prevMonth()" class="text-slate-500 hover:text-copper p-1 rounded"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg></button>
                                        <span class="font-semibold text-sm text-slate-700" x-text="monthName"></span>
                                        <button type="button" @click="nextMonth()" class="text-slate-500 hover:text-copper p-1 rounded"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg></button>
                                    </div>
                                    <div class="grid grid-cols-7 gap-1 text-xs text-center text-slate-400 mb-2">
                                        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                                    </div>
                                    <div class="grid grid-cols-7 gap-1">
                                        <template x-for="i in firstDay"><span></span></template>
                                        <template x-for="day in daysInMonth">
                                            <button
                                                type="button"
                                                @click="selectDay(day)"
                                                :class="isSelected(day) ? 'bg-copper text-white font-bold' : 'hover:bg-copper/10 text-slate-700'"
                                                class="w-8 h-8 rounded-full text-sm transition-colors flex items-center justify-center"
                                                x-text="day"
                                            ></button>
                                        </template>
                                    </div>
                                </div>

                                <!-- Time slots -->
                                <div class="flex-1">
                                    <h4 class="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">Available Times</h4>
                                    <div class="grid grid-cols-2 gap-3">
                                        <template x-for="time in timeSlots">
                                            <button
                                                type="button"
                                                @click="selectedTime = time"
                                                :class="selectedTime === time ? 'bg-copper/10 border-copper text-copper' : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'"
                                                class="py-2 px-4 rounded-md text-sm font-medium transition-colors border"
                                                x-text="time"
                                            ></button>
                                        </template>
                                    </div>
                                </div>
                            </div>

                            <!-- Client Info Form (Only shown if date selected) -->
                            <div x-show="selectedDate" x-transition class="pt-8 border-t border-slate-100 space-y-4">
                                <h4 class="font-bold text-slate-800">Your Contact Information</h4>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-xs font-medium text-slate-500 uppercase mb-1">Full Name</label>
                                        <input required type="text" name="name" placeholder="John Doe" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper/50 text-sm" />
                                    </div>
                                    <div>
                                        <label class="block text-xs font-medium text-slate-500 uppercase mb-1">Email Address</label>
                                        <input required type="email" name="email" placeholder="john@example.com" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper/50 text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-xs font-medium text-slate-500 uppercase mb-1">Phone Number (Optional)</label>
                                    <input type="tel" name="phone" placeholder="(555) 123-4567" class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-copper/50 text-sm" />
                                </div>

                                <div class="pt-4">
                                    <p class="text-sm text-slate-600 mb-4">Selected: <span class="font-bold text-slate-800" x-text="formattedDate"></span> at <span class="font-bold text-slate-800" x-text="selectedTime"></span></p>
                                    <button type="submit" class="w-full bg-copper text-white font-semibold py-4 rounded-xl hover:bg-copper/90 transition shadow-lg shadow-copper/20 text-lg">
                                        Confirm Appointment
                                    </button>
                                </div>
                            </div>

                            <div x-show="!selectedDate" class="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm italic">
                                Please select a date on the calendar to proceed
                            </div>
                        </form>
                    @endif
                @else
                    <div class="h-full flex flex-col items-center justify-center text-center py-12">
                        <div class="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" class="text-slate-400 h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        </div>
                        <h3 class="font-serif text-3xl font-bold text-navy mb-3">Service Update</h3>
                        <p class="text-slate-500 text-lg mb-8 max-w-md mx-auto">Secure client portal and document submission features will be available soon. Please check back later for full access to our online scheduling system.</p>
                        <div class="flex flex-col sm:flex-row gap-4">
                            <a href="mailto:info@jptaxaccountings.com" class="bg-navy text-white px-8 py-3 rounded-md font-semibold hover:bg-navy/90 transition shadow-md flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                Email Us
                            </a>
                            <a href="tel:3175550100" class="bg-white border border-slate-200 text-navy px-8 py-3 rounded-md font-semibold hover:bg-slate-50 transition shadow-sm flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                                Call Office
                            </a>
                        </div>
                    </div>
                @endif
            </div>
        </div>
    </div>
</section>
