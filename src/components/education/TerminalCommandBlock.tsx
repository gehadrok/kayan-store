import React, { useState } from 'react';
import { Copy, Check, Terminal, AlertTriangle } from 'lucide-react';
import { LinuxCommand } from '../../types/education.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';

interface TerminalCommandBlockProps {
  command: LinuxCommand;
}

export const TerminalCommandBlock: React.FC<TerminalCommandBlockProps> = ({ command }) => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(command.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 text-slate-100 shadow-md">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono ms-2">
            <Terminal className="h-3.5 w-3.5 text-sky-400" />
            <span>kali@kayan-lab:~</span>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white focus:outline-none"
          title={t('edu.copyCommand')}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">{t('edu.copied')}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>{t('edu.copyCommand')}</span>
            </>
          )}
        </button>
      </div>

      {/* Terminal Command Line */}
      <div className="p-4 font-mono text-sm leading-relaxed overflow-x-auto text-start">
        <div className="flex items-baseline gap-2 text-sky-400">
          <span className="select-none text-emerald-400">$</span>
          <span className="text-slate-100 font-semibold select-all">{command.command}</span>
        </div>

        {command.example && (
          <div className="mt-2 text-xs text-slate-400">
            <span className="text-slate-500 select-none"># Example: </span>
            <span className="text-slate-300">{command.example}</span>
          </div>
        )}
      </div>

      {/* Explanation Footer */}
      <div className="border-t border-slate-800/80 bg-slate-900/60 px-4 py-3 text-xs text-start">
        <p className="text-slate-300 leading-normal">
          {lang === 'ar' ? command.descriptionAr : command.descriptionEn}
        </p>

        {command.safetyNote && (
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-amber-400">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span>{command.safetyNote}</span>
          </div>
        )}
      </div>
    </div>
  );
};
