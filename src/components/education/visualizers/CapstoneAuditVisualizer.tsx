import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { Award, Shield, CheckCircle2, AlertCircle, RefreshCw, Check, FileText, QrCode } from 'lucide-react';

export const CapstoneAuditVisualizer: React.FC = () => {
  const { lang } = useLanguage();
  const [items, setItems] = useState([
    { id: 1, title: 'عزل شبكة المختبر (Host-Only Network)', completed: true, points: 20 },
    { id: 2, title: 'تعطيل الخدمات غير المشفرة والخطرة (Telnet / SMB)', completed: true, points: 20 },
    { id: 3, title: 'ضبط أذونات الملفات ومنع الصلاحيات الخطرة (No 777)', completed: true, points: 20 },
    { id: 4, title: 'تفعيل جدار الحماية وقاعدة الحظر الافتراضي (UFW Default Deny)', completed: false, points: 20 },
    { id: 5, title: 'توثيق تقرير التدقيق الأمني وخطة المعالجة (Remediation Report)', completed: false, points: 20 }
  ]);
  const [runningAutoAudit, setRunningAutoAudit] = useState(false);

  const totalScore = items.filter(i => i.completed).reduce((acc, curr) => acc + curr.points, 0);

  const toggleItem = (id: number) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  const handleRunAutoAudit = () => {
    setRunningAutoAudit(true);
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < items.length) {
        const id = items[currentIdx].id;
        setItems(prev => prev.map(item => item.id === id ? { ...item, completed: true } : item));
        currentIdx++;
      } else {
        clearInterval(interval);
        setRunningAutoAudit(false);
      }
    }, 400);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Award className="h-4 w-4" />
            </span>
            <h3 className="font-bold text-sm sm:text-base text-white">
              {lang === 'ar' ? 'محاكي التدقيق الأمني الختامي وجاهزية الشهادة (Capstone Audit)' : 'Capstone Security Audit & Certification Simulator'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' 
              ? 'تحقق من اكتمال معايير تقوية وحماية المختبر الافتراضي للوصول لنسبة 100% وإصدار الشهادة الرقمية المعتمدة' 
              : 'Audit lab hardening criteria, eliminate vulnerabilities, and verify digital certificate issuance readiness'}
          </p>
        </div>

        {/* Auto Audit Button */}
        <button
          type="button"
          onClick={handleRunAutoAudit}
          disabled={runningAutoAudit || totalScore === 100}
          className="flex items-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-50 py-2 px-5 text-xs font-bold text-white transition-colors shadow-md self-start sm:self-auto"
        >
          {runningAutoAudit ? (
            <>
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              <span>جاري التدقيق الآلي...</span>
            </>
          ) : (
            <>
              <Shield className="h-3.5 w-3.5" />
              <span>{totalScore === 100 ? 'اكتمل التدقيق 100%' : 'فحص الجاهزية الشامل'}</span>
            </>
          )}
        </button>
      </div>

      {/* Audit Score Meter */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-300">درجة الجاهزية والامتثال الأمني (Audit Score):</span>
          <span className={`font-mono text-base font-bold tabular-nums ${totalScore === 100 ? 'text-emerald-400' : 'text-amber-400'}`}>
            {totalScore}%
          </span>
        </div>

        <div className="h-2.5 w-full rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${
              totalScore === 100 
                ? 'bg-gradient-to-r from-emerald-500 to-teal-400' 
                : 'bg-gradient-to-r from-amber-500 to-sky-400'
            }`}
            style={{ width: `${totalScore}%` }}
          />
        </div>
      </div>

      {/* Checklist and Certificate Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Checklist */}
        <div className="lg:col-span-7 space-y-2 text-start">
          <span className="text-xs font-bold text-slate-300 block mb-2">قائمة تدقيق وتقوية الأنظمة:</span>
          {items.map((item) => (
            <div 
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                item.completed
                  ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-200'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2.5 text-xs">
                <div className={`h-5 w-5 rounded-md flex items-center justify-center ${
                  item.completed ? 'bg-emerald-600 text-white' : 'border border-slate-600'
                }`}>
                  {item.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </div>
                <span className="font-medium">{item.title}</span>
              </div>
              <span className="font-mono text-[11px] opacity-70">+{item.points}%</span>
            </div>
          ))}
        </div>

        {/* Certificate Ready Preview */}
        <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between text-center relative overflow-hidden">
          <div className="space-y-3">
            <div className="h-16 w-16 mx-auto rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
              <Award className="h-8 w-8 text-amber-400" />
            </div>

            <div>
              <h4 className="font-bold text-sm text-white">الشهادة المهنية المعتمدة</h4>
              <p className="text-[11px] text-slate-400 mt-1">
                Kayan Certified Security Practitioner (KCSP)
              </p>
            </div>

            {totalScore === 100 ? (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs space-y-1 animate-in zoom-in">
                <span className="font-bold flex items-center justify-center gap-1">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>مبارك! اكتملت متطلبات الشهادة بنجاح</span>
                </span>
                <p className="text-[10px] text-emerald-200/80 font-mono">
                  Code: KAYAN-SEC-VERIFIED · QR Ready
                </p>
              </div>
            ) : (
              <p className="text-xs text-slate-400 bg-slate-950 p-3 rounded-lg border border-slate-800">
                أكمل كافة عناصر التدقيق الأمني بالأعلى للوصول لنسبة 100% وفتح الشهادة الرقمية.
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500 font-mono">
            Kayan Academy · Verified Credential
          </div>
        </div>
      </div>
    </div>
  );
};
