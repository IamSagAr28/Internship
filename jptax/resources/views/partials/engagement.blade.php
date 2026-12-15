<!-- Engagement Letter with E-Signature -->
<section id="engagement-letter" class="py-20 md:py-28 bg-white overflow-hidden">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Onboarding</p>
        <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">Engagement Letter with E-Signature</h2>
        <p class="text-center text-slate-500 mb-12 max-w-2xl mx-auto">Please review our basic engagement terms below. Clients must complete and sign this engagement letter before our services begin.</p>

        @if(config('features.allow_guest_submissions'))
            <div x-data="{
                mode: 'draw',
                clientName: '',
                clientEmail: '',
                typedSig: '',
                uploadedSrc: null,
                pad: null,
                isSubmitting: false,
                success: false,
                initPad() {
                    const canvas = this.$refs.sigCanvas;
                    if (canvas && typeof SignaturePad !== 'undefined') {
                        if (this.pad) this.pad.off();
                        
                        // Delay slightly to ensure canvas is visible and has offset dimensions
                        setTimeout(() => {
                            const ratio = Math.max(window.devicePixelRatio || 1, 1);
                            canvas.width = canvas.offsetWidth * ratio;
                            canvas.height = canvas.offsetHeight * ratio;
                            canvas.getContext('2d').scale(ratio, ratio);
                            
                            this.pad = new SignaturePad(canvas, { 
                                penColor: 'black',
                                backgroundColor: 'rgba(0,0,0,0)'
                            });
                            this.pad.clear();
                        }, 50);
                    }
                },
                clearSig() {
                    if (this.mode === 'draw' && this.pad) this.pad.clear();
                    else if (this.mode === 'type') this.typedSig = '';
                    else this.uploadedSrc = null;
                },
                handleUpload(event) {
                    const file = event.target.files[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (e) => this.uploadedSrc = e.target.result;
                    reader.readAsDataURL(file);
                },
                getSigImage() {
                    if (this.mode === 'draw') {
                        if (!this.pad || this.pad.isEmpty()) return null;
                        return this.pad.toDataURL('image/png');
                    } else if (this.mode === 'type') {
                        if (!this.typedSig) return null;
                        const canvas = document.createElement('canvas');
                        canvas.width = 400; canvas.height = 100;
                        const ctx = canvas.getContext('2d');
                        ctx.font = 'italic 48px serif';
                        ctx.fillStyle = 'black';
                        ctx.fillText(this.typedSig, 10, 60);
                        return canvas.toDataURL('image/png');
                    } else {
                        return this.uploadedSrc;
                    }
                },
                async submitSignature() {
                    const sig = this.getSigImage();
                    if (!sig) { alert('Please provide a signature.'); return false; }
                    if (!this.clientName || !this.clientEmail) { alert('Please provide your name and email.'); return false; }
                    
                    this.isSubmitting = true;
                    try {
                        const response = await fetch('{{ route('engagement-letters.store') }}', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'X-CSRF-TOKEN': '{{ csrf_token() }}'
                            },
                            body: JSON.stringify({
                                name: this.clientName,
                                email: this.clientEmail,
                                signature_type: this.mode,
                                signature_data: sig
                            })
                        });
                        
                        if (response.ok) {
                            const data = await response.json();
                            this.success = true;
                            if (data.redirect) {
                                setTimeout(() => {
                                    window.location.href = data.redirect;
                                }, 1500);
                            }
                            return true;
                        } else {
                            const data = await response.json();
                            alert(data.message || 'Error saving signature.');
                            return false;
                        }
                    } catch (error) {
                        console.error('Submission error:', error);
                        alert('Submission failed. Please try again.');
                        return false;
                    } finally {
                        this.isSubmitting = false;
                    }
                },
                async onFullSubmit() {
                    const saved = await this.submitSignature();
                    if (saved) {
                        this.generatePDF();
                    }
                },
                generatePDF() {
                    const sig = this.getSigImage();
                    const { jsPDF } = window.jspdf;
                    const doc = new jsPDF();
                    doc.setFontSize(22);
                    doc.text('JP Tax & Accounting LLC', 20, 20);
                    doc.setFontSize(16);
                    doc.text('Engagement Letter', 20, 30);
                    doc.setFontSize(12);
                    const text = 'Dear ' + this.clientName + ',\n\nThis engagement letter outlines the terms of the financial services we will provide. By signing below, you agree to our terms and conditions for tax preparation and payroll services. We require all clients to complete and sign an engagement letter before services begin.\n\nThank you for choosing JP Tax & Accounting LLC.\n\nSincerely,\nJP Tax & Accounting LLC';
                    const lines = doc.splitTextToSize(text, 170);
                    doc.text(lines, 20, 45);
                    doc.text('Client Signature:', 20, 110);
                    doc.addImage(sig, 'PNG', 20, 115, 80, 30);
                    doc.text('Date: ' + new Date().toLocaleDateString(), 20, 155);
                    doc.save('Engagement_Letter_Signed.pdf');
                }
            }" x-init="initPad()">

                <div class="mx-auto bg-slate-50 border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm mb-10">
                    <!-- Letter text -->
                    <div class="prose prose-sm md:prose-base max-w-none text-slate-700 mb-8 max-h-64 overflow-y-auto pr-4">
                        <h3 class="font-serif font-bold text-lg mb-2">Service Agreement Overview</h3>
                        <p>This engagement letter outlines the terms of the financial services we will provide. By signing below, you agree to our terms and conditions for tax preparation and payroll services.</p>
                        <p>We require all clients to complete and sign an engagement letter before services begin. This ensures clarity in our scopes of work, confidentiality standards, and mutually agreed-upon timelines.</p>
                        <p>Please provide your signature below using the drawing pad, by typing your name, or by uploading an image of your signature.</p>
                    </div>

                    <!-- Client Info -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 border-t border-slate-200 pt-8" x-show="!success">
                        <div>
                            <label class="block text-sm font-semibold text-navy mb-2">Full Legal Name</label>
                            <input type="text" x-model="clientName" placeholder="John Doe" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-copper/50 focus:border-copper outline-none transition-all" />
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-navy mb-2">Email Address</label>
                            <input type="email" x-model="clientEmail" placeholder="john@example.com" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-copper/50 focus:border-copper outline-none transition-all" />
                        </div>
                    </div>

                    <!-- Success Message Overlay -->
                    <div x-show="success" class="text-center py-12 bg-white rounded-xl mb-8" x-transition>
                        <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" class="text-green-600 h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                        </div>
                        <h3 class="text-2xl font-serif font-bold text-navy mb-2">Signature Confirmed</h3>
                        <p class="text-slate-500 mb-6">Your signed engagement letter has been securely stored. You can download the PDF copy again below.</p>
                        <button @click="generatePDF()" class="text-copper font-semibold hover:underline">Download PDF Again</button>
                    </div>

                    <!-- Tabs -->
                    <div class="flex border-b border-slate-200 mb-6" x-show="!success">
                        <button @click="mode='draw'; $nextTick(() => initPad())" :class="mode==='draw' ? 'bg-copper/10 border-b-2 border-copper text-copper' : 'text-slate-500 hover:bg-slate-100'" class="flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                            Draw
                        </button>
                        <button @click="mode='type'" :class="mode==='type' ? 'bg-copper/10 border-b-2 border-copper text-copper' : 'text-slate-500 hover:bg-slate-100'" class="flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2"/></svg>
                            Type
                        </button>
                        <button @click="mode='upload'" :class="mode==='upload' ? 'bg-copper/10 border-b-2 border-copper text-copper' : 'text-slate-500 hover:bg-slate-100'" class="flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                            Upload
                        </button>
                    </div>

                    <!-- Signature Area -->
                    <div class="bg-white border rounded-lg p-4 min-h-[200px] flex flex-col justify-center items-center">
                        <div x-show="mode==='draw'" class="w-full h-[200px] border-2 border-dashed border-slate-200 rounded relative bg-slate-50/50" style="touch-action: none;">
                            <canvas x-ref="sigCanvas" class="w-full h-[200px]"></canvas>
                            <span class="absolute bottom-2 right-2 text-xs text-slate-400 select-none pointer-events-none">Sign Here</span>
                        </div>
                        <div x-show="mode==='type'" class="w-full max-w-sm flex flex-col gap-4">
                            <label class="text-sm font-medium text-slate-700">Type Your Full Name:</label>
                            <input type="text" x-model="typedSig" placeholder="Jane Doe" class="w-full p-3 border border-slate-300 rounded focus:border-copper focus:ring-1 focus:ring-copper outline-none font-serif text-xl italic" />
                        </div>
                        <div x-show="mode==='upload'" class="w-full flex flex-col items-center justify-center">
                            <template x-if="!uploadedSrc">
                                <div class="flex flex-col items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-slate-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                                    <label class="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-4 rounded font-medium transition-colors">
                                        Select Signature Image
                                        <input type="file" accept="image/*" class="hidden" @change="handleUpload($event)" />
                                    </label>
                                </div>
                            </template>
                            <template x-if="uploadedSrc">
                                <div class="relative">
                                    <img :src="uploadedSrc" alt="Uploaded signature" class="max-h-[150px] object-contain border rounded p-2" />
                                    <button @click="uploadedSrc=null" class="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 shadow">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                                    </button>
                                </div>
                            </template>
                        </div>
                    </div>

                    <div class="flex justify-between mt-4">
                        <button @click="clearSig()" class="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            Clear Signature
                        </button>
                    </div>
                </div>

                <div class="flex justify-center" x-show="!success">
                    <button @click="onFullSubmit()" :disabled="isSubmitting" :class="isSubmitting ? 'opacity-70 cursor-not-allowed' : ''" class="bg-copper hover:bg-copper/90 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-copper/20 flex items-center gap-2">
                        <span x-show="!isSubmitting" class="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                            Sign &amp; Generate Signed PDF
                        </span>
                        <span x-show="isSubmitting" class="flex items-center gap-2">
                            <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            Saving Signature...
                        </span>
                    </button>
                </div>
        @else
            <div class="mx-auto bg-slate-50 border border-slate-200 rounded-xl p-12 shadow-sm text-center">
                <div class="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" class="text-slate-400 h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                </div>
                <h3 class="font-serif text-3xl font-bold text-navy mb-4">Service Update</h3>
                <p class="text-slate-500 text-lg mb-8 max-w-2xl mx-auto">Secure client portal and document submission features will be available soon. Our automated onboarding and e-signature platform is currently undergoing scheduled maintenance.</p>
                <a href="#contact" class="inline-flex items-center gap-2 text-copper font-semibold hover:underline">
                    Questions? Contact Support
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
            </div>
        @endif
        </div>
    </div>
</section>
