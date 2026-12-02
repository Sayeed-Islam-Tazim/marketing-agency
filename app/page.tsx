import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import ValueProposition from "@/components/sections/ValueProposition";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-[#101828]">
      <Header />

      <Hero />
      <ValueProposition />
      <About />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <Contact />

      <Footer />
    </main>
  );
}
