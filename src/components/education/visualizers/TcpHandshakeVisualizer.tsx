import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { Globe, Laptop, Server, Play, Pause, RotateCcw, ArrowRight, ArrowLeft, CheckCircle2, Info } from 'lucide-react';

export const TcpHandshakeVisualizer: React.FC = () => {
  const { lang, dir } = useLanguage();
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);

  const stepsData = [
    {
      id: 0,
      titleAr: 'الحالة المبدئية: لا يوجد اتصال (CLOSED / LISTEN)',
      titleEn: 'Initial State: Disconnected (CLOSED / LISTEN)',
      clientState: 'CLOSED',
      serverState: 'LISTEN (Port 80/443)',
      descAr: 'العميل (Kali Linux) يريد إنشاء اتصال موثوق مع الخادم. الخادم يستمع على المنفذ وينتظر طلبات الربط.',
      descEn: 'Client wants to establish a connection. Server is in LISTEN state on port 80/443.',
      packet: null
    },
    {
      id: 1,
      titleAr: 'الخطوة 1: إرسال حزمة المزامنة (SYN)',
      titleEn: 'Step 1: Sending SYN Packet (Synchronize)',
      clientState: 'SYN_SENT',
      serverState: 'LISTEN',
      descAr: 'العميل يرسل حزمة TCP براية SYN مفعلة ورقم تسلسل عشوائي (ISN) وليكن Seq=1000 للإشارة إلى رغبته في بدء جلسة.',
      descEn: 'Client sends a TCP packet with SYN flag enabled and an Initial Sequence Number (Seq=1000).',
      packet: {
        from: 'client',
        to: 'server',
        flags: 'SYN = 1, ACK = 0',
        seq: '1000',
        ack: '0',
        label: 'SYN (Seq=1000)'
      }
    },
    {
      id: 2,
      titleAr: 'الخطوة 2: الرد بحزمة المزامنة والإقرار (SYN-ACK)',
      titleEn: 'Step 2: Responding with SYN-ACK Packet',
      clientState: 'SYN_SENT',
      serverState: 'SYN_RCVD',
      descAr: 'الخادم يقر باستلام حزمة العميل (Ack=1001) ويرسل رقم تسلسله الخاص (Seq=5000) مع تفعيل رايتي SYN و ACK معاً.',
      descEn: 'Server acknowledges the client packet (Ack=1001) and sends its own sequence number (Seq=5000) with SYN and ACK flags.',
      packet: {
        from: 'server',
        to: 'client',
        flags: 'SYN = 1, ACK = 1',
        seq: '5000',
        ack: '1001',
        label: 'SYN-ACK (Seq=5000, Ack=1001)'
      }
    },
    {
      id: 3,
      titleAr: 'الخطوة 3: الإقرار النهائي وتأكيد الجلسة (ACK)',
      titleEn: 'Step 3: Final Acknowledgment (ACK)',
      clientState: 'ESTABLISHED',
      serverState: 'ESTABLISHED',
      descAr: 'العميل يقر باستلام حزمة الخادم (Ack=5001). الآن اكتملت المصافحة الثلاثية وأصبحت القناة جاهزة لنقل بيانات HTTP أو TLS بأمان تام.',
      descEn: 'Client sends final ACK confirming server sequence (Ack=5001). Connection is now ESTABLISHED for data transfer.',
      packet: {
        from: 'client',
        to: 'server',
        flags: 'SYN = 0, ACK = 1',
        seq: '1001',
        ack: '5001',
        label: 'ACK (Seq=1001, Ack=5001)'
      }
    }
  ];

  // Auto-play timer
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setTimeout(() => {
        setStep(prev => {
          if (prev >= 3) {
            setIsPlaying(false);
            return 3;
          }
          return prev + 1;
        });
      }, 2500 / speed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step, speed]);

  const current = stepsData[step];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Globe className="h-4 w-4" />
            </span>
            <h3 className="font-bold text-sm sm:text-base text-white">
              {lang === 'ar' ? 'محاكي مصافحة TCP الثلاثية (TCP 3-Way Handshake)' : 'Interactive TCP 3-Way Handshake Simulator'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' 
              ? 'تتبع تدفق حزم الشبكة خطوة بخطوة وفهم كيفية تأسيس الاتصال وتغير حالات المقابس في أنظمة Linux' 
              : 'Step-by-step interactive packet flow visualizing TCP sequence numbers, flags, and connection states'}
          </p>
        </div>

        {/* Stepper Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <button
            type="button"
            onClick={() => setStep(prev => Math.max(0, prev - 1))}
            disabled={step === 0}
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 transition-colors"
          >
            {lang === 'ar' ? 'السابق' : 'Prev'}
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 font-bold text-white transition-colors shadow-sm"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            <span>{isPlaying ? 'إيقاف' : 'تشغيل'}</span>
          </button>

          <button
            type="button"
            onClick={() => setStep(prev => Math.min(3, prev + 1))}
            disabled={step === 3}
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white disabled:opacity-40 transition-colors"
          >
            {lang === 'ar' ? 'التالي' : 'Next'}
          </button>

          <button
            type="button"
            onClick={() => { setStep(0); setIsPlaying(false); }}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
            title="إعادة التعيين"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Handshake Canvas / Wire Animation */}
      <div className="relative rounded-xl border border-slate-800 bg-slate-900/95 p-6 overflow-hidden">
        {/* Connection States Bar */}
        <div className="flex items-center justify-between text-xs mb-8">
          <div className="space-y-1 text-start">
            <span className="text-slate-400 font-semibold block">حالة العميل (Kali Linux):</span>
            <span className={`inline-block px-2.5 py-1 rounded font-mono font-bold text-xs ${
              current.clientState === 'ESTABLISHED' 
                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                : 'bg-sky-950 text-sky-400 border border-sky-800'
            }`}>
              {current.clientState}
            </span>
          </div>

          <div className="text-center">
            <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
              {lang === 'ar' ? `المرحلة ${step} من 3` : `Step ${step} of 3`}
            </span>
          </div>

          <div className="space-y-1 text-end">
            <span className="text-slate-400 font-semibold block">حالة الخادم (Target Web Server):</span>
            <span className={`inline-block px-2.5 py-1 rounded font-mono font-bold text-xs ${
              current.serverState === 'ESTABLISHED' 
                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                : 'bg-teal-950 text-teal-400 border border-teal-800'
            }`}>
              {current.serverState}
            </span>
          </div>
        </div>

        {/* Wire & Moving Packet Graphic */}
        <div className="relative flex items-center justify-between py-8 px-4 sm:px-12">
          {/* Client Node */}
          <div className="flex flex-col items-center gap-2 z-10">
            <div className={`h-16 w-16 rounded-2xl flex items-center justify-center transition-all ${
              step >= 1 ? 'bg-sky-500/20 border-2 border-sky-400 ring-4 ring-sky-500/20' : 'bg-slate-950 border border-slate-700'
            }`}>
              <Laptop className="h-8 w-8 text-sky-400" />
            </div>
            <span className="text-xs font-bold text-white">Client (192.168.56.10)</span>
            <span className="text-[10px] text-slate-400 font-mono">Port: 49152 (Dynamic)</span>
          </div>

          {/* Wire Line */}
          <div className="absolute inset-x-20 sm:inset-x-32 top-1/2 -translate-y-1/2 h-1 bg-slate-800">
            {/* Animated Packet traversing */}
            {current.packet && (
              <div 
                className={`absolute top-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-700 ${
                  current.packet.from === 'client' 
                    ? 'end-4 sm:end-12 animate-pulse' 
                    : 'start-4 sm:start-12 animate-pulse'
                }`}
              >
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-500 text-slate-950 text-xs font-bold shadow-lg shadow-sky-500/50">
                  <span>✉️</span>
                  <span>{current.packet.label}</span>
                </div>
              </div>
            )}
          </div>

          {/* Server Node */}
          <div className="flex flex-col items-center gap-2 z-10">
            <div className={`h-16 w-16 rounded-2xl flex items-center justify-center transition-all ${
              step === 3 
                ? 'bg-emerald-500/20 border-2 border-emerald-400 ring-4 ring-emerald-500/20' 
                : step >= 2 
                  ? 'bg-teal-500/20 border-2 border-teal-400' 
                  : 'bg-slate-950 border border-slate-700'
            }`}>
              <Server className="h-8 w-8 text-teal-400" />
            </div>
            <span className="text-xs font-bold text-white">Server (192.168.56.20)</span>
            <span className="text-[10px] text-slate-400 font-mono">Port: 80 / 443 (HTTP/S)</span>
          </div>
        </div>

        {/* Step Explanation Text */}
        <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-start space-y-2">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-sky-400 shrink-0" />
            <h4 className="font-bold text-xs sm:text-sm text-white">{current.titleAr}</h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed ps-6">
            {current.descAr}
          </p>
        </div>
      </div>

      {/* Packet Inspector Card */}
      {current.packet && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 font-mono text-xs text-start space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 text-slate-400 text-[11px]">
            <span>TCP Packet Header Details (Wireshark Stream View)</span>
            <span>Protocol: TCP (Transmission Control Protocol)</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-slate-200 text-xs">
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">TCP Flags:</span>
              <span className="font-bold text-sky-400">{current.packet.flags}</span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Sequence Number:</span>
              <span className="font-bold text-teal-400">Seq = {current.packet.seq}</span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Acknowledgment Number:</span>
              <span className="font-bold text-amber-400">Ack = {current.packet.ack}</span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 block">Wireshark Filter:</span>
              <span className="font-bold text-emerald-400">tcp.flags.syn == 1</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
