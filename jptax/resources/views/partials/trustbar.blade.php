<!-- TrustBar Scrolling -->
<section class="bg-navy py-4 overflow-hidden">
    <div class="flex animate-scroll-left whitespace-nowrap">
        @php
            $states = ['NY','CA','TX','IL','FL','NC','OH','PA','GA','MI','WA','OR','AZ','CO','MA','NJ','VA','MN','WI','MO'];
        @endphp
        @foreach(array_merge($states,$states) as $state)
        <div class="flex items-center gap-2 mx-6 md:mx-10 shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="text-copper h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span class="text-white/90 text-sm font-medium tracking-wider">{{ $state }}</span>
        </div>
        @endforeach
        <div class="flex items-center gap-3 mx-6 md:mx-10 shrink-0">
            <span class="text-copper font-serif text-sm font-semibold tracking-widest">ALL 50 STATES COVERED</span>
        </div>
    </div>
</section>
