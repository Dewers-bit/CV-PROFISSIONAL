import React from 'react';
import Section from './Section';
import { PROJECTS } from '../constants';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <Section 
      id="projects" 
      title="Projectos Relevantes" 
      subtitle="Exemplos práticos de aplicação de conhecimento técnico e criatividade para resolver problemas reais."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {PROJECTS.map((project, idx) => (
          <div key={idx} className="bg-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-emerald-900/20 transition-all duration-300 border border-slate-700 flex flex-col">
            <div className="p-6 md:p-8 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                  ${project.type === 'AI' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 
                    project.type === 'Academic' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 
                    'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                  {project.type}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-slate-300 mb-6 leading-relaxed text-sm md:text-base">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.technologies.map((tech, tIdx) => (
                  <span key={tIdx} className="text-xs md:text-sm text-slate-400 bg-slate-900 px-3 py-1 rounded-md border border-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            {/* Visual footer for card */}
            <div className="h-2 w-full bg-gradient-to-r from-emerald-500 to-blue-500"></div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;