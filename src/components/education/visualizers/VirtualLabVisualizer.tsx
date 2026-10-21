import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { Laptop, Server, Shield, Wifi, WifiOff, Play, CheckCircle2, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';

export const VirtualLabVisualizer: React.FC = () => {
  const { lang, dir } = useLanguage();
  const [networkMode, setNetworkMode] = useState<'host-only' | 'nat'>('host-only');
  const [pingActive, setPingActive] = useState(false);
  const [pingLog, setPingLog] = useState<string[]>([]);
  const [packetProgress, setPacketProgress] = useState<number | null>(null);

  const handleSendPing = () => {
    if (pingActive) return;
    setPingActive(true);
    setPacketProgress(0);
    setPingLog([
      'root@kali:~# ping -c 3 192.168.56.20',
      'PING 192.168.56.20 (192.168.56.20) 56(84) bytes of data.'
    ]);

    // Animate packet progress
    let step = 0;
    const interval = setInterval(() => {
      step += 25;
      setPacketProgress(step);
      if (step === 50) {
        setPingLog(prev => [...prev, '64 bytes from 192.168.56.20: icmp_seq=1 ttl=64 time=0.45 ms']);
      }
      if (step === 75) {
        setPingLog(prev => [...prev, '64 bytes from 192.168.56.20: icmp_seq=2 ttl=64 time=0.38 ms']);
      }
      if (step >= 100) {
        clearInterval(interval);
        setPingLog(prev => [
          ...prev,
          '--- 192.168.56.20 ping statistics ---',
          '2 packets transmitted, 2 received, 0% packet loss, time 1002ms',
          '✅ نجح الاتصال المعزول عبر محول Host-Only دون تسرب للإنترنت.'
        ]);
        setPingActive(false);
        setPacketProgress(null);
      }
    }, 400);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Laptop className="h-4 w-4" />
            </span>
            <h3 className="font-bold text-sm sm:text-base text-white">
              {lang === 'ar' ? 'محاكي شبكة المختبر المعزول في VirtualBox (Host-Only Lab)' : 'VirtualBox Isolated Lab Network Simulator'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' 
              ? 'شاهد كيف يتم عزل الآلات الافتراضية داخل نطاق 192.168.56.x مع منع الحزم من الوصول للشبكة الحقيقية' 
              : 'Observe VM isolation within 192.168.56.x subnet preventing packet leakage to real networks'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800 self-start sm:self-auto text-xs">
          <button
            type="button"
            onClick={() => setNetworkMode('host-only')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              networkMode === 'host-only' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'وضع Host-Only (معزول وآمن)' : 'Host-Only (Isolated & Safe)'}
          </button>
          <button
            type="button"
            onClick={() => setNetworkMode('nat')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              networkMode === 'nat' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            {lang === 'ar' ? 'وضع NAT (متصل بالإنترنت)' : 'NAT (Internet Connected)'}
          </button>
        </div>
      </div>

      {/* Network Topology Visualizer */}
      <div className="relative rounded-xl border border-slate-800 bg-slate-900/90 p-6 overflow-hidden">
        {/* Animated External Barrier for Host-Only */}
        {networkMode === 'host-only' ? (
          <div className="mb-4 flex items-center justify-between p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-xs">
            <span className="flex items-center gap-2 font-semibold">
              <Shield className="h-4 w-4 text-emerald-400" />
              <span>{lang === 'ar' ? 'جدار العزل النشط: محول Host-Only يمنع تماماً خروج حزم الفحص للإنترنت' : 'Isolation Active: Host-Only adapter blocks external outbound traffic'}</span>
            </span>
            <span className="flex items-center gap-1 font-mono text-[11px] text-emerald-400">
              <WifiOff className="h-3.5 w-3.5" />
              <span>Air-Gapped</span>
            </span>
          </div>
        ) : (
          <div className="mb-4 flex items-center justify-between p-2.5 rounded-lg bg-amber-950/40 border border-amber-800/40 text-amber-300 text-xs">
            <span className="flex items-center gap-2 font-semibold">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <span>{lang === 'ar' ? 'تنبيه: وضع NAT يسمح للآلة بالاتصال بالإنترنت الخارجي' : 'Notice: NAT mode routes traffic via host to the internet'}</span>
            </span>
            <span className="flex items-center gap-1 font-mono text-[11px] text-amber-400">
              <Wifi className="h-3.5 w-3.5" />
              <span>Online</span>
            </span>
          </div>
        )}

        {/* The 3 Topology Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-center relative py-4">
          {/* Node 1: Kali Linux Attacker VM */}
          <div className="rounded-xl border border-sky-500/30 bg-slate-950 p-4 space-y-2 relative shadow-lg">
            <div className="h-10 w-10 mx-auto rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/40">
              <Laptop className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-xs text-white">Kali Linux 2026.x (المهاجم)</h4>
            <div className="font-mono text-[11px] text-sky-400 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-900/60">
              IP: 192.168.56.10
            </div>
            <p className="text-[10px] text-slate-400">نظام التشغيل ومحطة الفحص</p>
          </div>

          {/* Node 2: VirtualBox Host-Only Switch */}
          <div className="rounded-xl border border-teal-500/30 bg-slate-950 p-4 space-y-2 relative shadow-lg">
            <div className="h-10 w-10 mx-auto rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/40">
              <Server className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-xs text-white">Virtual Switch (vboxnet0)</h4>
            <div className="font-mono text-[11px] text-teal-400 bg-teal-950/60 px-2 py-0.5 rounded border border-teal-900/60">
              Gateway: 192.168.56.1
            </div>
            <p className="text-[10px] text-slate-400">محول الشبكة الافتراضي المعزول</p>

            {/* Moving packet visualization */}
            {packetProgress !== null && (
              <div className="absolute -top-3 inset-x-0 flex items-center justify-center">
                <span className="h-4 w-4 rounded-full bg-teal-400 animate-ping" />
              </div>
            )}
          </div>

          {/* Node 3: Target Vulnerable Machine */}
          <div className="rounded-xl border border-rose-500/30 bg-slate-950 p-4 space-y-2 relative shadow-lg">
            <div className="h-10 w-10 mx-auto rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/40">
              <Server className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-xs text-white">Metasploitable / DVWA (الهدف)</h4>
            <div className="font-mono text-[11px] text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-900/60">
              IP: 192.168.56.20
            </div>
            <p className="text-[10px] text-slate-400">آلة التدريب المحلية المصرح بها</p>
          </div>
        </div>

        {/* Action Button: Send ICMP Ping */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleSendPing}
            disabled={pingActive}
            className="flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 py-2.5 px-6 text-xs font-bold text-white transition-colors shadow-md"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{pingActive ? 'جاري إرسال حزم الاختبار...' : 'إرسال حزمة تجريبية (Ping 192.168.56.20)'}</span>
          </button>
        </div>
      </div>

      {/* Terminal Live Output Console */}
      {pingLog.length > 0 && (
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-start space-y-1">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-2 text-slate-400 text-[11px]">
            <span>مخرجات الطرفية في آلة Kali Linux</span>
            <span>icmp_seq · Host-Only Interface</span>
          </div>
          {pingLog.map((line, idx) => (
            <div key={idx} className={line.includes('✅') ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
              {line}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
