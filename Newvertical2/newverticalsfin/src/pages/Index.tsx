import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Benefits from "@/components/Benefits";
import VideoShowcase from "@/components/VideoShowcase";
import Certifications from "@/components/Certifications";
import Testimonials from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection"; // Added import
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>New Verticals | Premium uPVC Windows & Doors in Bangalore</title>
        <meta
          name="description"
          content="New Verticals offers high-quality uPVC windows and doors in Bangalore. 20 years warranty on profiles, modern manufacturing, and expert installation. Get a free quote today!"
        />
        <meta
          name="keywords"
          content="uPVC windows Bangalore, uPVC doors, sliding windows, casement windows, bay windows, aluminium windows, window installation Bangalore"
        />

      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <About />
          <Products />
          <Features />
          <Benefits />
          <VideoShowcase />
          <Certifications />
          <Testimonials />
          <BlogSection /> {/* Added BlogSection here */}
          <FAQ />

        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
