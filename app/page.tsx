import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Statement from "@/components/Statement";
import BusinessSetup from "@/components/BusinessSetup";
import Branding from "@/components/Branding";
import Portfolio from "@/components/Portfolio";
import Marketing from "@/components/Marketing";
import GooglePresence from "@/components/GooglePresence";
import Support from "@/components/Support";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Packages from "@/components/Packages";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pb-16 md:pb-0">
        <Hero />
        <Services />
        <Statement />
        <BusinessSetup />
        <Branding />
        <Portfolio />
        <Marketing />
        <GooglePresence />
        <Support />
        <WhyUs />
        <Process />
        <Packages />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
