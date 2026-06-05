import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Studio from "@/components/Studio";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Arya Studio — Luxury Interior Design, Ahmedabad",
  description:
    "Arya Studio crafts bespoke interior environments for discerning clients in Ahmedabad. Residential and commercial interiors where every detail is inevitable.",
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        {/* Skip-to-content anchor target */}
        <Hero />
        <Services />
        <Studio />
        <Portfolio />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
