import React from 'react';
import Section from './Section';
import { SKILL_CATEGORIES } from '../constants';

const Skills: React.FC = () => {
  return (
    <Section 
      id="skills" 
      title="Competências Técnicas" 
      subtitle="Um conjunto diversificado de habilidades que abrange engenharia de software clássica, design moderno e as mais recentes tecnologias de IA."
      isDarker={true}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILL_CATEGORIES.map((category, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-emerald-500/50 transition-colors duration-300 group">
            <h3 className="text-xl font-bold text-white mb-6 pb-2 border-b border-slate-800 group-hover:border-emerald-500/30 transition-colors">
              {category.title}
            </h3>
            <ul className="space-y-4">
              {category.skills.map((skill, sIdx) => {
                const Icon = skill.icon;
                return (
                  <li key={sIdx} className="flex items-center text-slate-300 gap-3">
                    {Icon && <Icon className="w-5 h-5 text-emerald-400" />}
                    <span>{skill.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;