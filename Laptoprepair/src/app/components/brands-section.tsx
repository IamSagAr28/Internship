import { motion } from 'motion/react';
import { useState } from 'react';

const brands = [
  { name: 'Dell', slug: 'dell', color: '0076CE' },
  { name: 'HP', slug: 'hp', color: '0096D6' },
  { name: 'Apple', slug: 'apple', color: '000000' },
  { name: 'Lenovo', slug: 'lenovo', color: 'E2231A' },
  { name: 'Asus', slug: 'asus', color: '00539B' },
  { name: 'MSI', slug: 'msi', color: 'FF0000' },
  { name: 'Acer', slug: 'acer', color: '83B81A' },
  { name: 'Samsung', slug: 'samsung', color: '1428A0' },
  { name: 'Microsoft', slug: 'microsoft', color: '00A4EF' },
  { name: 'Sony', slug: 'sony', color: '000000' },
  { name: 'Toshiba', slug: 'toshiba', color: 'FF0000' },
  { name: 'Panasonic', slug: 'panasonic', color: '0000FF' },
  { name: 'Alienware', slug: 'alienware', color: '000000' },
  { name: 'Razer', slug: 'razer', color: '33FF00' },
  { name: 'Huawei', slug: 'huawei', color: 'FF0000' },
  { name: 'LG', slug: 'lg', color: 'A50034' },
  { name: 'Xiaomi', slug: 'xiaomi', color: 'FF6700' },
  { name: 'Realme', slug: 'realme', color: 'FFC900' },
  { name: 'Honor', slug: 'honor', color: '000000' },
  { name: 'Fujitsu', slug: 'fujitsu', color: 'FF0000' },
  { name: 'Intel', slug: 'intel', color: '0071C5' },
  { name: 'AMD', slug: 'amd', color: 'ED1C24' },
  { name: 'Gigabyte', slug: 'gigabyte', color: '000000' },
  { name: 'VAIO', slug: 'vaio', color: '000000' },
  { name: 'Google', slug: 'google', color: '4285F4' },
  { name: 'IBM', slug: 'ibm', color: '006699' },
  { name: 'Nvidia', slug: 'nvidia', color: '76B900' },
];

function BrandCard({ brand, index }: { brand: typeof brands[0], index: number }) {
  const [imgError, setImgError] = useState(false);
  const logoUrl = `https://cdn.simpleicons.org/${brand.slug}/${brand.color}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.02, duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="group h-full will-change-transform"
    >
      <div className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-blue-200 transition-all flex flex-col items-center gap-4 shadow-lg shadow-slate-200/40 relative overflow-hidden h-full">
        <div className="w-full h-16 flex items-center justify-center p-2">
          {!imgError ? (
            <img
              src={logoUrl}
              alt={`${brand.name} logo`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="max-h-12 w-auto object-contain transition-all duration-300"
            />
          ) : (
            <div className="text-xl font-black text-blue-600 transition-colors uppercase tracking-tight text-center">
              {brand.name}
            </div>
          )}
        </div>
        <div className="mt-auto">
          <h3 className="text-[10px] font-black group-hover:text-blue-600 transition-colors uppercase tracking-[0.2em] text-slate-400 border-t border-slate-50 pt-2 w-full text-center">
            {brand.name}
          </h3>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}

export function BrandsSection() {
  return (
    <section id="brands" className="py-24 bg-slate-50 text-slate-900 relative overflow-hidden text-left font-bold">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-blue-200 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-purple-200 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 uppercase tracking-tighter bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500 bg-clip-text text-transparent">
            Brands <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">We Repair</span>
          </h2>
          <p className="text-slate-600 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed font-medium">
            Expert maintenance and hardware solutions for all major laptop brands and specialized tech machines.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-7 gap-4">
          {brands.map((brand, index) => (
            <BrandCard key={brand.name} brand={brand} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
