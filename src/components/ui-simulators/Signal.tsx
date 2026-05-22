import { useState, useEffect } from 'react';

const leads = [
  { company: 'Vercel Inc.', role: 'Head of Sales', signal: 'Raised Series B', score: 94 },
  { company: 'Linear App', role: 'VP Engineering', signal: 'Hiring rapidly', score: 89 },
  { company: 'Loom', role: 'Director RevOps', signal: 'New funding', score: 87 },
  { company: 'Figma', role: 'CRO', signal: 'Product launch', score: 82 },
  { company: 'Notion HQ', role: 'Head of GTM', signal: 'ICP match', score: 79 },
];

export default function SignalSimulator() {
  const [active, setActive] = useState(0);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanning(true);
      setTimeout(() => {
        setActive(prev => (prev + 1) % leads.length);
        setScanning(false);
      }, 500);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-[28px] border border-sand/40 shadow-[0_20px_60px_rgba(34,24,17,0.08)] overflow-hidden">
      {/* Header */}
      <div className="bg-earth-deep px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-fern animate-pulse" />
          <span className="text-xs font-bold text-earth-cream/70 tracking-widest uppercase font-mono">Signal Scanner</span>
        </div>
        <div className={`text-xs font-mono px-2.5 py-1 rounded-full transition-colors duration-300 ${
          scanning ? 'bg-fern/20 text-fern-light' : 'bg-walnut/30 text-earth-cream/40'
        }`}>
          {scanning ? '⟳ Scanning...' : '● Live'}
        </div>
      </div>

      {/* Leads */}
      <div className="divide-y divide-sand/30">
        {leads.map((lead, i) => (
          <div
            key={i}
            className={`px-5 py-3.5 flex items-center gap-3 transition-all duration-300 ${
              i === active ? 'bg-fern-mist border-l-2 border-l-fern' : 'bg-white border-l-2 border-l-transparent'
            }`}
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all duration-300 ${
              i === active ? 'bg-fern text-white shadow-sm' : 'bg-sand-light text-walnut/50'
            }`}>
              {lead.company[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-sm font-bold truncate transition-colors ${i === active ? 'text-earth-deep' : 'text-walnut/60'}`}>
                  {lead.company}
                </span>
                <div className={`flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full transition-all ${
                  i === active ? 'bg-fern text-white' : 'bg-sand-light text-walnut/40'
                }`}>
                  {lead.score}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-xs font-medium truncate transition-colors ${i === active ? 'text-walnut/60' : 'text-walnut/30'}`}>
                  {lead.role}
                </span>
                <span className="text-walnut/20">·</span>
                <span className={`text-xs font-semibold transition-colors ${i === active ? 'text-fern-dark' : 'text-walnut/20'}`}>
                  {lead.signal}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 bg-sand-light/50 flex justify-between items-center">
        <span className="text-xs font-mono text-walnut/40">Scanning 14,320 companies</span>
        <div className="flex gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-fern/30 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
