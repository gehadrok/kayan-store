import React from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';

export const EthicalScopeBanner: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-slate-900/10 p-5 backdrop-blur-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 shadow-sm">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <div className="flex-1 space-y-1.5 text-start">
          <div className="flex items-center gap-2">
            <h4 className="text-base font-bold text-slate-900">
              {t('edu.ethicsNoticeTitle')}
            </h4>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-800 border border-amber-500/30">
              {lang === 'ar' ? 'إلزامي للدارسين' : 'Mandatory Rule'}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            {t('edu.ethicsNoticeText')}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600 font-medium">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              {lang === 'ar' ? 'مختبر محلي معزول (Host-Only)' : 'Isolated Host-Only Lab'}
            </span>
            <span className="flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              {lang === 'ar' ? 'أهداف تدريبية مصرح بها (Metasploitable/DVWA)' : 'Authorized Targets Only'}
            </span>
            <span className="flex items-center gap-1.5 text-slate-600">
              <CheckCircle2 className="h-4 w-4" />
              {lang === 'ar' ? 'لا استهداف للإنترنت العام' : 'No Public Network Probing'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
