{/*__DESIGN_SYSTEM__={"primary":"rose-500","secondary":"zinc-900","radius":"rounded-3xl","shadow":"shadow-2xl","spacing":"generous","font":"Inter","tone":"playful social","darkMode":"media (system preference)","stack":"react+vite+tailwindcss v4"}__*/}
import React from 'react';
import { Github, Linkedin, Globe } from 'lucide-react';
import useTranslation from '../../hooks/useTranslation';
import { AUTHOR } from '../../utils/constants';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800/80 py-8 px-6 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-zinc-500 dark:text-zinc-400">
        <div className="text-sm font-medium">
          {t('builtBy')} <span className="text-zinc-900 dark:text-zinc-100">{AUTHOR.NAME}</span>
        </div>
        
        <div className="flex items-center gap-5">
          <a href={AUTHOR.GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer" aria-label="GitHub">
            <Github className="w-5 h-5" />
          </a>
          <a href={AUTHOR.LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer" aria-label="LinkedIn">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href={AUTHOR.WEBSITE} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer" aria-label="Website">
            <Globe className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}