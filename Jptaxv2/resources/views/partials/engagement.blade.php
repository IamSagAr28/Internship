<!-- Engagement Letter with E-Signature -->
<section id="e-signature" class="py-20 md:py-28 bg-white overflow-hidden">
    <div class="container mx-auto px-6 lg:px-8 max-w-7xl">
        <p class="text-center text-copper text-sm font-semibold tracking-wider uppercase mb-3">Onboarding</p>
        <h2 class="text-center font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy mb-4">E-Signature</h2>
        <p class="text-center text-slate-500 mb-12 max-w-2xl mx-auto">Please review the engagement letter and securely sign it below. Once signed, you can download the completed document and upload it to your secure client portal.</p>

        <!-- Include pdf-lib for client-side PDF generation -->
        <script src="https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js"></script>
        <!-- Include pdf.js for reliable inline PDF rendering -->
        <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
        <script>
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        </script>

        <div x-data="{
            clientName: '',
            spouseName: '',
            taxPayerSignType: 'draw',
            spouseSignType: 'draw',
            taxPayerImageFile: null,
            spouseImageFile: null,
            isSubmitting: false,
            initPads() {
                const initPad = (refName) => {
                    const canvas = this.$refs[refName];
                    if (canvas && typeof SignaturePad !== 'undefined') {
                        setTimeout(() => {
                            const ratio = Math.max(window.devicePixelRatio || 1, 1);
                            canvas.width = canvas.offsetWidth * ratio;
                            canvas.height = canvas.offsetHeight * ratio;
                            canvas.getContext('2d').scale(ratio, ratio);
                            const pad = new SignaturePad(canvas, { 
                                penColor: 'black',
                                backgroundColor: 'rgba(0,0,0,0)'
                            });
                            pad.clear();
                            // Attach pad to the canvas element to avoid Alpine JS proxying a DOM element, which breaks reactivity
                            canvas._signaturePad = pad;
                        }, 50);
                    }
                };
                initPad('taxPayerCanvas');
                initPad('spouseCanvas');
                setTimeout(() => this.renderPDF(), 200);
            },
            async getPDFBytes() {
                const urls = [
                    '/engagement-letter-template.pdf',
                    '/APROVAL%20ENGAGEMENT%20LETTER%20FOR%20SITE%202026.pdf',
                    '/public/APROVAL%20ENGAGEMENT%20LETTER%20FOR%20SITE%202026.pdf',
                    '/APROVAL ENGAGEMENT LETTER FOR SITE 2026.pdf'
                ];
                for (const u of urls) {
                    try {
                        const res = await fetch(u);
                        if (res.ok) {
                            const bytes = await res.arrayBuffer();
                            if (bytes && bytes.byteLength > 100) {
                                return { bytes, url: u };
                            }
                        }
                    } catch (e) {
                        console.warn('PDF fetch attempt failed for:', u, e);
                    }
                }
                throw new Error('Unable to fetch engagement letter PDF template.');
            },
            async renderPDF() {
                try {
                    const { bytes, url } = await this.getPDFBytes();
                    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(bytes) });
                    const pdf = await loadingTask.promise;
                    const container = this.$refs.pdfContainer;
                    container.innerHTML = ''; 
                    
                    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                        const page = await pdf.getPage(pageNum);
                        const viewportUnscaled = page.getViewport({ scale: 1.0 });
                        
                        const desiredWidth = container.clientWidth - 30; 
                        let scale = desiredWidth / viewportUnscaled.width;
                        if (scale > 1.5) scale = 1.5;
                        
                        const viewport = page.getViewport({ scale: scale });
                        
                        const canvas = document.createElement('canvas');
                        canvas.className = 'w-full mb-6 rounded border border-slate-300 shadow-sm bg-white mx-auto';
                        canvas.height = viewport.height;
                        canvas.width = viewport.width;
                        container.appendChild(canvas);
                        
                        const renderContext = {
                            canvasContext: canvas.getContext('2d'),
                            viewport: viewport
                        };
                        await page.render(renderContext).promise;
                    }
                } catch (error) {
                    console.error('Error rendering PDF:', error);
                    this.$refs.pdfContainer.innerHTML = `<p class='p-4 text-slate-500'>Could not load PDF inline. <a href='/engagement-letter-template.pdf' target='_blank' class='text-copper underline'>Click here to view it</a>.</p>`;
                }
            },
            clearTaxPayerSig() {
                const pad = this.$refs.taxPayerCanvas._signaturePad;
                if (pad) pad.clear();
            },
            clearSpouseSig() {
                const pad = this.$refs.spouseCanvas._signaturePad;
                if (pad) pad.clear();
            },
            handleFileUpload(event, type) {
                const file = event.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        if (type === 'taxPayer') {
                            this.taxPayerImageFile = e.target.result;
                        } else {
                            this.spouseImageFile = e.target.result;
                        }
                    };
                    reader.readAsDataURL(file);
                }
            },
            async generateSignedPDF() {
                console.log('Starting PDF generation...');
                const taxPayerPad = this.$refs.taxPayerCanvas._signaturePad;
                const spousePad = this.$refs.spouseCanvas._signaturePad;

                console.log('Tax Payer Pad:', taxPayerPad);
                console.log('Tax Payer Sign Type:', this.taxPayerSignType);
                console.log('Tax Payer Image File:', this.taxPayerImageFile);

                const hasTaxPayerSig = (this.taxPayerSignType === 'draw' && taxPayerPad && !taxPayerPad.isEmpty()) ||
                                     (this.taxPayerSignType === 'upload' && this.taxPayerImageFile);

                console.log('Has Tax Payer Sig:', hasTaxPayerSig);

                if (!this.clientName || !hasTaxPayerSig) {
                    alert('Please provide your name and signature (either drawn or uploaded) as the primary tax payer.');
                    return;
                }

                this.isSubmitting = true;
                try {
                    // Fetch the original PDF
                    const { bytes: existingPdfBytes } = await this.getPDFBytes();
                    console.log('PDF loaded, size:', existingPdfBytes.byteLength);

                    const { PDFDocument } = PDFLib;
                    const pdfDoc = await PDFDocument.load(existingPdfBytes);
                    console.log('PDF document created');
                    
                    // Add a new page for signatures
                    const page = pdfDoc.addPage();
                    const { width, height } = page.getSize();
                    let yOffset = height - 50;
                    
                    page.drawText('Electronic Signatures', { x: 50, y: yOffset, size: 20 });
                    yOffset -= 40;
                    
                    // Primary Tax Payer
                    page.drawText('Tax Payer Name: ' + this.clientName, { x: 50, y: yOffset, size: 12 });
                    yOffset -= 20;
                    page.drawText('Date: ' + new Date().toLocaleDateString(), { x: 50, y: yOffset, size: 12 });
                    yOffset -= 20;
                    page.drawText('Signature:', { x: 50, y: yOffset, size: 12 });
                    yOffset -= 70;
                    
                    const taxPayerSigData = this.taxPayerSignType === 'draw' ? taxPayerPad.toDataURL('image/png') : this.taxPayerImageFile;
                    console.log('Tax Payer Sig Data type:', typeof taxPayerSigData);
                    console.log('Tax Payer Sig Data length:', taxPayerSigData ? taxPayerSigData.length : 'null');

                    if (taxPayerSigData) {
                        try {
                            const isJpeg = taxPayerSigData.startsWith('data:image/jpeg') || taxPayerSigData.startsWith('data:image/jpg');
                            const imageData = taxPayerSigData.includes('base64,') ? taxPayerSigData.split('base64,')[1] : taxPayerSigData;
                            const imageBuffer = Uint8Array.from(atob(imageData), c => c.charCodeAt(0));

                            let taxPayerImage;
                            if (isJpeg) {
                                taxPayerImage = await pdfDoc.embedJpg(imageBuffer);
                            } else {
                                taxPayerImage = await pdfDoc.embedPng(imageBuffer);
                            }
                            page.drawImage(taxPayerImage, { x: 50, y: yOffset, width: 200, height: 60 });
                        } catch (e) {
                            console.error('Failed to embed tax payer image:', e);
                            try {
                                const isJpeg = taxPayerSigData.startsWith('data:image/jpeg') || taxPayerSigData.startsWith('data:image/jpg');
                                const taxPayerImage = isJpeg ? await pdfDoc.embedJpg(taxPayerSigData) : await pdfDoc.embedPng(taxPayerSigData);
                                page.drawImage(taxPayerImage, { x: 50, y: yOffset, width: 200, height: 60 });
                            } catch (e2) {
                                console.error('Fallback also failed:', e2);
                                page.drawText('[Signature Image Failed to Load]', { x: 50, y: yOffset, size: 10 });
                            }
                        }
                    }
                    yOffset -= 40;
                    
                    // Spouse / Joint Filer (Optional)
                    const hasSpouseSig = (this.spouseSignType === 'draw' && spousePad && !spousePad.isEmpty()) || 
                                       (this.spouseSignType === 'upload' && this.spouseImageFile);
                                       
                    if (this.spouseName || hasSpouseSig) {
                        page.drawText('Spouse / Joint Filer Name: ' + (this.spouseName || ''), { x: 50, y: yOffset, size: 12 });
                        yOffset -= 20;
                        page.drawText('Date: ' + new Date().toLocaleDateString(), { x: 50, y: yOffset, size: 12 });
                        yOffset -= 20;
                        page.drawText('Signature:', { x: 50, y: yOffset, size: 12 });
                        yOffset -= 70;
                        
                        const spouseSigData = this.spouseSignType === 'draw' ? (spousePad && !spousePad.isEmpty() ? spousePad.toDataURL('image/png') : null) : this.spouseImageFile;

                        if (spouseSigData) {
                            try {
                                const isJpeg = spouseSigData.startsWith('data:image/jpeg') || spouseSigData.startsWith('data:image/jpg');
                                const imageData = spouseSigData.includes('base64,') ? spouseSigData.split('base64,')[1] : spouseSigData;
                                const imageBuffer = Uint8Array.from(atob(imageData), c => c.charCodeAt(0));

                                let spouseImage;
                                if (isJpeg) {
                                    spouseImage = await pdfDoc.embedJpg(imageBuffer);
                                } else {
                                    spouseImage = await pdfDoc.embedPng(imageBuffer);
                                }
                                page.drawImage(spouseImage, { x: 50, y: yOffset, width: 200, height: 60 });
                            } catch (e) {
                                console.error('Failed to embed spouse image:', e);
                                try {
                                    const isJpeg = spouseSigData.startsWith('data:image/jpeg') || spouseSigData.startsWith('data:image/jpg');
                                    const spouseImage = isJpeg ? await pdfDoc.embedJpg(spouseSigData) : await pdfDoc.embedPng(spouseSigData);
                                    page.drawImage(spouseImage, { x: 50, y: yOffset, width: 200, height: 60 });
                                } catch (e2) {
                                    console.error('Fallback also failed:', e2);
                                    page.drawText('[Signature Image Failed to Load]', { x: 50, y: yOffset, size: 10 });
                                }
                            }
                        }
                    }
                    // Save the modified PDF
                    const pdfBytes = await pdfDoc.save();
                    
                    // Send to backend via API
                    const formData = new FormData();
                    formData.append('name', this.clientName);
                    formData.append('email', document.getElementById('clientEmail').value || (this.clientName.toLowerCase().replace(/\s+/g, '') + '@example.com'));
                    formData.append('signature_type', this.taxPayerSignType);
                    formData.append('signature_data', taxPayerSigData || 'upload');
                    formData.append('pdf_file', new File([pdfBytes], 'Signed_Engagement_Letter.pdf', { type: 'application/pdf' }));
                    
                    const response = await fetch('/engagement-letters', {
                        method: 'POST',
                        headers: {
                            'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').getAttribute('content')
                        },
                        body: formData
                    });

                    if (!response.ok) {
                        throw new Error('Failed to upload signed document to server.');
                    }

                    // Save and trigger download on client side as backup/convenience
                    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
                    const link = document.createElement('a');
                    link.href = window.URL.createObjectURL(blob);
                    link.download = 'Signed_Engagement_Letter.pdf';
                    link.click();
                    
                    alert('Your signed engagement letter has been successfully submitted and downloaded! You can now access your secure client portal.');
                    
                    const result = await response.json();
                    if (result.redirect) {
                        window.location.href = result.redirect;
                    }
                    
                } catch (error) {
                    console.error(error);
                    alert('There was an error generating the PDF. Please try again.');
                } finally {
                    this.isSubmitting = false;
                }
            }
        }" x-init="initPads()">

            <div class="mx-auto bg-slate-50 border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm mb-10">
                
                <!-- PDF Review Section -->
                <div class="mb-8">
                    <h3 class="font-serif font-bold text-lg mb-4 text-navy">Step 1: Review Engagement Letter</h3>
                    <div class="bg-slate-100 p-4 rounded-lg overflow-y-auto h-[400px] md:h-[600px] border border-slate-300" x-ref="pdfContainer">
                        <div class="flex items-center justify-center h-full text-slate-400">
                            <svg class="animate-spin h-8 w-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            <span class="ml-2">Loading document...</span>
                        </div>
                    </div>
                </div>

                <!-- Signatures Section -->
                <h3 class="font-serif font-bold text-lg mb-4 text-navy border-t border-slate-200 pt-8">Step 2: Sign Document</h3>
                
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    <!-- Tax Payer -->
                    <div class="bg-white p-5 rounded-lg border border-slate-200">
                        <h4 class="font-bold text-navy mb-4">Primary Tax Payer (Required)</h4>
                        <div class="mb-4">
                            <label class="block text-sm font-semibold text-slate-700 mb-2">Full Legal Name</label>
                            <input type="text" x-model="clientName" placeholder="John Doe" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-copper/50 focus:border-copper outline-none transition-all" />
                        </div>
                        <div class="mb-4">
                            <label class="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                            <input type="email" id="clientEmail" placeholder="john@example.com" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-copper/50 focus:border-copper outline-none transition-all" />
                        </div>
                        <div class="mb-2 flex items-center justify-between">
                            <label class="block text-sm font-semibold text-slate-700">Signature</label>
                            <div class="flex bg-slate-100 rounded-lg p-1">
                                <button type="button" @click="taxPayerSignType = 'draw'" :class="taxPayerSignType === 'draw' ? 'bg-white shadow text-copper' : 'text-slate-500 hover:text-slate-700'" class="px-3 py-1 text-xs font-medium rounded-md transition-colors">Draw</button>
                                <button type="button" @click="taxPayerSignType = 'upload'" :class="taxPayerSignType === 'upload' ? 'bg-white shadow text-copper' : 'text-slate-500 hover:text-slate-700'" class="px-3 py-1 text-xs font-medium rounded-md transition-colors">Upload</button>
                            </div>
                        </div>
                        
                        <div x-show="taxPayerSignType === 'draw'">
                            <div class="w-full h-[150px] border-2 border-dashed border-slate-300 rounded relative bg-slate-50/50" style="touch-action: none;">
                                <canvas x-ref="taxPayerCanvas" class="w-full h-full"></canvas>
                                <span class="absolute bottom-2 right-2 text-xs text-slate-400 select-none pointer-events-none">Sign Here</span>
                            </div>
                            <button type="button" @click="clearTaxPayerSig()" class="mt-2 text-xs text-slate-500 hover:text-slate-800 transition-colors">Clear Signature</button>
                        </div>
                        
                        <div x-show="taxPayerSignType === 'upload'" style="display: none;">
                            <div class="w-full h-[150px] border-2 border-dashed border-slate-300 rounded relative bg-slate-50/50 flex items-center justify-center overflow-hidden p-2">
                                <template x-if="taxPayerImageFile">
                                    <img :src="taxPayerImageFile" class="max-h-full max-w-full object-contain" />
                                </template>
                                <template x-if="!taxPayerImageFile">
                                    <div class="text-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="mx-auto h-8 w-8 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                                        <p class="text-xs text-slate-500">Upload signature image (PNG, JPG)</p>
                                    </div>
                                </template>
                                <input type="file" accept="image/png, image/jpeg, image/jpg" @change="handleFileUpload($event, 'taxPayer')" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                            </div>
                            <button type="button" x-show="taxPayerImageFile" @click="taxPayerImageFile = null; $event.target.previousElementSibling.querySelector('input').value = ''" class="mt-2 text-xs text-slate-500 hover:text-slate-800 transition-colors">Clear Upload</button>
                        </div>
                    </div>

                    <!-- Spouse / Joint Filer -->
                    <div class="bg-white p-5 rounded-lg border border-slate-200">
                        <h4 class="font-bold text-navy mb-4">Spouse / Joint Filer (Optional)</h4>
                        <div class="mb-4">
                            <label class="block text-sm font-semibold text-slate-700 mb-2">Full Legal Name</label>
                            <input type="text" x-model="spouseName" placeholder="Jane Doe" class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-copper/50 focus:border-copper outline-none transition-all" />
                        </div>
                        <div class="mb-2 flex items-center justify-between">
                            <label class="block text-sm font-semibold text-slate-700">Signature</label>
                            <div class="flex bg-slate-100 rounded-lg p-1">
                                <button type="button" @click="spouseSignType = 'draw'" :class="spouseSignType === 'draw' ? 'bg-white shadow text-copper' : 'text-slate-500 hover:text-slate-700'" class="px-3 py-1 text-xs font-medium rounded-md transition-colors">Draw</button>
                                <button type="button" @click="spouseSignType = 'upload'" :class="spouseSignType === 'upload' ? 'bg-white shadow text-copper' : 'text-slate-500 hover:text-slate-700'" class="px-3 py-1 text-xs font-medium rounded-md transition-colors">Upload</button>
                            </div>
                        </div>
                        
                        <div x-show="spouseSignType === 'draw'">
                            <div class="w-full h-[150px] border-2 border-dashed border-slate-300 rounded relative bg-slate-50/50" style="touch-action: none;">
                                <canvas x-ref="spouseCanvas" class="w-full h-full"></canvas>
                                <span class="absolute bottom-2 right-2 text-xs text-slate-400 select-none pointer-events-none">Sign Here</span>
                            </div>
                            <button type="button" @click="clearSpouseSig()" class="mt-2 text-xs text-slate-500 hover:text-slate-800 transition-colors">Clear Signature</button>
                        </div>
                        
                        <div x-show="spouseSignType === 'upload'" style="display: none;">
                            <div class="w-full h-[150px] border-2 border-dashed border-slate-300 rounded relative bg-slate-50/50 flex items-center justify-center overflow-hidden p-2">
                                <template x-if="spouseImageFile">
                                    <img :src="spouseImageFile" class="max-h-full max-w-full object-contain" />
                                </template>
                                <template x-if="!spouseImageFile">
                                    <div class="text-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="mx-auto h-8 w-8 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                                        <p class="text-xs text-slate-500">Upload signature image (PNG, JPG)</p>
                                    </div>
                                </template>
                                <input type="file" accept="image/png, image/jpeg, image/jpg" @change="handleFileUpload($event, 'spouse')" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                            </div>
                            <button type="button" x-show="spouseImageFile" @click="spouseImageFile = null; $event.target.previousElementSibling.querySelector('input').value = ''" class="mt-2 text-xs text-slate-500 hover:text-slate-800 transition-colors">Clear Upload</button>
                        </div>
                    </div>
                </div>

                <div class="flex justify-center border-t border-slate-200 pt-8">
                    <button type="button" @click="generateSignedPDF()" :disabled="isSubmitting" :class="isSubmitting ? 'opacity-70 cursor-not-allowed' : ''" class="bg-copper hover:bg-copper/90 text-white font-semibold px-8 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-copper/20 flex items-center gap-2">
                        <span x-show="!isSubmitting" class="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                            Sign &amp; Download PDF
                        </span>
                        <span x-show="isSubmitting" class="flex items-center gap-2">
                            <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            Generating...
                        </span>
                    </button>
                </div>

            </div>
        </div>
    </div>
</section>
