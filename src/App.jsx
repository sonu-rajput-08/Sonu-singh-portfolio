import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";

function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);

  return (
    <div className="bg-[#cccdcf] text-[#1b1d21] min-h-screen">
      <Navbar onOpenCV={() => setIsCVOpen(true)} />
      <main>
        <Hero onOpenCV={() => setIsCVOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer onOpenCV={() => setIsCVOpen(true)} />
      <ResumeModal isOpen={isCVOpen} onClose={() => setIsCVOpen(false)} />
    </div>
  );
}

export default App;
