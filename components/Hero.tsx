import React from 'react';
import { PROFILE } from '../constants';
import { Download, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-900 overflow-hidden pt-24 pb-12 md:pt-20 md:pb-0">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 z-10 text-center md:text-left flex flex-col md:flex-row items-center gap-12 md:gap-16">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs md:text-sm font-medium mb-2">
            Engenharia Informática & Inovação Digital
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
            Olá, eu sou <br />
            <span className="gradient-text">{PROFILE.name}</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-slate-300 font-light">
            {PROFILE.title}
          </h2>
          
          <p className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed mx-auto md:mx-0">
            {PROFILE.about}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start w-full sm:w-auto">
            <a 
              href="#contact" 
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg transition-all shadow-lg shadow-emerald-500/20 transform hover:-translate-y-1 text-center"
            >
              Contactar Agora
            </a>
            <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg border border-slate-700 transition-all flex items-center justify-center gap-2">
              <Download size={18} />
              Baixar CV
            </button>
          </div>
        </div>
        
        {/* Abstract Visual Representation */}
        <div className="flex-1 w-full max-w-sm md:max-w-full relative group mt-8 md:mt-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-2xl rotate-6 opacity-20 group-hover:rotate-12 transition-transform duration-500"></div>
            <div className="relative bg-slate-800 border border-slate-700 p-6 md:p-8 rounded-2xl shadow-2xl backdrop-blur-sm text-left">
                <div className="space-y-3 md:space-y-4 font-mono text-xs md:text-sm text-slate-300 overflow-x-auto">
                    <div className="flex items-center gap-2 text-emerald-400 mb-4">
                        <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500"></span>
                        <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500"></span>
                        <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500"></span>
                    </div>
                    <p><span className="text-purple-400">const</span> developer = <span className="text-blue-400">{`{`}</span></p>
                    <p className="pl-4">name: <span className="text-green-400">'{PROFILE.name}'</span>,</p>
                    <p className="pl-4">location: <span className="text-green-400">'{PROFILE.location.split(',')[0]}'</span>,</p>
                    <p className="pl-4">skills: [<span className="text-green-400">'Python'</span>, <span className="text-green-400">'React'</span>, <span className="text-green-400">'IA'</span>],</p>
                    <p className="pl-4">focus: <span className="text-green-400">'Building the Future'</span></p>
                    <p className="text-blue-400">{`}`};</p>
                </div>
            </div>
        </div>
      </div>

      <a href="#skills" className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-slate-500 hover:text-white transition-colors animate-bounce hidden md:block">
        <ChevronDown size={32} />
      </a>
    </div>
  );
};

export default Hero;