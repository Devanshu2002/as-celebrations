import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import Services from "@/components/Services/Services";
import Process from "@/components/Process/Process";
import FeaturedWork from "@/components/FeaturedWork/FeaturedWork";
import Story from "@/components/Story/Story";
import ContactStrip from "@/components/ContactStrip/ContactStrip";
import Footer from "@/components/Footer/Footer";
import MobileCTA from "@/components/MobileCTA/MobileCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <FeaturedWork />
        <Story />
        <ContactStrip />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}