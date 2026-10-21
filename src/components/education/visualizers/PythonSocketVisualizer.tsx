import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { Code, Play, RefreshCw, CheckCircle2, XCircle, Terminal, Cpu, Clock } from 'lucide-react';

interface PortItem {
  port: number;
  service: string;
  isOpen: boolean;
  state?: 'scanning' | 'open' | 'closed';
  latency?: number;
}

export const PythonSocketVisualizer: React.FC = () => {
  const { lang } = useLanguage();
  const [isScanning, setIsScanning] = useState(false);
  const [activeCodeLine, setActiveCodeLine] = useState<number>(0);
  const [ports, setPorts] = useState<PortItem[]>([
    { port: 21, service: 'FTP', isOpen: false },
    { port: 22, service: 'SSH (OpenSSH 8.9)', isOpen: true },
    { port: 80, service: 'HTTP (Apache 2.4)', isOpen: true },
    { port: 443, service: 'HTTPS (TLS v1.3)', isOpen: true },
    { port: 3306, service: 'MySQL Database', isOpen: false },
    { port: 8080, service: 'HTTP-Proxy / Dev', isOpen: false }
  ]);

  const pythonCodeLines = [
    'import socket',
    'target_host = "192.168.56.20"',
    'ports = [21, 22, 80, 443, 3306, 8080]',
    'for port in ports:',
    '    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)',
    '    s.settimeout(0.3) # تجنب الانتظار الطويل',
    '    res = s.connect_ex((target_host, port))',
    '    if res == 0:',
    '        print(f"[+] Port {port}: OPEN")',
    '    s.close()'
  ];

  const handleStartScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setActiveCodeLine(4);

    // Reset port states
    setPorts(prev => prev.map(p => ({ ...p, state: 'scanning', latency: undefined })));

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < ports.length) {
        setActiveCodeLine(6);
        const idx = currentIdx;
        setPorts(prev => prev.map((p, i) => {
          if (i === idx) {
            return {
              ...p,
              state: p.isOpen ? 'open' : 'closed',
              latency: p.isOpen ? Math.floor(Math.random() * 8) + 2 : undefined
            };
          }
          return p;
        }));
        currentIdx++;
      } else {
        clearInterval(interval);
        setActiveCodeLine(9);
        setIsScanning(false);
      }
    }, 600);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Code className="h-4 w-4" />
            </span>
            <h3 className="font-bold text-sm sm:text-base text-white">
              {lang === 'ar' ? 'محاكي فحص المنافذ وبرمجة المقابس (Python Socket Scanner)' : 'Python Socket Network Scanner Simulator'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' 
              ? 'شاهد تنفيذ سكريبت بايثون في الوقت الفعلي وكيف يتصل بالمنافذ ويكتشف الخدمات المفتوحة' 
              : 'Execute Python 3 socket automation code line-by-line against target ports with live feedback'}
          </p>
        </div>

        {/* Scan Action Button */}
        <button
          type="button"
          onClick={handleStartScan}
          disabled={isScanning}
          className="flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 py-2 px-5 text-xs font-bold text-white transition-colors shadow-md self-start sm:self-auto"
        >
          {isScanning ? (
            <>
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              <span>جاري الفحص بالأتمتة...</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>تشغيل سكريبت بايثون (Scan)</span>
            </>
          )}
        </button>
      </div>

      {/* Dual Pane: Python Code on Left, Live Scanner Table on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Python Code Editor Window */}
        <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-slate-900/95 overflow-hidden text-start font-mono text-xs">
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800 text-slate-400 text-[11px]">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500 inline-block" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 inline-block" />
              <span className="font-semibold text-slate-200 ms-1">port_scanner.py</span>
            </span>
            <span className="text-teal-400">Python 3.12</span>
          </div>

          <div className="p-4 space-y-1">
            {pythonCodeLines.map((line, idx) => (
              <div 
                key={idx}
                className={`flex items-center gap-3 px-2 py-0.5 rounded transition-colors ${
                  activeCodeLine === idx 
                    ? 'bg-teal-500/20 text-teal-300 font-bold border-s-2 border-teal-400' 
                    : 'text-slate-300'
                }`}
              >
                <span className="text-slate-600 select-none text-[10px] w-4 text-end">{idx + 1}</span>
                <span className="whitespace-pre">{line}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Ports Discovery Table */}
        <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-slate-900/95 p-4 text-start space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-teal-400" />
              <span>مخرجات استطلاع الهدف (192.168.56.20)</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono">TCP Connect Scan</span>
          </div>

          <div className="space-y-2">
            {ports.map((p) => (
              <div 
                key={p.port}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-800 bg-slate-950 text-xs transition-colors hover:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-slate-200 w-12">
                    {p.port}/tcp
                  </span>
                  <span className="text-slate-400 text-[11px] font-mono">
                    {p.service}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px]">
                  {p.state === 'scanning' ? (
                    <span className="flex items-center gap-1 text-sky-400">
                      <RefreshCw className="h-3 w-3 animate-spin" />
                      <span>Probing...</span>
                    </span>
                  ) : p.state === 'open' ? (
                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800 text-emerald-400 font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>OPEN ({p.latency}ms)</span>
                    </span>
                  ) : p.state === 'closed' ? (
                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-900 text-slate-500">
                      <XCircle className="h-3.5 w-3.5" />
                      <span>CLOSED</span>
                    </span>
                  ) : (
                    <span className="text-slate-600">جاهز للفحص</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
