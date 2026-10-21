import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { Terminal, Shield, CheckCircle2, AlertTriangle, Copy, Check, FileText } from 'lucide-react';

export const LinuxPermissionsVisualizer: React.FC = () => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  // Permissions state: [r, w, x]
  const [owner, setOwner] = useState({ r: true, w: true, x: true });
  const [group, setGroup] = useState({ r: true, w: false, x: true });
  const [others, setOthers] = useState({ r: true, w: false, x: true });

  const calcOctal = (perm: { r: boolean; w: boolean; x: boolean }) => {
    return (perm.r ? 4 : 0) + (perm.w ? 2 : 0) + (perm.x ? 1 : 0);
  };

  const ownerOctal = calcOctal(owner);
  const groupOctal = calcOctal(group);
  const othersOctal = calcOctal(others);
  const octalString = `${ownerOctal}${groupOctal}${othersOctal}`;

  const stringRepresentation = `-${owner.r ? 'r' : '-'}${owner.w ? 'w' : '-'}${owner.x ? 'x' : '-'}${group.r ? 'r' : '-'}${group.w ? 'w' : '-'}${group.x ? 'x' : '-'}${others.r ? 'r' : '-'}${others.w ? 'w' : '-'}${others.x ? 'x' : '-'}`;

  const isDangerous = others.w; // World writable
  const isOptimal = (octalString === '755' || octalString === '644' || octalString === '600' || octalString === '400');

  const applyPreset = (preset: string) => {
    if (preset === '755') {
      setOwner({ r: true, w: true, x: true });
      setGroup({ r: true, w: false, x: true });
      setOthers({ r: true, w: false, x: true });
    } else if (preset === '644') {
      setOwner({ r: true, w: true, x: false });
      setGroup({ r: true, w: false, x: false });
      setOthers({ r: true, w: false, x: false });
    } else if (preset === '600') {
      setOwner({ r: true, w: true, x: false });
      setGroup({ r: false, w: false, x: false });
      setOthers({ r: false, w: false, x: false });
    } else if (preset === '400') {
      setOwner({ r: true, w: false, x: false });
      setGroup({ r: false, w: false, x: false });
      setOthers({ r: false, w: false, x: false });
    } else if (preset === '777') {
      setOwner({ r: true, w: true, x: true });
      setGroup({ r: true, w: true, x: true });
      setOthers({ r: true, w: true, x: true });
    }
  };

  const handleCopyCommand = () => {
    navigator.clipboard.writeText(`chmod ${octalString} target_file.sh`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Terminal className="h-4 w-4" />
            </span>
            <h3 className="font-bold text-sm sm:text-base text-white">
              {lang === 'ar' ? 'حاسبة ومحاكي أذونات Linux الرقمية (Chmod Visualizer)' : 'Linux File Permissions & Chmod Calculator'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' 
              ? 'غيّر خيارات القراءة والكتابة والتنفيذ لترى التحويل الثماني ورمز الحماية وفحص الأمان الفوري' 
              : 'Toggle Read, Write, and Execute bits to observe real-time octal calculation and security ratings'}
          </p>
        </div>

        {/* Live Octal Output Badge */}
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl self-start sm:self-auto">
          <span className="text-xs text-slate-400">{lang === 'ar' ? 'الرمز الثماني:' : 'Octal Code:'}</span>
          <span className="font-mono text-xl font-black text-sky-400 tracking-wider">
            {octalString}
          </span>
          <span className="font-mono text-xs text-slate-300 bg-slate-950 px-2 py-1 rounded border border-slate-800">
            {stringRepresentation}
          </span>
        </div>
      </div>

      {/* Permission Toggles Grid (Owner, Group, Others) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Owner / User */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-white">المالك (Owner / User)</span>
            <span className="font-mono text-sm font-bold text-sky-400">{ownerOctal}</span>
          </div>
          <div className="space-y-2 text-xs">
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">قراءة (Read = 4)</span>
              <input 
                type="checkbox" 
                checked={owner.r} 
                onChange={(e) => setOwner({ ...owner, r: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-sky-600 focus:ring-sky-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">كتابة وتعديل (Write = 2)</span>
              <input 
                type="checkbox" 
                checked={owner.w} 
                onChange={(e) => setOwner({ ...owner, w: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-sky-600 focus:ring-sky-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">تنفيذ (Execute = 1)</span>
              <input 
                type="checkbox" 
                checked={owner.x} 
                onChange={(e) => setOwner({ ...owner, x: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-sky-600 focus:ring-sky-500"
              />
            </label>
          </div>
        </div>

        {/* Group */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-white">المجموعة (Group)</span>
            <span className="font-mono text-sm font-bold text-teal-400">{groupOctal}</span>
          </div>
          <div className="space-y-2 text-xs">
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">قراءة (Read = 4)</span>
              <input 
                type="checkbox" 
                checked={group.r} 
                onChange={(e) => setGroup({ ...group, r: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">كتابة وتعديل (Write = 2)</span>
              <input 
                type="checkbox" 
                checked={group.w} 
                onChange={(e) => setGroup({ ...group, w: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">تنفيذ (Execute = 1)</span>
              <input 
                type="checkbox" 
                checked={group.x} 
                onChange={(e) => setGroup({ ...group, x: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-teal-600 focus:ring-teal-500"
              />
            </label>
          </div>
        </div>

        {/* Others / Public */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-white">الآخرون / العامة (Others)</span>
            <span className="font-mono text-sm font-bold text-amber-400">{othersOctal}</span>
          </div>
          <div className="space-y-2 text-xs">
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">قراءة (Read = 4)</span>
              <input 
                type="checkbox" 
                checked={others.r} 
                onChange={(e) => setOthers({ ...others, r: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-amber-600 focus:ring-amber-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">كتابة وتعديل (Write = 2)</span>
              <input 
                type="checkbox" 
                checked={others.w} 
                onChange={(e) => setOthers({ ...others, w: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-amber-600 focus:ring-amber-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer p-1.5 rounded hover:bg-slate-800/60">
              <span className="text-slate-300">تنفيذ (Execute = 1)</span>
              <input 
                type="checkbox" 
                checked={others.x} 
                onChange={(e) => setOthers({ ...others, x: e.target.checked })}
                className="h-4 w-4 rounded border-slate-700 text-amber-600 focus:ring-amber-500"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Security Assessment & Presets */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 space-y-3">
        {/* Security Alert Banner */}
        {isDangerous ? (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-950/50 border border-rose-800/60 text-rose-300 text-xs">
            <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
            <span>
              <strong>تحذير أمني خطير (World-Writable):</strong> تم تمكين إمكانية الكتابة والتعديل للعامة! هذا يتيح لأي مستخدم أو مهاجم استبدال محتوى الملف أو حقن كود خبيث.
            </span>
          </div>
        ) : isOptimal ? (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-950/50 border border-emerald-800/60 text-emerald-300 text-xs">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>
              <strong>توزيع صلاحيات آمن ومثالي:</strong> هذا التكوين يتوافق مع مبدأ الحد الأدنى من الامتيازات (Least Privilege).
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-300 text-xs">
            <span>تكوين مخصص: تأكد من أن منح الصلاحيات مبرر وفقاً لطبيعة الملف وسياق التشغيل.</span>
          </div>
        )}

        {/* Quick Presets Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <span className="text-xs text-slate-400 font-semibold">{lang === 'ar' ? 'إعدادات شائعة:' : 'Common Presets:'}</span>
          {[
            { id: '755', label: 'سكريبت تنفيذي (755)' },
            { id: '644', label: 'ملف عادي / مستند (644)' },
            { id: '600', label: 'سري للمالك فقط (600)' },
            { id: '400', label: 'مفتاح SSH خاص (400)' },
            { id: '777', label: 'خطر: صلاحيات كاملة (777)' },
          ].map(preset => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.id)}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Command Output Generator */}
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="text-emerald-400 font-bold">$</span>
            <span>chmod {octalString} target_file.sh</span>
          </div>
          <button
            type="button"
            onClick={handleCopyCommand}
            className="flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'تم النسخ' : 'نسخ الأمر'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
