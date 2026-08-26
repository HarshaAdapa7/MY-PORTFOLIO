import CanvasBackground3D from "./components/CanvasBackground3D";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GithubRepos from "./components/GithubRepos";
import Achievements from "./components/Achievements";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Roadmap from "./components/Roadmap";
import ResumeSection from "./components/ResumeSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <div className="app-container">
      {/* 3D AI Neural Background Canvas */}
      <CanvasBackground3D />

      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Custom Mouse Cursor Effect */}
      <CustomCursor />

      {/* Header & Navigation */}
      <Navbar />

      {/* Main Content Sections in Recruiter-First Order */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GithubRepos />
        <Achievements />
        <Experience />
        <Education />
        <Roadmap />
        <ResumeSection />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Scroll To Top Action */}
      <ScrollToTop />
    </div>
  );
}
