import { 
  Code, 
  Database, 
  Brain, 
  Palette, 
  TrendingUp, 
  FileSpreadsheet,
  Cpu,
  Globe,
  MonitorPlay,
  Layout
} from 'lucide-react';
import { SkillCategory, Project, Certification, SocialStat } from './types';

export const PROFILE = {
  name: "Dewers Matari",
  title: "Estudante de Engenharia Informática & Especialista em IA",
  location: "Viana – Vila, Luanda, Angola",
  email: "dewersmatari@gmail.com",
  phone: "+244 936 964 366",
  about: "Estudante do Instituto Superior Técnico de Angola (ISTA) com uma visão focada na inovação tecnológica. Combino sólidos conhecimentos em engenharia de software com o poder emergente da Inteligência Artificial Generativa para criar soluções que transformam dados em resultados. Minha paixão reside na interseção entre desenvolvimento técnico rigoroso e criatividade digital estratégica."
};

export const OBJECTIVES = [
  "Liderar o desenvolvimento de soluções tecnológicas integradas com Inteligência Artificial em Angola.",
  "Aplicar conhecimentos avançados de Engenharia Informática para otimizar processos académicos e corporativos.",
  "Expandir a fronteira do Marketing Digital através de ferramentas de automação e criação de conteúdo via IA.",
  "Desenvolver sistemas robustos e escaláveis que impactem positivamente a comunidade local e global."
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Desenvolvimento Web & Software",
    skills: [
      { name: "HTML5 & CSS3", icon: Globe },
      { name: "JavaScript (ES6+)", icon: Code },
      { name: "Python", icon: Code },
      { name: "SQL Server", icon: Database },
      { name: "React / Tailwind", icon: Layout }
    ]
  },
  {
    title: "Inteligência Artificial (Avançado)",
    skills: [
      { name: "Google AI Studio", icon: Brain },
      { name: "Veo 3 (Video Gen)", icon: MonitorPlay },
      { name: "Sora 2", icon: MonitorPlay },
      { name: "Grok", icon: Cpu },
      { name: "Automação de Criação", icon: Brain }
    ]
  },
  {
    title: "Design & Criatividade",
    skills: [
      { name: "Figma (Prototipagem)", icon: Palette },
      { name: "Canva (Design Visual)", icon: Palette },
      { name: "Edição de Vídeo", icon: MonitorPlay }
    ]
  },
  {
    title: "Marketing & Gestão",
    skills: [
      { name: "Gestão de Redes Sociais", icon: TrendingUp },
      { name: "Estratégia Digital", icon: TrendingUp },
      { name: "Excel & PowerPoint", icon: FileSpreadsheet }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Sistemas de Gestão Académica",
    description: "Desenvolvimento integral de dois sistemas robustos para gestão faculdade, utilizando Python para lógica de backend e SQL Server para integridade e persistência de dados. Foco em otimização de consultas e segurança da informação.",
    technologies: ["Python", "SQL Server", "Tkinter", "Data Analytics"],
    type: "Academic"
  },
  {
    title: "Produção Comercial com IA",
    description: "Criação de vídeos comerciais de alta fidelidade utilizando ferramentas generativas como Veo 3 e Sora 2. O projeto envolveu desde a engenharia de prompt até a pós-produção e edição final.",
    technologies: ["Veo 3", "Sora 2", "Edição de Vídeo", "Scripting"],
    type: "AI"
  },
  {
    title: "Websites Gerados por IA",
    description: "Implementação de landing pages e sites institucionais acelerados por ferramentas de IA do Google AI Studio, reduzindo o tempo de desenvolvimento em 60% e mantendo alta qualidade de código.",
    technologies: ["Google AI Studio", "HTML/CSS", "JavaScript"],
    type: "Web"
  },
  {
    title: "Gestão de Múltiplas Comunidades",
    description: "Administração estratégica de ecossistema digital com mais de 5 páginas ativas, aplicando técnicas de growth hacking e análise de métricas de engajamento.",
    technologies: ["Meta Business Suite", "Analytics", "Content Strategy"],
    type: "Marketing"
  }
];

export const EDUCATION: Certification[] = [
  {
    institution: "Instituto Superior Técnico de Angola (ISTA)",
    course: "Licenciatura em Engenharia Informática",
    details: "Em curso. Foco em algoritmos, estruturas de dados e engenharia de software.",
    year: "Presente"
  },
  {
    institution: "CIFITEL (Centro de Formação do ITEL)",
    course: "Marketing Digital",
    details: "Formação especializada em estratégias de mercado, SEO e gestão de tráfego.",
    year: "Concluído"
  }
];

export const SOCIAL_STATS: SocialStat[] = [
  {
    label: "Seguidores Totais",
    value: "5.290+",
    description: "Audiência engajada através de múltiplas plataformas."
  },
  {
    label: "Páginas Geridas",
    value: "5",
    description: "Administração simultânea com consistência de conteúdo."
  }
];