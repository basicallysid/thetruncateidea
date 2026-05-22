import { useState, useEffect } from 'react';

const messages = [
  {
    from: 'You',
    text: 'Hi Sarah, saw Vercel just raised — congrats! We help teams like yours scale outbound without hiring more SDRs. Worth a quick chat?',
    time: '9:02 AM',
    sent: true,
  },
  {
    from: 'Sarah Chen',
    text: 'Hey! That\'s actually very timely. We\'re reviewing our outbound stack. What does the setup look like?',
    time: '11:17 AM',
    sent: false,
  },
  {
    from: 'You',
    text: 'We handle everything — prospecting, outreach, replies. Happy to share examples from similar SaaS companies.',
    time: '11:19 AM',
    sent: true,
  },
  {
    from: 'Sarah Chen',
    text: 'Definitely send that over. Are you free for a 20-min call Thursday?',
    time: '11:45 AM',
    sent: false,
  },
];

export default function LinkedInSimulator() {
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    if (visible >= messages.length) return;
    const timer = setTimeout(() => setVisible(v => v + 1), 1800);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <div className="bg-white rounded-[28px] border border-sand/40 shadow-[0_20px_60px_rgba(34,24,17,0.08)] overflow-hidden">
      {/* LinkedIn nav bar */}
      <div className="bg-[#0A66C2] px-5 py-3 flex items-center gap-3">
        <div className="w-6 h-6 rounded bg-white flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="#0A66C2" width="16" height="16"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        </div>
        <div>
          <p className="text-white text-xs font-bold">Sarah Chen · Head of Sales · Vercel</p>
          <p className="text-white/60 text-[10px]">Connected 2 days ago</p>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-white/50 text-[10px] font-mono">AI Active</span>
        </div>
      </div>

      {/* Messages */}
      <div className="p-4 space-y-3 min-h-[220px] bg-[#F3F2EF]">
        {messages.slice(0, visible).map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.sent ? 'justify-end' : 'justify-start'} animate-count-up`}
          >
            {!msg.sent && (
              <div className="w-8 h-8 rounded-full bg-[#0A66C2] flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 self-end">
                SC
              </div>
            )}
            <div className={`max-w-[78%] ${msg.sent ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
              <div className={`px-3.5 py-2.5 rounded-2xl text-xs font-medium leading-relaxed shadow-sm ${
                msg.sent
                  ? 'bg-[#0A66C2] text-white rounded-br-sm'
                  : 'bg-white text-zinc-800 rounded-bl-sm'
              }`}>
                {msg.text}
              </div>
              <span className="text-[10px] text-zinc-400 font-mono px-1">{msg.time}</span>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {visible < messages.length && messages[visible]?.sent === false && (
          <div className="flex gap-1 items-center pl-10">
            {[0,1,2].map(i => (
              <div key={i} className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />
            ))}
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="px-4 py-3 border-t border-sand/30 bg-white flex items-center gap-2">
        <div className="flex-1 bg-sand-light/60 rounded-xl px-3 py-2 text-xs text-walnut/30 font-medium border border-sand/30">
          AI is composing reply...
        </div>
        <div className="w-8 h-8 rounded-xl bg-fern flex items-center justify-center flex-shrink-0">
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14" stroke="white" strokeWidth="2.5"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></svg>
        </div>
      </div>
    </div>
  );
}
