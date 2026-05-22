import { useState, useEffect } from 'react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const meetings = [
  { day: 0, time: '9:00 AM', name: 'Sarah Chen', company: 'Vercel', duration: 30, color: 'bg-fern text-white' },
  { day: 1, time: '11:00 AM', name: 'Marcus Liu', company: 'Linear', duration: 20, color: 'bg-walnut text-white' },
  { day: 2, time: '2:30 PM', name: 'Priya Sharma', company: 'Figma', duration: 30, color: 'bg-fern-dark text-white' },
  { day: 3, time: '10:00 AM', name: 'Booking...', company: '', duration: 20, color: 'bg-sand border border-dashed border-sand-dark text-walnut/50 animate-pulse' },
  { day: 4, time: '3:00 PM', name: 'James Park', company: 'Notion', duration: 30, color: 'bg-walnut-light text-white' },
];

export default function CalendarSimulator() {
  const [notif, setNotif] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setNotif(true);
      setTimeout(() => setNotif(false), 2500);
    }, 4000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="bg-white rounded-[28px] border border-sand/40 shadow-[0_20px_60px_rgba(34,24,17,0.08)] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-sand/30 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-earth-deep">May 2026</h3>
          <p className="text-[11px] font-mono text-walnut/40 mt-0.5">Calendar synced</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-fern/10 border border-fern/20 rounded-xl px-3 py-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-fern animate-pulse" />
            <span className="text-xs font-bold text-fern-dark">AI Booking</span>
          </div>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="px-4 py-4">
        {/* Day headers */}
        <div className="grid grid-cols-5 gap-2 mb-2">
          {days.map((d, i) => (
            <div key={i} className="text-center">
              <span className="text-[10px] font-bold text-walnut/40 uppercase tracking-wider">{d}</span>
            </div>
          ))}
        </div>

        {/* Meeting slots */}
        <div className="grid grid-cols-5 gap-2 min-h-[140px]">
          {days.map((_, dayIdx) => {
            const dayMeetings = meetings.filter(m => m.day === dayIdx);
            return (
              <div key={dayIdx} className="flex flex-col gap-1.5">
                {dayMeetings.length === 0 ? (
                  <div className="h-16 rounded-xl border border-dashed border-sand/40 bg-sand-light/20" />
                ) : (
                  dayMeetings.map((m, mi) => (
                    <div
                      key={mi}
                      className={`rounded-xl px-2 py-2 ${m.color} transition-all duration-300`}
                      style={{ minHeight: `${m.duration * 2}px` }}
                    >
                      <p className="text-[10px] font-bold leading-tight truncate">{m.name}</p>
                      {m.company && (
                        <p className="text-[9px] opacity-70 truncate">{m.company}</p>
                      )}
                      <p className="text-[9px] opacity-60 mt-1 font-mono">{m.time}</p>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Notification toast */}
      <div className={`mx-4 mb-4 transition-all duration-500 ${notif ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
        <div className="bg-earth-deep rounded-xl px-4 py-3 flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-fern flex items-center justify-center flex-shrink-0">
            <svg viewBox="0 0 24 24" fill="white" width="13" height="13"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-earth-cream text-[11px] font-bold">New meeting booked!</p>
            <p className="text-earth-cream/50 text-[10px] font-mono truncate">Sarah Chen · Vercel · Mon 9:00 AM</p>
          </div>
          <span className="text-fern-light text-[10px] font-mono">just now</span>
        </div>
      </div>
    </div>
  );
}
