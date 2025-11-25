import React from 'react';
import { SOCIAL_STATS, EDUCATION } from '../constants';
import Section from './Section';
import { GraduationCap, Users, Award } from 'lucide-react';

const Stats: React.FC = () => {
  return (
    <Section id="stats" isDarker={false}>
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        
        {/* Education Column */}
        <div className="flex-1">
            <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="text-emerald-400" size={32} />
                <h3 className="text-2xl font-bold text-white">Formação Académica</h3>
            </div>
            
            <div className="space-y-8 pl-4 border-l-2 border-slate-800">
                {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="relative pl-8">
                        <span className="absolute left-[-21px] top-1 w-4 h-4 bg-slate-900 border-2 border-emerald-500 rounded-full"></span>
                        <h4 className="text-lg font-bold text-white">{edu.course}</h4>
                        <p className="text-emerald-400 text-sm mb-2">{edu.institution} | {edu.year}</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{edu.details}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Social Proof Column */}
        <div className="flex-1">
             <div className="flex items-center gap-3 mb-8">
                <Award className="text-blue-400" size={32} />
                <h3 className="text-2xl font-bold text-white">Impacto Digital</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {SOCIAL_STATS.map((stat, idx) => (
                    <div key={idx} className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700 text-center shadow-lg">
                        <Users className="mx-auto text-blue-400 mb-4" size={24} />
                        <div className="text-3xl md:text-4xl font-extrabold text-white mb-2">{stat.value}</div>
                        <div className="text-xs md:text-sm font-bold text-slate-300 uppercase tracking-wider mb-2">{stat.label}</div>
                        <p className="text-xs text-slate-500 px-2">{stat.description}</p>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </Section>
  );
};

export default Stats;