import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import FeaturedWork from "@/components/sections/FeaturedWork";  
import WhatIBuild from "@/components/sections/Build";
import Contact from "@/components/sections/Contact";
import Journey from "@/components/sections/Journey";
import Footer from "@/components/layout/Footer"

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        
        <Hero />
        <FeaturedWork />
        <WhatIBuild />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}