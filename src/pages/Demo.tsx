import { useState, useEffect, useRef } from 'react';
import { Terminal, Activity, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SeoHead from '../components/SeoHead';

import SignalSimulator from '../components/ui-simulators/Signal';
import LinkedInSimulator from '../components/ui-simulators/LinkedIn';
import EmailSimulator from '../components/ui-simulators/Email';
import CalendarSimulator from '../components/ui-simulators/Calendar';

const PROSPECTS = [
  { name: "Sarah Jenkins", role: "VP of Sales", company: "MetricsFlow" },
  { name: "David Chen", role: "Director of Revenue", company: "CloudScale" },
  { name: "Amanda Torres", role: "CMO", company: "DataPulse AI" },
  { name: "James Wilson", role: "Head of Growth", company: "NexusTech" },
  { name: "Elena Rodriguez", role: "VP Marketing", company: "CyberShield" },
];

const STAGES = [
  { id: 'signal', title: "Signal scan & qualification", duration: 4500, component: SignalSimulator },
  { id: 'linkedin', title: "LinkedIn engagement", duration: 4500, component: LinkedInSimulator },
  { id: 'email', title: "Email sequence & reply handling", duration: 5500, component: EmailSimulator },
  { id: 'book', title: "Meeting booked", duration: 4500, component: CalendarSimulator },
];

// Log entries that appear as the agent runs
const LOG_TEMPLATES = [
  (p: typeof PROSPECTS[0]) => `Scanning intent signals for ${p.company}...`,
  (p: typeof PROSPECTS[0]) => `Found hiring signal: ${p.company} posted 3 SDR roles`,
  (p: typeof PROSPECTS[0]) => `Enriched profile: ${p.name} (${p.role})`,
  (p: typeof PROSPECTS[0]) => `LinkedIn: Viewing ${p.name}'s profile`,
  (p: typeof PROSPECTS[0]) => `LinkedIn: Connection request sent to ${p.name}`,
  (p: typeof PROSPECTS[0]) => `Email: Composing personalized sequence for ${p.name}`,
  (p: typeof PROSPECTS[0]) => `Email: Delivered to ${p.name.split(' ')[0].toLowerCase()}@${p.company.toLowerCase().replace(/\s/g, '')}.com`,
  (p: typeof PROSPECTS[0]) => `Reply detected from ${p.name}: "Sure, let's chat"`,
  (p: typeof PROSPECTS[0]) => `Intent classified: HIGH — scheduling meeting`,
  (p: typeof PROSPECTS[0]) => `✓ Meeting booked: ${p.name} — Thursday 2:00 PM`,
];

export default function Demo() {
  const [currentProspectIndex, setCurrentProspectIndex] = useState(0);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [logs, setLogs] = useState<{ text: string; time: string; type: 'info' | 'success' | 'action' }[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);
  const logIndexRef = useRef(0);

  // Auto-advance stages
  useEffect(() => {
    if (currentProspectIndex >= PROSPECTS.length) return;

    const timeout = setTimeout(() => {
      if (currentStageIndex < STAGES.length - 1) {
        setCurrentStageIndex(prev => prev + 1);
      } else {
        setCurrentStageIndex(0);
        setCurrentProspectIndex(prev => prev + 1);
        logIndexRef.current = 0;
      }
    }, STAGES[currentStageIndex]?.duration || 4000);

    return () => clearTimeout(timeout);
  }, [currentStageIndex, currentProspectIndex]);

  // Drip-feed log entries
  useEffect(() => {
    if (currentProspectIndex >= PROSPECTS.length) return;
    const prospect = PROSPECTS[currentProspectIndex];

    // Add 2-3 logs per stage
    const stageLogStart = currentStageIndex * 2 + (currentStageIndex > 1 ? 1 : 0);
    const stageLogEnd = Math.min(stageLogStart + 3, LOG_TEMPLATES.length);

    let delay = 0;
    const timeouts: NodeJS.Timeout[] = [];

    for (let i = stageLogStart; i < stageLogEnd; i++) {
      delay += 800 + Math.random() * 600;
      const idx = i;
      timeouts.push(setTimeout(() => {
        const now = new Date();
        const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        const text = LOG_TEMPLATES[idx](prospect);
        const type = text.startsWith('✓') ? 'success' : text.includes('...') || text.includes('Scanning') ? 'info' : 'action';
        setLogs(prev => [...prev.slice(-30), { text, time, type }]);
      }, delay));
    }

    return () => timeouts.forEach(clearTimeout);
  }, [currentStageIndex, currentProspectIndex]);

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const CurrentSimulator = STAGES[currentStageIndex]?.component;
  const isComplete = currentProspectIndex >= PROSPECTS.length;

  return (
    <div className="min-h-screen bg-earth-cream pt-24 sm:pt-36 pb-20 sm:pb-32 bg-noise">
      <SeoHead title="Live Demo" description="See OutreachOS in action — watch our AI find prospects, write outreach, and book meetings in real time." path="/demo" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 sm:mb-12 text-center md:text-left">
          <span className="inline-flex items-center rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-fern/10 text-fern-dark mb-4 sm:mb-6 border border-fern/20 shadow-sm">
            <Activity size={12} className="mr-2 text-fern" /> Live Simulation
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-walnut-dark">The pipeline in action.</h1>
          <p className="text-walnut/60 mt-3 sm:mt-4 text-base sm:text-lg font-semibold max-w-2xl">Watch how we move prospects from signal to booked meeting — across LinkedIn, email, and calendar. All managed on our end.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Agent Status + Activity Log */}
          <div className="lg:col-span-1 space-y-6">
            {/* Agent Status Card */}
            <div className="bg-earth-deep rounded-[28px] p-6 border border-walnut/30 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-fern/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              <div className="flex items-center gap-3 mb-5 relative z-10">
                <div className={`w-3 h-3 rounded-full ${isComplete ? 'bg-sand' : 'bg-fern animate-pulse'} shadow-sm`} />
                <span className="text-xs font-bold text-earth-cream/60 uppercase tracking-widest font-mono">
                  {isComplete ? 'Queue Complete' : 'Agent Running'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div>
                  <div className="text-2xl font-extrabold text-white tracking-tight">{Math.min(currentProspectIndex + 1, PROSPECTS.length)}/{PROSPECTS.length}</div>
                  <div className="text-[10px] font-bold text-earth-cream/40 uppercase tracking-widest mt-1">Prospects</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-fern tracking-tight">{currentProspectIndex}</div>
                  <div className="text-[10px] font-bold text-earth-cream/40 uppercase tracking-widest mt-1">Booked</div>
                </div>
              </div>
              {/* Stage progress */}
              {!isComplete && (
                <div className="mt-5 relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <Loader2 size={12} className="text-fern animate-spin" />
                    <span className="text-xs font-bold text-earth-cream/50">{STAGES[currentStageIndex]?.title}</span>
                  </div>
                  <div className="w-full bg-walnut-dark/50 h-1 rounded-full overflow-hidden">
                    <motion.div
                      key={`${currentProspectIndex}-${currentStageIndex}`}
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: (STAGES[currentStageIndex]?.duration || 4000) / 1000, ease: "linear" }}
                      className="h-full bg-fern rounded-full"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Activity Log — Terminal Style */}
            <div className="bg-white rounded-[28px] border border-sand/30 shadow-sm overflow-hidden flex flex-col h-[370px]">
              <div className="p-4 border-b border-sand/20 flex items-center gap-2">
                <Terminal size={14} className="text-walnut/40" />
                <h3 className="text-xs font-bold text-walnut/40 uppercase tracking-widest font-mono">Agent Activity</h3>
              </div>
              <div ref={logContainerRef} className="flex-1 overflow-y-auto p-4 space-y-1.5 scroll-smooth">
                {logs.length === 0 && (
                  <div className="text-xs text-walnut/30 font-mono py-4 text-center">Initializing agent...</div>
                )}
                {logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-start gap-2 text-[11px] font-mono leading-relaxed"
                  >
                    <span className="text-walnut/25 flex-shrink-0 tabular-nums">{log.time}</span>
                    <span className={`flex-shrink-0 mt-0.5 ${
                      log.type === 'success' ? 'text-fern' : log.type === 'action' ? 'text-walnut/60' : 'text-walnut/35'
                    }`}>
                      {log.type === 'success' ? '●' : log.type === 'action' ? '▸' : '○'}
                    </span>
                    <span className={`${
                      log.type === 'success' ? 'text-fern font-bold' : log.type === 'action' ? 'text-walnut/70' : 'text-walnut/45'
                    }`}>
                      {log.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Activity Visualizer */}
          <div className="lg:col-span-2 relative flex flex-col h-[480px] sm:h-[630px] bg-white border border-sand/30 rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-sm">
             {/* Browser chrome */}
             <div className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 sm:py-4 bg-sand-light/40 border-b border-sand/20 flex-shrink-0">
               <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-400/80" />
               <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-400/80" />
               <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-400/80" />
               <div className="ml-2 sm:ml-4 bg-white/70 border border-sand/20 rounded-lg px-3 sm:px-4 py-1 text-[10px] sm:text-[11px] font-mono text-walnut/50 w-48 sm:w-72 truncate">
                 https://app.thetruncateidea.com/pipeline
               </div>
             </div>

             {/* Simulator Canvas */}
             <div className="flex-1 relative flex items-center justify-center p-4 sm:p-8 bg-[radial-gradient(#FAF7F2_1.5px,transparent_1.5px)] [background-size:20px_20px] bg-sand-light/10">
               <AnimatePresence mode="wait">
                 {!isComplete && STAGES[currentStageIndex] ? (
                   <motion.div
                     key={`${currentProspectIndex}-${currentStageIndex}`}
                     initial={{ opacity: 0, y: 16, scale: 0.97 }}
                     animate={{ opacity: 1, y: 0, scale: 1 }}
                     exit={{ opacity: 0, y: -16, scale: 0.97 }}
                     transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                     className="w-full max-w-lg"
                   >
                     {CurrentSimulator && <CurrentSimulator />}
                   </motion.div>
                 ) : (
                   <motion.div
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     transition={{ duration: 0.6 }}
                     className="text-center flex flex-col items-center gap-6"
                   >
                     <div className="w-20 h-20 rounded-3xl bg-fern/10 border border-fern/20 flex items-center justify-center shadow-sm">
                       <CheckCircle2 size={36} className="text-fern" />
                     </div>
                     <div>
                        <h3 className="text-2xl font-extrabold text-walnut-dark mb-2 tracking-tight">Pipeline run complete.</h3>
                        <p className="text-walnut/50 font-semibold text-sm">{PROSPECTS.length} meetings ready for your calendar.</p>
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
