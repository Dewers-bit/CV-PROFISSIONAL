import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AIExperience from './components/AIExperience';
import Stats from './components/Stats';
import Objectives from './components/Objectives';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <AIExperience />
        <Projects />
        <Stats />
        <Objectives />
      </main>
      <Contact />
    </div>
  );
};

export default App;