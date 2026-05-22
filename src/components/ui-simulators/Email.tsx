import { useState, useEffect } from 'react';

const thread = [
  {
    from: 'Alex Monroe',
    subject: 'Re: Scaling your outbound at Loom',
    preview: 'This is exactly what we\'ve been looking for. Can you share a case study for SaaS companies at our stage?',
    time: '10:14 AM',
    badge: 'Interested',
    badgeColor: 'bg-fern text-white',
    avatar: 'AM',
  },
  {
    from: 'AI Reply',
    subject: 'Sent: Case study + calendar link',
    preview: 'Hi Alex — here\'s a relevant case study for SaaS at your stage. Here\'s a link to book 20 min: cal.ly/truncate/alex...',
    time: '10:15 AM',
    badge: 'Auto-sent',
    badgeColor: 'bg-walnut/10 text-walnut',
    avatar: '🤖',
    isAI: true,
  },
];

// Dashboard metrics (placeholder — actual performance depends on ICP and market conditions)

export default function EmailSimulator() {
  const [activeThread, setActiveThread] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setTyping(true);
      setTimeout(() => setTyping(false), 1200);
    }, 3500);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="bg-white rounded-[28px] border border-sand/40 shadow-[0_20px_60px_rgba(34,24,17,0.08)] overflow-hidden">
      {/* Gmail-style top bar */}
      <div className="bg-earth-deep px-5 py-3.5 flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg bg-fern flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="white" width="14" height="14"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
        </div>
        <div>
          <p className="text-earth-cream/90 text-xs font-bold">AI Reply Inbox</p>
          <p className="text-earth-cream/40 text-[10px] font-mono">3 threads awaiting review</p>
        </div>
        <div className="ml-auto">
          <span className="text-earth-cream/30 text-[9px] font-mono">Dashboard</span>
        </div>
      </div>

      {/* Thread list */}
      <div className="divide-y divide-sand/30">
        {thread.map((t, i) => (
          <button
            key={i}
            onClick={() => setActiveThread(i)}
            className={`w-full text-left px-5 py-3.5 flex gap-3 transition-all duration-200 ${
              activeThread === i ? 'bg-fern-mist' : 'bg-white hover:bg-sand-light/40'
            }`}
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
              t.isAI ? 'bg-sand-light text-lg' : 'bg-walnut text-white'
            }`}>
              {t.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className={`text-xs font-bold truncate ${activeThread === i ? 'text-earth-deep' : 'text-walnut/70'}`}>{t.from}</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-mono text-walnut/30">{t.time}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${t.badgeColor}`}>{t.badge}</span>
                </div>
              </div>
              <p className="text-[10px] font-semibold text-walnut/50 truncate">{t.subject}</p>
              <p className="text-[10px] text-walnut/40 truncate mt-0.5">{t.preview}</p>
            </div>
          </button>
        ))}
      </div>

      {/* AI compose bar */}
      <div className="px-5 py-3.5 bg-sand-light/40 border-t border-sand/30">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-fern animate-pulse flex-shrink-0" />
          <div className="flex-1 bg-white rounded-xl px-3 py-2 border border-sand/40 text-[11px] font-mono text-walnut/50">
            {typing ? (
              <span className="flex items-center gap-1">
                AI composing contextual reply
                <span className="animate-blink font-bold text-fern">|</span>
              </span>
            ) : (
              'AI monitoring for new replies...'
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
