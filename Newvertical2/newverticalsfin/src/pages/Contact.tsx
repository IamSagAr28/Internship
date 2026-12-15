import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

const ContactPage = () => {
    return (
        <>
            <Helmet>
                <title>Contact Us | New Verticals</title>
                <meta name="description" content="Get a free quote for premium uPVC windows and doors. Visit our Office & Experience center in BTM Layout or our factory in Anekal. Call +91 97423 75544." />
            </Helmet>

            <div className="min-h-screen bg-background text-foreground">
                <Header />

                <main className="pt-40 pb-20">
                    <Contact />
                </main>

                <Footer />
            </div>
        </>
    );
};

export default ContactPage;
