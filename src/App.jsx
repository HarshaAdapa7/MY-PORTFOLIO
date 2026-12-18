import { useState, useMemo } from "react";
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
  const [autoVoiceNonce, setAutoVoiceNonce] = useState(0);
  const [externalProject, setExternalProject] = useState(null);
  const [externalOpenATS, setExternalOpenATS] = useState(false);

  const actionHandlers = useMemo(
    () => ({
      navigateToSection: (sectionId) => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      },
      openProjectModal: (project) => {
        const projSection = document.getElementById("projects");
        if (projSection) projSection.scrollIntoView({ behavior: "smooth", block: "start" });
        setExternalProject(project);
      },
      openATSResume: () => {
        const resumeSection = document.getElementById("resume");
        if (resumeSection) resumeSection.scrollIntoView({ behavior: "smooth", block: "start" });
        setExternalOpenATS(true);
      },
    }),
    []
  );

  const handleStartVoiceAI = () => {
    setAiOpen(true);
    setAutoVoiceNonce((n) => n + 1);
  };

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
        <Hero onOpenAI={() => setAiOpen(true)} onStartVoiceAI={handleStartVoiceAI} />
        <About />
        <Skills />
        <Experience />
        <Projects
          externalProject={externalProject}
          onClearExternalProject={() => setExternalProject(null)}
        />
        <Achievements />
        <GithubRepos />
        <Education />
        <Roadmap />
        <ResumeSection
          externalOpenATS={externalOpenATS}
          onCloseExternalATS={() => setExternalOpenATS(false)}
        />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Autonomous Voice & RAG Recruiter Agent */}
      <AIAssistant
        isOpen={aiOpen}
        setIsOpen={setAiOpen}
        autoVoiceNonce={autoVoiceNonce}
        actionHandlers={actionHandlers}
      />

      {/* Floating Scroll To Top Action */}
      <ScrollToTop />
    </div>
  );
}
