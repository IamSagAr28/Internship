import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Flame,
  Flower2,
  HeartHandshake,
  MapPin,
  Menu,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { useState } from "react";

const phone = "910842487";

const images = {
  hero: "https://images.unsplash.com/photo-1662852744966-143f1dde2634?auto=format&fit=crop&w=1800&q=88",
  diya: "https://images.unsplash.com/photo-1641296834408-b09a187937d5?auto=format&fit=crop&w=1000&q=85",
  ganesh:
    "https://images.unsplash.com/photo-1790738259777-9b51a4823b32?auto=format&fit=crop&w=1000&q=85",
  flowers:
    "https://images.unsplash.com/photo-1680342786718-39d1febb5349?auto=format&fit=crop&w=1000&q=85",
  ceremony:
    "https://images.unsplash.com/photo-1701453344115-e4616d4844d9?auto=format&fit=crop&w=1000&q=85",
  shrine:
    "https://images.unsplash.com/photo-1689585968299-8327e40a0a2d?auto=format&fit=crop&w=1000&q=85",
  offering:
    "https://images.unsplash.com/photo-1667670651830-2d5bcd0e4f8f?auto=format&fit=crop&w=1000&q=85",
};

const services = [
  { title: "Satyanarayana Puja", hindi: "सत्यनारायण पूजा", image: images.diya },
  { title: "Griha Pravesh Puja", hindi: "गृहप्रवेश पूजा", image: images.flowers },
  { title: "Ganesh Homam Puja", hindi: "गणेश होमम पूजा", image: images.ganesh },
  { title: "Navgraha Shanti Puja", hindi: "नवग्रह शांति पूजा", image: images.ceremony },
  { title: "Mool Shanti Puja", hindi: "मूल शांति पूजा", image: images.offering },
  { title: "Vivah Puja", hindi: "विवाह पूजा", image: images.shrine },
  { title: "Vastu Puja", hindi: "वास्तु पूजा", image: images.flowers },
  { title: "Rudrabhishek Puja", hindi: "रुद्राभिषेक पूजा", image: images.diya },
  { title: "Mata Ki Chowki", hindi: "माता की चौकी", image: images.ganesh },
  { title: "Sundarkand Path", hindi: "सुंदरकांड पाठ", image: images.shrine },
  { title: "Ramayana Path", hindi: "रामायण पाठ", image: images.ceremony },
  { title: "Mantra Jaap", hindi: "मंत्र जप", image: images.offering },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf1] text-[#2f1b12]">
      <header className="absolute inset-x-0 top-0 z-40 border-b border-white/15">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-3 text-white"
            aria-label="Pandey Panditji home"
          >
            <span className="grid size-11 place-items-center rounded-full border border-[#f6c76b]/50 bg-[#8d261c]/70 backdrop-blur-md">
              <Flame className="size-5 text-[#ffd37c]" strokeWidth={1.8} />
            </span>
            <span>
              <span className="block font-display text-xl leading-none">Pandey Panditji</span>
              <span className="mt-1 block text-[9px] font-semibold tracking-[0.3em] text-[#f6d9a2] uppercase">
                Vedic Rituals
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
            <a className="nav-link" href="#about">
              About
            </a>
            <a className="nav-link" href="#services">
              Puja Services
            </a>
            <a className="nav-link" href="#process">
              How it works
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full bg-[#f6b73c] px-5 py-3 font-bold text-[#4b1c10] transition hover:bg-white"
              href={`tel:${phone}`}
            >
              <Phone className="size-4" /> Book a Puja
            </a>
          </nav>

          <button
            className="grid size-11 place-items-center rounded-full border border-white/25 text-white md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <Menu className="size-5" />
          </button>
        </div>
        {menuOpen && (
          <nav className="mx-4 rounded-2xl border border-white/15 bg-[#4b170f]/95 p-5 text-white shadow-2xl backdrop-blur-xl md:hidden">
            {["About", "Puja Services", "How it works"].map((item, index) => (
              <a
                key={item}
                className="block border-b border-white/10 py-3 text-sm"
                href={["#about", "#services", "#process"][index]}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#f6b73c] py-3 font-bold text-[#4b1c10]"
              href={`tel:${phone}`}
            >
              <Phone className="size-4" /> Call {phone}
            </a>
          </nav>
        )}
      </header>

      <section className="relative flex min-h-[780px] items-end bg-[#49160f] pb-20 pt-32 text-white lg:min-h-[860px] lg:items-center lg:pb-0">
        <img
          src={images.hero}
          alt="Traditional Hindu puja ceremony around a sacred fire"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(45,12,7,.96)_0%,rgba(65,19,10,.8)_42%,rgba(40,10,5,.25)_76%,rgba(30,8,5,.5)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(42,10,6,.8)_0%,transparent_48%)]" />
        <div className="mandala absolute -right-36 top-24 hidden size-[520px] opacity-20 lg:block" />

        <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#f5c86f] uppercase">
              <span className="h-px w-10 bg-[#f5c86f]" /> शुभ कार्य • मंगल आरंभ
            </div>
            <h1 className="font-display text-5xl leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[88px]">
              Sacred rituals,
              <br />
              <span className="text-[#f6b73c]">performed with faith.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
              Authentic Vedic puja services by Pandey Panditji—performed with proper vidhi, pure
              devotion, and personal guidance for your family.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f6b73c] px-7 py-4 font-bold text-[#45150d] transition hover:-translate-y-0.5 hover:bg-white"
                href={`tel:${phone}`}
              >
                Book your puja{" "}
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </a>
              <a
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 bg-white/5 px-7 py-4 font-semibold backdrop-blur-sm transition hover:bg-white/10"
                href="#services"
              >
                Explore services
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-white/65">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#f6b73c]" /> Complete samagri guidance
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#f6b73c]" /> Traditional Vedic vidhi
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-[#f6b73c]" /> All Kand Puja
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-7 right-8 hidden items-center gap-4 rounded-2xl border border-white/15 bg-black/20 p-4 backdrop-blur-md xl:flex">
          <span className="grid size-11 place-items-center rounded-full bg-[#f6b73c] text-[#521a10]">
            <Phone className="size-5" />
          </span>
          <span>
            <span className="block text-[10px] tracking-[0.18em] text-white/55 uppercase">
              Speak directly
            </span>
            <span className="font-display text-xl">{phone}</span>
          </span>
        </div>
      </section>

      <section id="about" className="relative py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8">
          <div className="relative mx-auto w-full max-w-lg">
            <div className="overflow-hidden rounded-[2rem] bg-[#ecd4a5] shadow-[0_30px_70px_rgba(84,36,16,.18)]">
              <img
                src={images.shrine}
                alt="Beautiful temple shrine decorated with flowers and lights"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-7 -right-3 max-w-[230px] rounded-2xl bg-[#771f16] p-6 text-white shadow-2xl sm:-right-10">
              <Quote className="mb-3 size-6 text-[#f6b73c]" fill="currentColor" />
              <p className="font-display text-xl leading-snug">
                “Every ritual begins with devotion and ends in peace.”
              </p>
            </div>
            <div className="absolute -left-5 top-10 h-24 w-2 rounded-full bg-[#f6b73c]" />
          </div>

          <div className="lg:pl-14">
            <p className="section-kicker">Meet your Panditji</p>
            <h2 className="section-title mt-4">
              Tradition you can trust,
              <br />
              guidance you can feel.
            </h2>
            <p className="mt-6 max-w-2xl text-[17px] leading-8 text-[#755e51]">
              Pandey Panditji brings the depth of Vedic tradition to every ceremony. From choosing
              the right muhurat to explaining each mantra and arranging the puja samagri, every
              detail is handled with patience and care.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {[
                [
                  ShieldCheck,
                  "Authentic Vidhi",
                  "Rituals performed according to Vedic traditions.",
                ],
                [HeartHandshake, "Personal Attention", "Clear guidance for you and your family."],
                [Clock3, "Punctual Service", "Respectful of your time and auspicious muhurat."],
                [Sparkles, "All Kand Puja", "Complete rituals for every sacred occasion."],
              ].map(([Icon, title, copy]) => {
                const ItemIcon = Icon as typeof ShieldCheck;
                return (
                  <div
                    key={title as string}
                    className="flex gap-4 rounded-2xl border border-[#e8dac9] bg-white/65 p-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff0d1] text-[#a62c1f]">
                      <ItemIcon className="size-5" />
                    </span>
                    <span>
                      <strong className="block text-sm">{title as string}</strong>
                      <span className="mt-1 block text-xs leading-5 text-[#806b5e]">
                        {copy as string}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#f4ead8] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-kicker justify-center">Sacred services</p>
            <h2 className="section-title mt-4">Puja for every milestone</h2>
            <p className="mt-5 text-[#755e51]">
              From new beginnings to timeless traditions, choose a ceremony performed with complete
              Vedic विधि-विधान.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="service-card group relative min-h-[315px] overflow-hidden rounded-2xl bg-[#592016] shadow-sm"
              >
                <img
                  src={service.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#32100b] via-[#42130b]/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="mb-4 grid size-8 place-items-center rounded-full border border-white/25 bg-white/10 text-[10px] font-bold backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl leading-tight">{service.title}</h3>
                  <p className="mt-1 text-sm text-[#f5c86f]">{service.hindi}</p>
                  <a
                    href={`tel:${phone}`}
                    className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-0 transition-all group-hover:opacity-100"
                  >
                    Enquire now <ArrowRight className="size-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        className="relative overflow-hidden bg-[#641b13] py-24 text-white lg:py-28"
      >
        <div className="mandala absolute -left-64 top-1/2 size-[520px] -translate-y-1/2 opacity-[.07]" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
            <div>
              <p className="section-kicker text-[#f5c86f] before:bg-[#f5c86f]">
                Simple & thoughtful
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Your puja, arranged in three simple steps.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/65 lg:ml-auto">
              Call to share your occasion and preferred date. You’ll receive personal guidance on
              the best muhurat, preparation, and samagri.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              [
                Phone,
                "01",
                "Call & discuss",
                "Tell us the puja, date, and your family’s requirements.",
              ],
              [
                CalendarDays,
                "02",
                "Confirm muhurat",
                "Get guidance on an auspicious date, time, and samagri.",
              ],
              [
                Flower2,
                "03",
                "Begin with blessings",
                "The ceremony is performed with complete Vedic rituals.",
              ],
            ].map(([Icon, no, title, copy]) => {
              const StepIcon = Icon as typeof Phone;
              return (
                <div
                  key={no as string}
                  className="relative rounded-2xl border border-white/15 bg-white/[.06] p-7 backdrop-blur-sm"
                >
                  <span className="absolute right-6 top-5 font-display text-5xl text-white/[.08]">
                    {no as string}
                  </span>
                  <span className="grid size-12 place-items-center rounded-xl bg-[#f6b73c] text-[#5b1a11]">
                    <StepIcon className="size-5" />
                  </span>
                  <h3 className="mt-7 font-display text-2xl">{title as string}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{copy as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#fffaf1] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
            <div className="relative min-h-[470px] overflow-hidden rounded-[2rem]">
              <img
                src={images.diya}
                alt="Lit diya and flowers prepared for a puja"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#32100b]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 max-w-lg p-8 text-white sm:p-10">
                <div className="mb-4 flex gap-1 text-[#f6b73c]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4" fill="currentColor" />
                  ))}
                </div>
                <blockquote className="font-display text-2xl leading-snug sm:text-3xl">
                  “सही विधि, शुद्ध मंत्र और पूर्ण श्रद्धा से हर पूजा मंगलमय बनती है।”
                </blockquote>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-[2rem] bg-[#f0d8a5] p-8 sm:p-10">
              <div>
                <p className="section-kicker">Available for</p>
                <h2 className="mt-4 font-display text-4xl leading-tight">
                  All types of
                  <br />
                  Kand Puja
                </h2>
                <p className="mt-5 leading-7 text-[#705344]">
                  Not sure which puja is right for your occasion? Speak directly with Pandey
                  Panditji for thoughtful, personal guidance.
                </p>
              </div>
              <div className="mt-12">
                <span className="mb-4 flex items-center gap-2 text-xs font-bold tracking-[.18em] text-[#8c2b1d] uppercase">
                  <MapPin className="size-4" /> At your home or venue
                </span>
                <a
                  href={`tel:${phone}`}
                  className="group flex items-center justify-between rounded-2xl bg-[#711e15] p-5 text-white transition hover:bg-[#8e281c]"
                >
                  <span>
                    <span className="block text-[10px] tracking-[.18em] text-white/55 uppercase">
                      Call Pandey Panditji
                    </span>
                    <span className="mt-1 block font-display text-2xl">{phone}</span>
                  </span>
                  <span className="grid size-12 place-items-center rounded-full bg-[#f6b73c] text-[#50170f]">
                    <Phone className="size-5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#2f100b] px-5 pb-24 pt-14 text-white sm:pb-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Flame className="size-6 text-[#f6b73c]" />
              <span className="font-display text-2xl">Pandey Panditji</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/50">
              Authentic Vedic puja services for peace, prosperity, and auspicious new beginnings.
            </p>
          </div>
          <div className="flex gap-6 text-sm text-white/60">
            <a className="hover:text-[#f6b73c]" href="#about">
              About
            </a>
            <a className="hover:text-[#f6b73c]" href="#services">
              Services
            </a>
            <a className="hover:text-[#f6b73c]" href={`tel:${phone}`}>
              Contact
            </a>
          </div>
        </div>
        <div className="mx-auto mt-6 flex max-w-7xl flex-col gap-2 text-[11px] text-white/35 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Pandey Panditji. All rights reserved.</p>
          <p>श्रद्धा • संस्कार • शांति</p>
        </div>
      </footer>

      <a
        href={`tel:${phone}`}
        className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-3 rounded-full bg-[#f6b73c] px-6 py-4 font-bold text-[#4b1c10] shadow-[0_12px_35px_rgba(67,20,10,.35)] sm:hidden"
      >
        <Phone className="size-4" /> Call to book a puja
      </a>
    </main>
  );
}
