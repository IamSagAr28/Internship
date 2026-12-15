import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { CategoryShowcase } from '../components/CategoryShowcase';
import { About } from '../components/About';
import { Products } from '../components/Products';
import { Story } from '../components/Story';
import { Testimonials } from '../components/Testimonials';
import { Newsletter } from '../components/Newsletter';
import { Contact } from '../components/Contact';

export default function HomePage() {
    return (
        <>
            <Hero />
            <Features />
            <CategoryShowcase />
            <About />
            <Products />
            <Story />
            <Testimonials />
            <Newsletter />
            <Contact />
        </>
    );
}
