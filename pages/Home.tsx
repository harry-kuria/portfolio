import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TechMarquee from '../components/TechMarquee';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import About from '../components/About';
import Contact from '../components/Contact';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-purple-500/20 selection:text-purple-900 font-sans">
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>

      <footer className="py-10 border-t border-slate-200/80 bg-white text-center">
        <p className="text-slate-500 text-xs tracking-wide">
          Harrison Thiong'o Kuria © {new Date().getFullYear()} · Mobile (Flutter &amp; Kotlin) &amp; Go Backend Engineering
        </p>
      </footer>
    </div>
  );
};

export default Home;
