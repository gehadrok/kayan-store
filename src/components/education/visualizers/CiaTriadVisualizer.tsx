import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { Shield, Lock, CheckCircle2, Server, AlertTriangle, RefreshCw, Key, FileCheck, Activity } from 'lucide-react';

export const CiaTriadVisualizer: React.FC = () => {
  const { lang } = useLanguage();
  const [activePillar, setActivePillar] = useState<'confidentiality' | 'integrity' | 'availability'>('confidentiality');
  const [simulatingAttack, setSimulatingAttack] = useState<string | null>(null);
  const [attackDefended, setAttackDefended] = useState<boolean | null>(null);

  const pillars = {
    confidentiality: {
      titleAr: 'السرية (Confidentiality)',
      titleEn: 'Confidentiality',
      descAr: 'منع الوصول غير المصرح به للبيانات والمعلومات الحساسة عبر التشفير وإدارة الصلاحيات.',
      descEn: 'Preventing unauthorized disclosure of sensitive data via encryption and access controls.',
      icon: <Lock className="h-5 w-5 text-amber-400" />,
      color: 'amber',
      tools: ['AES-256 Encryption', 'RBAC (صلاحيات الوصول)', 'MFA (المصادقة الثنائية)'],
      attack: 'محاولة تسريب بيانات بطاقات الائتمان',
      defense: 'تم تفعيل تشفير AES-256، البيانات مشفرة بالكامل ولا يمكن قراءتها دون المفتاح.'
    },
    integrity: {
      titleAr: 'السلامة والتكامل (Integrity)',
      titleEn: 'Integrity',
      descAr: 'ضمان دقة البيانات وصحتها وعدم التلاعب بها أو تعديلها أثناء التخزين أو النقل.',
      descEn: 'Ensuring data accuracy and preventing unauthorized tampering or modification.',
      icon: <FileCheck className="h-5 w-5 text-emerald-400" />,
      color: 'emerald',
      tools: ['SHA-256 Checksums', 'التوقيعات الرقمية (Digital Signatures)', 'سجلات التدقيق (Audit Logs)'],
      attack: 'محاولة تعديل رصيد مالي في ملف قاعدة البيانات',
      defense: 'فشل فحص بصمة SHA-256! تم رفض الملف المعدل واسترجاع النسخة السليمة فوراً.'
    },
    availability: {
      titleAr: 'التوافر والإتاحة (Availability)',
      titleEn: 'Availability',
      descAr: 'ضمان أن الأنظمة والموارد والخدمات متاحة للمستخدمين المصرح لهم كلما دعت الحاجة.',
      descEn: 'Ensuring authorized users have uninterrupted access to critical systems and services.',
      icon: <Activity className="h-5 w-5 text-sky-400" />,
      color: 'sky',
      tools: ['Load Balancing (موزع الأحمال)', 'DDoS Mitigation', 'النسخ الاحتياطي التلقائي'],
      attack: 'هجوم حجب الخدمة الموزع (DDoS Attack) بـ 100,000 طلب بالثانية',
      defense: 'قام موازن الأحمال وفلتر الترافيك بحظر الحزم الخبيثة، وبقيت الخدمة تعمل بنسبة 100%.'
    }
  };

  const handleRunSimulation = (type: string) => {
    setSimulatingAttack(type);
    setAttackDefended(null);
    setTimeout(() => {
      setAttackDefended(true);
    }, 1200);
  };

  const current = pillars[activePillar];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Shield className="h-4 w-4" />
            </span>
            <h3 className="font-bold text-sm sm:text-base text-white">
              {lang === 'ar' ? 'محاكي ثالوث الحماية والأمان السيبراني (CIA Triad)' : 'Interactive CIA Triad Security Simulator'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' 
              ? 'انقر على أي ركن من أركان الثالوث لاختبار آليات الدفاع ومحاكاة الهجمات الرقمية' 
              : 'Select any pillar to inspect defense mechanisms and simulate cyber attacks'}
          </p>
        </div>

        {/* Pillar Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800 self-start sm:self-auto">
          {(['confidentiality', 'integrity', 'availability'] as const).map(p => (
            <button
              key={p}
              type="button"
              onClick={() => { setActivePillar(p); setSimulatingAttack(null); setAttackDefended(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activePillar === p
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {p === 'confidentiality' ? (lang === 'ar' ? 'السرية' : 'Confidentiality') :
               p === 'integrity' ? (lang === 'ar' ? 'السلامة' : 'Integrity') : 
               (lang === 'ar' ? 'التوافر' : 'Availability')}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Triad Visual Graphic */}
      <div className="relative py-8 flex flex-col items-center justify-center min-h-[220px] bg-radial from-slate-900 to-slate-950 rounded-xl border border-slate-800/80 overflow-hidden">
        {/* Animated Background Shield Pulse */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="h-48 w-48 rounded-full border border-sky-500 animate-ping" />
        </div>

        {/* Triangle Nodes */}
        <div className="relative w-full max-w-sm h-48 flex items-center justify-center">
          {/* Top: Confidentiality */}
          <button
            type="button"
            onClick={() => setActivePillar('confidentiality')}
            className={`absolute top-0 flex flex-col items-center gap-1 transition-all transform hover:scale-110 ${
              activePillar === 'confidentiality' ? 'scale-110' : 'opacity-70'
            }`}
          >
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg transition-all ${
              activePillar === 'confidentiality' 
                ? 'bg-amber-500/20 border-2 border-amber-400 ring-4 ring-amber-500/20' 
                : 'bg-slate-900 border border-slate-700'
            }`}>
              <Lock className="h-6 w-6 text-amber-400" />
            </div>
            <span className="text-[11px] font-bold text-amber-300">
              {lang === 'ar' ? 'السرية C' : 'Confidentiality'}
            </span>
          </button>

          {/* Bottom Left: Integrity */}
          <button
            type="button"
            onClick={() => setActivePillar('integrity')}
            className={`absolute bottom-0 start-6 flex flex-col items-center gap-1 transition-all transform hover:scale-110 ${
              activePillar === 'integrity' ? 'scale-110' : 'opacity-70'
            }`}
          >
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg transition-all ${
              activePillar === 'integrity' 
                ? 'bg-emerald-500/20 border-2 border-emerald-400 ring-4 ring-emerald-500/20' 
                : 'bg-slate-900 border border-slate-700'
            }`}>
              <FileCheck className="h-6 w-6 text-emerald-400" />
            </div>
            <span className="text-[11px] font-bold text-emerald-300">
              {lang === 'ar' ? 'السلامة I' : 'Integrity'}
            </span>
          </button>

          {/* Center Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 384 192">
            <line x1="192" y1="40" x2="100" y2="150" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="192" y1="40" x2="284" y2="150" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="100" y1="150" x2="284" y2="150" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
            
            {/* Active Highlight Line */}
            {activePillar === 'confidentiality' && (
              <circle cx="192" cy="40" r="28" fill="none" stroke="#f59e0b" strokeWidth="1.5" className="animate-pulse" />
            )}
            {activePillar === 'integrity' && (
              <circle cx="100" cy="150" r="28" fill="none" stroke="#10b981" strokeWidth="1.5" className="animate-pulse" />
            )}
            {activePillar === 'availability' && (
              <circle cx="284" cy="150" r="28" fill="none" stroke="#38bdf8" strokeWidth="1.5" className="animate-pulse" />
            )}
          </svg>

          {/* Bottom Right: Availability */}
          <button
            type="button"
            onClick={() => setActivePillar('availability')}
            className={`absolute bottom-0 end-6 flex flex-col items-center gap-1 transition-all transform hover:scale-110 ${
              activePillar === 'availability' ? 'scale-110' : 'opacity-70'
            }`}
          >
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg transition-all ${
              activePillar === 'availability' 
                ? 'bg-sky-500/20 border-2 border-sky-400 ring-4 ring-sky-500/20' 
                : 'bg-slate-900 border border-slate-700'
            }`}>
              <Activity className="h-6 w-6 text-sky-400" />
            </div>
            <span className="text-[11px] font-bold text-sky-300">
              {lang === 'ar' ? 'التوافر A' : 'Availability'}
            </span>
          </button>
        </div>
      </div>

      {/* Selected Pillar Details & Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Explanation & Tech Stack */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3 text-start">
          <div className="flex items-center gap-2">
            {current.icon}
            <h4 className="font-bold text-sm text-white">{current.titleAr}</h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {current.descAr}
          </p>

          <div className="pt-2 border-t border-slate-800/80">
            <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">
              {lang === 'ar' ? 'التقنيات المستخدمة للحماية:' : 'Core Defensive Technologies:'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {current.tools.map((tool, idx) => (
                <span key={idx} className="rounded-md bg-slate-950 border border-slate-800 px-2 py-0.5 text-[11px] text-slate-300 font-mono">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Attack Simulation Drill */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3 text-start flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                <span>{lang === 'ar' ? 'تجربة هجوم واختبار الدفاع:' : 'Attack Simulation Drill:'}</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Simulated Lab</span>
            </div>

            <p className="text-xs text-rose-300 font-medium bg-rose-950/40 border border-rose-900/50 p-2.5 rounded-lg">
              ⚠️ {current.attack}
            </p>

            {simulatingAttack && (
              <div className="mt-3">
                {attackDefended === null ? (
                  <div className="flex items-center gap-2 text-xs text-sky-400 py-2">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>جاري فحص الحزم وتطبيق قواعد الحماية...</span>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-800/60 text-emerald-300 text-xs space-y-1 animate-in fade-in">
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <span>تم صد التهديد بنجاح!</span>
                    </div>
                    <p className="text-[11px] text-emerald-200/90 leading-relaxed">
                      {current.defense}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleRunSimulation(activePillar)}
            className="w-full mt-3 flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-500 py-2 px-4 text-xs font-bold text-white transition-colors shadow-sm"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'تشغيل محاكاة الهجوم وصد الخطر' : 'Run Attack & Defense Simulation'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
