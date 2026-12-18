import { useState } from "react";
import CanvasBackground3D from "./components/CanvasBackground3D";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import GithubRepos from "./components/GithubRepos";
import Education from "./components/Education";
import Roadmap from "./components/Roadmap";
import ResumeSection from "./components/ResumeSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CustomCursor from "./components/CustomCursor";
import AIAssistant from "./components/AIAssistant";

export default function App() {
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div className="app-container">
      {/* 3D AI Neural Background Canvas */}
      <CanvasBackground3D />

      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Custom Mouse Cursor Effect */}
      <CustomCursor />

      {/* Header & Navigation */}
      <Navbar onOpenAI={() => setAiOpen(true)} />

      {/* Modernized Recruiter & Client Structure */}
      <main>
        <Hero onOpenAI={() => setAiOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <GithubRepos />
        <Education />
        <Roadmap />
        <ResumeSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive AI Copilot for Clients & Reviewers */}
      <AIAssistant isOpen={aiOpen} setIsOpen={setAiOpen} />

      {/* Floating Scroll To Top Action */}
      <ScrollToTop />
    </div>
  );
}
