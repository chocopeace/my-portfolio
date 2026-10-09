import Navbar from "@/components/layout/Navbar";
import User from "@/components/sections/User";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import ScrollToTop from "@/components/ui/ScrollToTop";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import ScrollReset from "@/components/ui/ScrollReset";

export default function Home() {
  return (
    <main className="pt-20">

      <ScrollToTop />

      <ScrollReset />

      <Navbar />

      <User />

      <About />

      <Skills />

      <Projects />

      <Experience />

      <Contact />

      <Footer />

    </main>
  );
}