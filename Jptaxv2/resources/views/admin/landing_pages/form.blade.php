@extends('admin.layouts.app')

@section('header_title', $page->exists ? 'Edit Landing Page' : 'Create Landing Page')

@section('content')
<form action="{{ $page->exists ? route('admin.landing-pages.update', $page->id) : route('admin.landing-pages.store') }}" method="POST" enctype="multipart/form-data" class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
    @csrf
    @if($page->exists)
        @method('PUT')
    @endif

    <div x-data="{ tab: 'base' }">
        <!-- Tabs Header -->
        <div class="flex border-b border-gray-200 bg-gray-50 overflow-x-auto">
            <button type="button" @click="tab = 'base'" :class="tab === 'base' ? 'bg-white border-t-2 border-t-copper text-navy font-bold border-r border-gray-200' : 'text-gray-500 hover:bg-gray-100 border-r border-gray-200'" class="px-6 py-4 text-sm uppercase tracking-wide whitespace-nowrap transition-colors">Basic Info & SEO</button>
            <button type="button" @click="tab = 'hero'" :class="tab === 'hero' ? 'bg-white border-t-2 border-t-copper text-navy font-bold border-r border-gray-200' : 'text-gray-500 hover:bg-gray-100 border-r border-gray-200'" class="px-6 py-4 text-sm uppercase tracking-wide whitespace-nowrap transition-colors">Hero Section</button>
            <button type="button" @click="tab = 'services'" :class="tab === 'services' ? 'bg-white border-t-2 border-t-copper text-navy font-bold border-r border-gray-200' : 'text-gray-500 hover:bg-gray-100 border-r border-gray-200'" class="px-6 py-4 text-sm uppercase tracking-wide whitespace-nowrap transition-colors">Services Detail</button>
            <button type="button" @click="tab = 'features'" :class="tab === 'features' ? 'bg-white border-t-2 border-t-copper text-navy font-bold border-r border-gray-200' : 'text-gray-500 hover:bg-gray-100 border-r border-gray-200'" class="px-6 py-4 text-sm uppercase tracking-wide whitespace-nowrap transition-colors">Features</button>
            <button type="button" @click="tab = 'faqs'" :class="tab === 'faqs' ? 'bg-white border-t-2 border-t-copper text-navy font-bold' : 'text-gray-500 hover:bg-gray-100'" class="px-6 py-4 text-sm uppercase tracking-wide whitespace-nowrap transition-colors">FAQs</button>
        </div>

        @if($errors->any())
            <div class="bg-red-50 border border-red-200 text-red-700 px-6 py-4">
                <ul class="list-disc pl-5">
                    @foreach($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        <div class="p-8">
            <!-- TAB: Base Info -->
            <div x-show="tab === 'base'" class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6" x-data="{ 
                    title: '{{ addslashes(old('title', $page->title ?? '')) }}',
                    slug: '{{ addslashes(old('slug', $page->slug ?? '')) }}',
                    autoSlug: {{ $page->exists ? 'false' : 'true' }}
                }">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                        <input type="text" name="title" x-model="title" @input="if(autoSlug) { slug = title.toLowerCase().trim().replace(/[^a-z0-9\-_/]+/g, '-').replace(/^-+|-+$/g, ''); }" value="{{ old('title', $page->title) }}" placeholder="e.g. Individual Tax Preparation" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper focus:ring focus:ring-copper/20" required>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">URL Slug *</label>
                        <input type="text" name="slug" x-model="slug" @input="autoSlug = false" value="{{ old('slug', $page->slug) }}" placeholder="e.g. individual-tax-greenwood" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper focus:ring focus:ring-copper/20" required>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select name="status" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper focus:ring focus:ring-copper/20">
                        <option value="draft" {{ old('status', $page->status) === 'draft' ? 'selected' : '' }}>Draft</option>
                        <option value="published" {{ old('status', $page->status) === 'published' ? 'selected' : '' }}>Published</option>
                    </select>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Page Type *</label>
                        <select name="page_type" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper focus:ring focus:ring-copper/20" required>
                            <option value="general" {{ old('page_type', $page->page_type ?? 'general') === 'general' ? 'selected' : '' }}>General Landing Page</option>
                            <option value="service" {{ old('page_type', $page->page_type) === 'service' ? 'selected' : '' }}>Service Page</option>
                            <option value="location" {{ old('page_type', $page->page_type) === 'location' ? 'selected' : '' }}>Location Page</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Parent Menu</label>
                        <select name="parent_menu" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper focus:ring focus:ring-copper/20">
                            <option value="">None</option>
                            <option value="individual-tax" {{ old('parent_menu', $page->parent_menu) === 'individual-tax' ? 'selected' : '' }}>Individual Tax</option>
                            <option value="online-payroll" {{ old('parent_menu', $page->parent_menu) === 'online-payroll' ? 'selected' : '' }}>Online Payroll</option>
                            <option value="locations" {{ old('parent_menu', $page->parent_menu) === 'locations' ? 'selected' : '' }}>Locations</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
                    <input type="number" name="sort_order" value="{{ old('sort_order', $page->sort_order ?? 0) }}" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper focus:ring focus:ring-copper/20">
                    <p class="text-xs text-gray-500 mt-1">Lower numbers appear first in menus</p>
                </div>

                <hr class="my-6">
                <h4 class="font-bold text-navy mb-4">SEO Settings</h4>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
                    <input type="text" name="meta_title" value="{{ old('meta_title', $page->meta_title) }}" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper focus:ring focus:ring-copper/20">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                    <textarea name="meta_description" rows="3" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper focus:ring focus:ring-copper/20">{{ old('meta_description', $page->meta_description) }}</textarea>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Schema Script (JSON-LD)</label>
                    <textarea name="schema_script" rows="4" class="w-full rounded-md border-gray-300 border p-2 shadow-sm font-mono text-sm focus:border-copper focus:ring focus:ring-copper/20" placeholder="<script type='application/ld+json'>...</script>">{{ old('schema_script', $page->schema_script) }}</textarea>
                </div>
            </div>

            <!-- TAB: Hero Section -->
            <div x-show="tab === 'hero'" class="space-y-6" x-cloak>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Eyebrow (Small text above heading)</label>
                    <input type="text" name="hero_data[eyebrow]" value="{{ old('hero_data.eyebrow', $page->hero_data['eyebrow'] ?? '') }}" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Main Heading</label>
                    <textarea name="hero_data[heading]" rows="2" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper">{{ old('hero_data.heading', $page->hero_data['heading'] ?? '') }}</textarea>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Subtext</label>
                    <textarea name="hero_data[subtext]" rows="3" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper">{{ old('hero_data.subtext', $page->hero_data['subtext'] ?? '') }}</textarea>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Primary CTA Button Text</label>
                        <input type="text" name="hero_data[cta1_text]" value="{{ old('hero_data.cta1_text', $page->hero_data['cta1_text'] ?? 'Get Started Today') }}" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Primary CTA Button Link</label>
                        <input type="text" name="hero_data[cta1_link]" value="{{ old('hero_data.cta1_link', $page->hero_data['cta1_link'] ?? '#contact') }}" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Secondary CTA Button Text</label>
                        <input type="text" name="hero_data[cta2_text]" value="{{ old('hero_data.cta2_text', $page->hero_data['cta2_text'] ?? 'Request a Free Consultation') }}" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Secondary CTA Button Link</label>
                        <input type="text" name="hero_data[cta2_link]" value="{{ old('hero_data.cta2_link', $page->hero_data['cta2_link'] ?? '#book') }}" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-copper">
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Hero Background Image</label>
                    <input type="file" name="hero_image" class="w-full">
                    @if(isset($page->hero_data['image']) && $page->hero_data['image'])
                        <div class="mt-2">
                            <p class="text-xs text-gray-500 mb-1">Current Image:</p>
                            <img src="{{ Storage::url($page->hero_data['image']) }}" class="h-20 object-cover rounded border border-gray-200">
                        </div>
                    @endif
                </div>
            </div>

            <!-- TAB: Services -->
            <div x-show="tab === 'services'" x-cloak x-data="{ services: {{ json_encode(old('services_data', $page->services_data ?? [])) }} }">
                <div class="flex justify-between items-center mb-4">
                    <h4 class="font-bold text-navy">Services Details</h4>
                    <button type="button" @click="services.push({eyebrow: '', title: '', description: ''})" class="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded text-gray-700 font-medium">+ Add Service Section</button>
                </div>
                
                <template x-for="(service, index) in services" :key="index">
                    <div class="p-6 border border-gray-200 rounded-lg mb-4 bg-gray-50 relative">
                        <button type="button" @click="services.splice(index, 1)" class="absolute top-4 right-4 text-red-500 hover:text-red-700 font-bold">✕</button>
                        
                        <div class="space-y-4">
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Eyebrow</label>
                                <input type="text" x-model="service.eyebrow" :name="`services_data[${index}][eyebrow]`" class="w-full rounded border-gray-300 border p-2 text-sm shadow-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Title</label>
                                <input type="text" x-model="service.title" :name="`services_data[${index}][title]`" class="w-full rounded border-gray-300 border p-2 text-sm shadow-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Description</label>
                                <textarea x-model="service.description" :name="`services_data[${index}][description]`" rows="3" class="w-full rounded border-gray-300 border p-2 text-sm shadow-sm"></textarea>
                            </div>
                        </div>
                    </div>
                </template>
                <div x-show="services.length === 0" class="text-center py-8 text-gray-400 italic border-2 border-dashed border-gray-200 rounded-lg">
                    No service sections added yet.
                </div>
            </div>

            <!-- TAB: Features -->
            <div x-show="tab === 'features'" x-cloak x-data="{ features: {{ json_encode(old('features_data', $page->features_data ?? [])) }} }">
                <div class="flex justify-between items-center mb-4">
                    <h4 class="font-bold text-navy">Features Grid</h4>
                    <button type="button" @click="features.push({title: '', description: ''})" class="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded text-gray-700 font-medium">+ Add Feature</button>
                </div>
                
                <template x-for="(feature, index) in features" :key="index">
                    <div class="p-6 border border-gray-200 rounded-lg mb-4 bg-gray-50 relative">
                        <button type="button" @click="features.splice(index, 1)" class="absolute top-4 right-4 text-red-500 hover:text-red-700 font-bold">✕</button>
                        
                        <div class="space-y-4">
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Feature Title</label>
                                <input type="text" x-model="feature.title" :name="`features_data[${index}][title]`" class="w-full rounded border-gray-300 border p-2 text-sm shadow-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Feature Description</label>
                                <textarea x-model="feature.description" :name="`features_data[${index}][description]`" rows="2" class="w-full rounded border-gray-300 border p-2 text-sm shadow-sm"></textarea>
                            </div>
                        </div>
                    </div>
                </template>
                <div x-show="features.length === 0" class="text-center py-8 text-gray-400 italic border-2 border-dashed border-gray-200 rounded-lg">
                    No features added yet.
                </div>
            </div>

            <!-- TAB: FAQs -->
            <div x-show="tab === 'faqs'" x-cloak x-data="{ faqs: {{ json_encode(old('faqs_data', $page->faqs_data ?? [])) }} }">
                <div class="flex justify-between items-center mb-4">
                    <h4 class="font-bold text-navy">Frequently Asked Questions</h4>
                    <button type="button" @click="faqs.push({question: '', answer: ''})" class="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded text-gray-700 font-medium">+ Add FAQ</button>
                </div>
                
                <template x-for="(faq, index) in faqs" :key="index">
                    <div class="p-6 border border-gray-200 rounded-lg mb-4 bg-gray-50 relative">
                        <button type="button" @click="faqs.splice(index, 1)" class="absolute top-4 right-4 text-red-500 hover:text-red-700 font-bold">✕</button>
                        
                        <div class="space-y-4">
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Question</label>
                                <input type="text" x-model="faq.question" :name="`faqs_data[${index}][question]`" class="w-full rounded border-gray-300 border p-2 text-sm shadow-sm">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-600 mb-1">Answer</label>
                                <textarea x-model="faq.answer" :name="`faqs_data[${index}][answer]`" rows="3" class="w-full rounded border-gray-300 border p-2 text-sm shadow-sm"></textarea>
                            </div>
                        </div>
                    </div>
                </template>
                <div x-show="faqs.length === 0" class="text-center py-8 text-gray-400 italic border-2 border-dashed border-gray-200 rounded-lg">
                    No FAQs added yet.
                </div>
            </div>
        </div>

        <div class="bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-4">
            <a href="{{ route('admin.landing-pages.index') }}" class="px-6 py-2 border border-gray-300 rounded text-gray-700 font-medium hover:bg-gray-100 transition-colors">Cancel</a>
            <button type="submit" class="px-6 py-2 bg-copper text-white rounded font-medium hover:bg-copper/90 transition-colors">
                {{ $page->exists ? 'Update Landing Page' : 'Create Landing Page' }}
            </button>
        </div>
    </div>
</form>

<style>
    [x-cloak] { display: none !important; }
</style>
@endsection
