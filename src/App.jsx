import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Certificates from "./components/Certifications/Certificates";
import Achievements from "./components/Achievements/Achievements";
import Profiles from "./components/Profiles/Profiles";
import Contact from "./components/contact/Contact";

function App() {
  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      <Navbar />

       <main>
        <Hero />

        <About />

        <Skills />

        <Projects/>

        <Education />

        <Certificates/>

        <Achievements />

        <Profiles/>

        <Contact />
      </main>
    </div>
  );
}

export default App;