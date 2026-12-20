import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Workflow from "@/components/Workflow";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Backdrop from "@/components/Backdrop";

export default function Home() {
  return (
    <>
      <Backdrop />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Workflow />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
