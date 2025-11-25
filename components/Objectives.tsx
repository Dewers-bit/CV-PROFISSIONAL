import React from 'react';
import Section from './Section';
import { OBJECTIVES } from '../constants';
import { Target } from 'lucide-react';

const Objectives: React.FC = () => {
  return (
    <Section id="objectives" isDarker={true}>
      <div className="bg-slate-800 rounded-2xl p-6 md:p-12 border border-slate-700">
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
            <div className="bg-emerald-500/10 p-4 rounded-full self-center md:self-start">
                <Target className="text-emerald-400 w-10 h-10 md:w-12 md:h-12" />
            </div>
            <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6 text-center md:text-left">Objetivos Profissionais</h3>
                <ul className="space-y-4">
                    {OBJECTIVES.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-4">
                            <span className="mt-2.5 w-1.5 h-1.5 md:w-2 md:h-2 bg-emerald-500 rounded-full flex-shrink-0"></span>
                            <p className="text-slate-300 text-base md:text-lg leading-relaxed">{obj}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      </div>
    </Section>
  );
};

export default Objectives;