import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Instagram } from 'lucide-react';
import { PROFILE } from '../constants';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-950 pt-16 pb-8 px-4 md:px-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-12">
            
            <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-white mb-2">{PROFILE.name}</h2>
                <p className="text-slate-400 max-w-sm text-sm md:text-base">
                    Pronto para colaborar em projetos inovadores de tecnologia e inteligência artificial.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 w-full md:w-auto">
                <a 
                  href={`mailto:${PROFILE.email}`} 
                  className="flex items-center justify-center md:justify-start gap-3 text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer group p-3 md:p-0 rounded-lg bg-slate-900/50 md:bg-transparent border border-slate-800 md:border-none"
                >
                    <Mail size={20} className="group-hover:scale-110 transition-transform flex-shrink-0" />
                    <span className="text-sm md:text-base break-all">{PROFILE.email}</span>
                </a>
                <a 
                  href={`tel:${PROFILE.phone.replace(/\s/g, '')}`} 
                  className="flex items-center justify-center md:justify-start gap-3 text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer group p-3 md:p-0 rounded-lg bg-slate-900/50 md:bg-transparent border border-slate-800 md:border-none"
                >
                    <Phone size={20} className="group-hover:scale-110 transition-transform flex-shrink-0" />
                    <span className="text-sm md:text-base">{PROFILE.phone}</span>
                </a>
                <div className="flex items-center justify-center md:justify-start gap-3 text-slate-300 p-3 md:p-0">
                    <MapPin size={20} className="flex-shrink-0" />
                    <span className="text-sm md:text-base text-center md:text-left">{PROFILE.location}</span>
                </div>
            </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-between items-center border-t border-slate-900 pt-8 gap-6">
            <p className="text-slate-600 text-xs md:text-sm text-center md:text-left">
                &copy; {new Date().getFullYear()} Dewers Matari. Todos os direitos reservados.
            </p>
            
            <div className="flex gap-8 md:gap-6">
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin size={24} /></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github size={24} /></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><Instagram size={24} /></a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;