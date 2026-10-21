import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { Search, Play, Pause, RotateCcw, Filter, Activity, Terminal, Shield } from 'lucide-react';

interface CapturedPacket {
  id: number;
  time: string;
  src: string;
  dst: string;
  proto: 'TCP' | 'HTTP' | 'DNS' | 'ARP';
  len: number;
  info: string;
}

export const PacketSnifferVisualizer: React.FC = () => {
  const { lang } = useLanguage();
  const [capturing, setCapturing] = useState(false);
  const [selectedProtocol, setSelectedProtocol] = useState<'ALL' | 'TCP' | 'HTTP' | 'DNS' | 'ARP'>('ALL');
  const [nmapScanType, setNmapScanType] = useState<'-sS' | '-sV' | '-O'>('-sS');
  const [packets, setPackets] = useState<CapturedPacket[]>([
    { id: 1, time: '0.000', src: '192.168.56.10', dst: '192.168.56.20', proto: 'TCP', len: 64, info: '49152 → 80 [SYN] Seq=0 Win=64240 Len=0 MSS=1460' },
    { id: 2, time: '0.002', src: '192.168.56.20', dst: '192.168.56.10', proto: 'TCP', len: 64, info: '80 → 49152 [SYN, ACK] Seq=0 Ack=1 Win=65160 Len=0' },
    { id: 3, time: '0.003', src: '192.168.56.10', dst: '192.168.56.20', proto: 'TCP', len: 54, info: '49152 → 80 [ACK] Seq=1 Ack=1 Win=64240 Len=0' },
    { id: 4, time: '0.012', src: '192.168.56.10', dst: '192.168.56.1', proto: 'DNS', len: 78, info: 'Standard query 0x1a2b A kayan-local.lab' },
    { id: 5, time: '0.015', src: '192.168.56.1', dst: '192.168.56.10', proto: 'DNS', len: 94, info: 'Standard query response 0x1a2b A 192.168.56.20' },
    { id: 6, time: '0.025', src: '192.168.56.10', dst: '192.168.56.20', proto: 'HTTP', len: 215, info: 'GET /robots.txt HTTP/1.1' },
    { id: 7, time: '0.030', src: '192.168.56.20', dst: '192.168.56.10', proto: 'HTTP', len: 380, info: 'HTTP/1.1 200 OK (text/plain)' }
  ]);

  // Live packet stream simulation
  useEffect(() => {
    let timer: any;
    if (capturing) {
      timer = setInterval(() => {
        setPackets(prev => {
          const nextId = prev.length + 1;
          const randomProtos: ('TCP' | 'HTTP' | 'DNS' | 'ARP')[] = ['TCP', 'HTTP', 'DNS', 'ARP'];
          const chosenProto = randomProtos[Math.floor(Math.random() * randomProtos.length)];
          const ports = [22, 80, 443, 3306, 53];
          const port = ports[Math.floor(Math.random() * ports.length)];
          const newTime = (parseFloat(prev[prev.length - 1]?.time || '0') + 0.018).toFixed(3);

          let info = '';
          if (chosenProto === 'TCP') {
            info = `49${Math.floor(Math.random() * 800) + 100} → ${port} [SYN] Seq=${Math.floor(Math.random() * 9000)}`;
          } else if (chosenProto === 'HTTP') {
            info = `GET /api/status HTTP/1.1 (Host: 192.168.56.20)`;
          } else if (chosenProto === 'DNS') {
            info = `Standard query 0x${Math.random().toString(16).substring(2, 6)} PTR 192.168.56.20.in-addr.arpa`;
          } else {
            info = `Who has 192.168.56.20? Tell 192.168.56.10`;
          }

          const newP: CapturedPacket = {
            id: nextId,
            time: newTime,
            src: Math.random() > 0.4 ? '192.168.56.10' : '192.168.56.20',
            dst: Math.random() > 0.4 ? '192.168.56.20' : '192.168.56.10',
            proto: chosenProto,
            len: Math.floor(Math.random() * 300) + 54,
            info
          };

          return [...prev.slice(-30), newP];
        });
      }, 900);
    }
    return () => clearInterval(timer);
  }, [capturing]);

  const filteredPackets = selectedProtocol === 'ALL'
    ? packets
    : packets.filter(p => p.proto === selectedProtocol);

  const getProtoColor = (proto: string) => {
    switch (proto) {
      case 'TCP': return 'bg-emerald-950/40 text-emerald-300 border-emerald-800/50';
      case 'HTTP': return 'bg-cyan-950/40 text-cyan-300 border-cyan-800/50';
      case 'DNS': return 'bg-sky-950/40 text-sky-300 border-sky-800/50';
      case 'ARP': return 'bg-amber-950/40 text-amber-300 border-amber-800/50';
      default: return 'bg-slate-900 text-slate-300 border-slate-800';
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-white shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Search className="h-4 w-4" />
            </span>
            <h3 className="font-bold text-sm sm:text-base text-white">
              {lang === 'ar' ? 'محلل تدفق الحزم الحي واستطلاع Nmap & Wireshark' : 'Wireshark Packet Stream & Nmap Recon Simulator'}
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {lang === 'ar' 
              ? 'التقاط حزم البيانات المارة على واجهة eth0 وفحص البصمة الأمنية للخدمات وتحليل البروتوكولات' 
              : 'Inspect live packet captures, analyze protocol handshakes, and verify Nmap stealth scans'}
          </p>
        </div>

        {/* Capture Stream Toggle */}
        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <button
            type="button"
            onClick={() => setCapturing(!capturing)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold transition-all shadow-sm ${
              capturing ? 'bg-rose-600 hover:bg-rose-500 text-white' : 'bg-sky-600 hover:bg-sky-500 text-white'
            }`}
          >
            {capturing ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            <span>{capturing ? 'إيقاف الالتقاط' : 'بدء الالتقاط الحي (Wireshark)'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPackets(packets.slice(0, 4))}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="مسح الحزم"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Protocol Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-400 font-semibold">{lang === 'ar' ? 'تصفية البروتوكول:' : 'Display Filter:'}</span>
        </div>

        <div className="flex items-center gap-1.5">
          {(['ALL', 'TCP', 'HTTP', 'DNS', 'ARP'] as const).map(p => (
            <button
              key={p}
              type="button"
              onClick={() => setSelectedProtocol(p)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                selectedProtocol === p 
                  ? 'bg-sky-600 text-white font-bold' 
                  : 'bg-slate-950 text-slate-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Wireshark Packet Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden font-mono text-xs">
        <div className="grid grid-cols-12 gap-2 px-3 py-2 bg-slate-900 border-b border-slate-800 text-[11px] font-bold text-slate-400 text-start">
          <div className="col-span-1">No.</div>
          <div className="col-span-2">Time</div>
          <div className="col-span-2">Source</div>
          <div className="col-span-2">Destination</div>
          <div className="col-span-1">Protocol</div>
          <div className="col-span-4">Info</div>
        </div>

        <div className="max-h-60 overflow-y-auto divide-y divide-slate-900 text-start">
          {filteredPackets.map((p) => (
            <div 
              key={p.id}
              className={`grid grid-cols-12 gap-2 px-3 py-2 items-center text-[11px] transition-colors border-s-2 ${getProtoColor(p.proto)}`}
            >
              <div className="col-span-1 font-bold opacity-80">{p.id}</div>
              <div className="col-span-2 opacity-80">{p.time}</div>
              <div className="col-span-2 truncate">{p.src}</div>
              <div className="col-span-2 truncate">{p.dst}</div>
              <div className="col-span-1 font-bold">{p.proto}</div>
              <div className="col-span-4 truncate text-slate-200">{p.info}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Nmap Command Quick Grounding */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-start">
          <Terminal className="h-4 w-4 text-emerald-400 shrink-0" />
          <span className="font-mono text-slate-300">
            $ nmap -sS -p 22,80,443,3306 -T4 192.168.56.20
          </span>
        </div>
        <span className="text-[11px] text-sky-400 bg-sky-950/60 px-2.5 py-1 rounded-md border border-sky-800/60">
          SYN Stealth Scan (فحص خفي غير مكتمل)
        </span>
      </div>
    </div>
  );
};
