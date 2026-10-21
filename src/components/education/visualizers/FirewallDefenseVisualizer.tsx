import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { Shield, ShieldAlert, CheckCircle2, XCircle, Play, Pause, RefreshCw, Terminal, ArrowRight, ArrowLeft } from 'lucide-react';

interface TrafficPacket {
  id: number;
  port: number;
  service: string;
  sourceIp: string;
  allowed: boolean;
  status: 'traveling' | 'allowed' | 'blocked';
}

export const FirewallDefenseVisualizer: React.FC = () => {
  const { lang, dir } = useLanguage();
  const [isActive, setIsActive] = useState<boolean>(true);
  
  // UFW Rules State
  const [allowSSH, setAllowSSH] = useState<boolean>(true);
  const [allowHTTP, setAllowHTTP] = useState<boolean>(true);
  const [allowHTTPS, setAllowHTTPS] = useState<boolean>(true);
  const [defaultPolicy, setDefaultPolicy] = useState<'deny' | 'allow'>('deny');

  // Stats
  const [stats, setStats] = useState({ total: 0, allowed: 0, blocked: 0 });
  const [currentPacket, setCurrentPacket] = useState<TrafficPacket | null>(null);

  useEffect(() => {
    let timer: any;
    if (isActive) {
      timer = setInterval(() => {
        const potentialPorts = [
          { port: 80, service: 'HTTP Web' },
          { port: 443, service: 'HTTPS Web' },
          { port: 22, service: 'SSH Admin' },
          { port: 23, service: 'Telnet (Unencrypted)' },
          { port: 445, service: 'SMB (WannaCry Vector)' },
          { port: 3389, service: 'RDP Remote' }
        ];

        const chosen = potentialPorts[Math.floor(Math.random() * potentialPorts.length)];
        let willAllow = false;

        if (chosen.port === 22 && allowSSH) willAllow = true;
        else if (chosen.port === 80 && allowHTTP) willAllow = true;
        else if (chosen.port === 443 && allowHTTPS) willAllow = true;
        else if (defaultPolicy === 'allow') willAllow = true;

        const packet: TrafficPacket = {
          id: Date.now(),
          port: chosen.port,
          service: chosen.service,
          sourceIp: `192.168.1.${Math.floor(Math.random() * 200) + 20}`,
          allowed: willAllow,
          status: 'traveling'
        };

        setCurrentPacket(packet);

        // After animation delay, resolve status
        setTimeout(() => {
          setCurrentPacket(prev => prev ? { ...prev, status: willAllow ? 'allowed' : 'blocked' } : null);
          setStats(prev => ({
            total: prev.total + 1,
            allowed: prev.allowed + (willAllow ? 1 : 0),
            blocked: prev.blocked + (willAllow ? 0 : 1)
          }));
        }, 500);

      }, 1500);
    }
    return () => clearInterval(timer);
  }, [isActive, allowSSH, allowHTTP, allowHTTPS, defaultPolicy]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Shield className="h-4 w-4" />
            </span>
            <h3 className="font-bold text-sm sm:text-base text-white">
              {lang === 'ar' ? 'محاكي درع جدار الحماية (Linux UFW Firewall Simulator)' : 'Linux UFW Firewall Defense Simulator'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' 
              ? 'شاهد في الوقت الفعلي كيف تصطدم حزم البيانات بالجدار الناري؛ تمر الحزم الآمنة وتُحظر التهديدات تلقائياً' 
              : 'Interactive packet filtering demonstrating UFW default-deny policies, allowed services, and blocked attacks'}
          </p>
        </div>

        {/* Stream Toggle */}
        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <button
            type="button"
            onClick={() => setIsActive(!isActive)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition-all shadow-sm ${
              isActive ? 'bg-slate-800 text-slate-200' : 'bg-emerald-600 text-white'
            }`}
          >
            {isActive ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            <span>{isActive ? 'إيقاف حركة المرور' : 'تشغيل تدفق الحزم'}</span>
          </button>
        </div>
      </div>

      {/* Firewall Visual Stage Canvas */}
      <div className="relative rounded-xl border border-slate-800 bg-slate-900/90 p-6 overflow-hidden min-h-[220px]">
        {/* Visual Pipeline: External Network -> Firewall Shield -> Protected Linux Server */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* External Traffic Source */}
          <div className="md:col-span-3 text-start space-y-2 p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 block">مصدر الحزم (Untrusted Network):</span>
            {currentPacket ? (
              <div className="space-y-1 font-mono text-xs">
                <div className="text-slate-200 truncate">Src: {currentPacket.sourceIp}</div>
                <div className="text-sky-400 font-bold">Dest Port: {currentPacket.port}</div>
                <div className="text-[11px] text-slate-400">{currentPacket.service}</div>
              </div>
            ) : (
              <span className="text-slate-600 text-xs">بانتظار وصول الحزم...</span>
            )}
          </div>

          {/* Firewall Barrier with Live Decision Animation */}
          <div className="md:col-span-6 flex flex-col items-center justify-center py-4 relative">
            <div className="relative flex flex-col items-center">
              {/* Firewall Shield Icon */}
              <div className={`h-20 w-20 rounded-3xl flex items-center justify-center transition-all duration-300 shadow-2xl ${
                currentPacket?.status === 'blocked' 
                  ? 'bg-rose-500/20 border-2 border-rose-500 ring-8 ring-rose-500/20 scale-105' 
                  : currentPacket?.status === 'allowed'
                    ? 'bg-emerald-500/20 border-2 border-emerald-500 ring-8 ring-emerald-500/20'
                    : 'bg-sky-500/20 border-2 border-sky-400'
              }`}>
                {currentPacket?.status === 'blocked' ? (
                  <ShieldAlert className="h-10 w-10 text-rose-400 animate-bounce" />
                ) : (
                  <Shield className="h-10 w-10 text-emerald-400" />
                )}
              </div>

              <span className="mt-2 font-mono text-xs font-bold text-slate-200">
                UFW Firewall Core
              </span>

              {/* Status Decision Tag */}
              {currentPacket && (
                <div className={`mt-2 px-3 py-1 rounded-full text-xs font-bold font-mono shadow-md ${
                  currentPacket.status === 'blocked' 
                    ? 'bg-rose-600 text-white animate-in zoom-in' 
                    : currentPacket.status === 'allowed'
                      ? 'bg-emerald-600 text-white animate-in zoom-in'
                      : 'bg-sky-600 text-white'
                }`}>
                  {currentPacket.status === 'blocked' && `❌ BLOCKED (Port ${currentPacket.port})`}
                  {currentPacket.status === 'allowed' && `✅ ALLOWED (Port ${currentPacket.port})`}
                  {currentPacket.status === 'traveling' && 'INSPECTING...'}
                </div>
              )}
            </div>
          </div>

          {/* Protected Internal Linux Host */}
          <div className="md:col-span-3 text-start space-y-2 p-3 rounded-xl bg-slate-950 border border-emerald-900/40">
            <span className="text-[11px] font-bold text-emerald-400 block">النظام المحمي (Hardened Host):</span>
            <div className="space-y-1 font-mono text-xs text-slate-300">
              <div>Host: Kali Linux 2026.x</div>
              <div>IP: 192.168.56.20</div>
              <div className="text-[11px] text-emerald-400/90 font-semibold">Security State: Secure</div>
            </div>
          </div>
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-slate-800/80 text-center text-xs">
          <div>
            <span className="text-slate-400 block text-[11px]">إجمالي الحزم المفحوصة</span>
            <span className="font-mono text-base font-bold text-white">{stats.total}</span>
          </div>
          <div>
            <span className="text-emerald-400 block text-[11px]">الحزم المسموح بها (Passed)</span>
            <span className="font-mono text-base font-bold text-emerald-400">{stats.allowed}</span>
          </div>
          <div>
            <span className="text-rose-400 block text-[11px]">التهديدات المحظورة (Dropped)</span>
            <span className="font-mono text-base font-bold text-rose-400">{stats.blocked}</span>
          </div>
        </div>
      </div>

      {/* Interactive UFW Rules Controls */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 space-y-4 text-start">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-white flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5 text-emerald-400" />
            <span>لوحة التحكم في قواعد جدار الحماية (UFW Configuration)</span>
          </span>
          <span className="text-[10px] text-slate-400 font-mono">Status: active</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700">
            <div>
              <span className="font-bold text-slate-200 block">منفذ 22 (SSH)</span>
              <span className="text-[10px] text-slate-400">الإدارة الآمنة</span>
            </div>
            <input 
              type="checkbox" 
              checked={allowSSH} 
              onChange={(e) => setAllowSSH(e.target.checked)}
              className="h-4 w-4 rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
            />
          </label>

          <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700">
            <div>
              <span className="font-bold text-slate-200 block">منفذ 80 (HTTP)</span>
              <span className="text-[10px] text-slate-400">موقع الويب</span>
            </div>
            <input 
              type="checkbox" 
              checked={allowHTTP} 
              onChange={(e) => setAllowHTTP(e.target.checked)}
              className="h-4 w-4 rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
            />
          </label>

          <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700">
            <div>
              <span className="font-bold text-slate-200 block">منفذ 443 (HTTPS)</span>
              <span className="text-[10px] text-slate-400">تشفير TLS</span>
            </div>
            <input 
              type="checkbox" 
              checked={allowHTTPS} 
              onChange={(e) => setAllowHTTPS(e.target.checked)}
              className="h-4 w-4 rounded border-slate-700 text-emerald-600 focus:ring-emerald-500"
            />
          </label>

          <div className="flex flex-col justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <span className="font-bold text-slate-200 text-[11px]">السياسة الافتراضية (Incoming):</span>
            <div className="flex items-center gap-1 mt-1">
              <button
                type="button"
                onClick={() => setDefaultPolicy('deny')}
                className={`flex-1 py-1 rounded text-[10px] font-bold ${
                  defaultPolicy === 'deny' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                DROP (آمن)
              </button>
              <button
                type="button"
                onClick={() => setDefaultPolicy('allow')}
                className={`flex-1 py-1 rounded text-[10px] font-bold ${
                  defaultPolicy === 'allow' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                ALLOW
              </button>
            </div>
          </div>
        </div>

        {/* Terminal Commands Equivalent */}
        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-400 flex flex-wrap gap-3">
          <span className="text-emerald-400">$ sudo ufw default deny incoming</span>
          <span>$ sudo ufw allow 22/tcp</span>
          <span>$ sudo ufw allow 80,443/tcp</span>
          <span className="text-sky-400">$ sudo ufw enable</span>
        </div>
      </div>
    </div>
  );
};
