import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import SocialBar from "./components/layout/SocialBar";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import ProjectsSection from "./components/sections/ProjectsSection";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <>
      <Navbar />
      <SocialBar />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        <About />
        <Experience />
        <ProjectsSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
