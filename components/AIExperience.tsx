import React from 'react';
import Section from './Section';
import { Sparkles, Zap, Globe, Video } from 'lucide-react';

const AIExperience: React.FC = () => {
  return (
    <Section 
      id="ai-experience" 
      className="relative overflow-hidden" 
      isDarker={true}
      title="Expertise em Inteligência Artificial"
      subtitle="Utilização avançada de ferramentas de ponta para criação de conteúdo, desenvolvimento e automação."
    >
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
            {/* Card 1 */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 p-6 md:p-8 rounded-2xl">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6 text-purple-400">
                    <Video size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Produção de Vídeo (Veo 3 & Sora 2)</h3>
                <p className="text-slate-400 text-sm md:text-base">
                    Criação de comerciais completos e assets visuais dinâmicos. Domínio de prompts complexos para gerar consistência visual e narrativa em vídeos gerados por IA.
                </p>
            </div>

             {/* Card 2 */}
             <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 p-6 md:p-8 rounded-2xl">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6 text-blue-400">
                    <Globe size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Desenvolvimento Web com Google AI</h3>
                <p className="text-slate-400 text-sm md:text-base">
                    Utilização do Google AI Studio para acelerar o desenvolvimento de interfaces, depuração de código e criação de estruturas lógicas complexas para aplicações web.
                </p>
            </div>

             {/* Card 3 */}
             <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 p-6 md:p-8 rounded-2xl">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-6 text-emerald-400">
                    <Zap size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">Assistência Inteligente (Grok)</h3>
                <p className="text-slate-400 text-sm md:text-base">
                    Integração de ferramentas de LLM como Grok para análise de dados, automação de tarefas repetitivas e geração de copy persuasivo para campanhas de marketing.
                </p>
            </div>
        </div>
    </Section>
  );
};

export default AIExperience;