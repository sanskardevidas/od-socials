import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import Career from "@/components/Careers";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page(){
  return (
    <>
      <Navbar />
      <main>
        <Hero />       {/* 1. Welcome */}
        <Services />   {/* 2. Services */}
        <Brands />     {/* 3. Brands */}
        <Career />     {/* 4. Career */}
        <Contact />    {/* 5. Contact */}
      </main>
      <Footer />      {/* 6. Footer */}
    </>
  );
}
