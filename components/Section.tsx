import React, { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  isDarker?: boolean;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = "", isDarker = false }) => {
  return (
    <section 
      id={id} 
      className={`py-12 md:py-24 px-4 md:px-8 lg:px-24 transition-colors duration-300 ${isDarker ? 'bg-slate-950' : 'bg-slate-900'} ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className="mb-10 md:mb-16">
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative inline-block">
                {title}
                <span className="absolute bottom-0 left-0 w-1/3 h-1 bg-emerald-500 rounded-full"></span>
              </h2>
            )}
            {subtitle && (
              <p className="text-slate-400 text-base md:text-xl max-w-2xl mt-4 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;