import { motion, AnimatePresence } from 'motion/react';

interface Props {
  section: string;
}

const HOLO_DATA: Record<string, { label: string; lines: string[] }> = {
  hero: {
    label: 'SCANNING',
    lines: ['ICP match: 96%', 'Intent: HIGH', 'Signal: 8.4'],
  },
  stats: {
    label: 'METRICS',
    lines: ['30+ meetings/mo', '8.4% reply rate', '3.2% demo conv'],
  },
  process: {
    label: 'PIPELINE',
    lines: ['1,247 signals', '842 enriched', '12 booked'],
  },
  features: {
    label: 'SYSTEMS',
    lines: ['AI engine: ACTIVE', 'Agents: 6/6', 'Domains: 25'],
  },
  pricing: {
    label: 'ANALYSIS',
    lines: ['Best plan: Growth', 'ROI: 12x', 'Payback: 14d'],
  },
};

export default function BotHologram({ section }: Props) {
  const data = HOLO_DATA[section] || HOLO_DATA.hero;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={section}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full pointer-events-none"
        style={{ marginLeft: '-12px' }}
      >
        {/* Projection beam from bot */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-8">
          <motion.div
            animate={{ opacity: [0.4, 0.15, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-l from-[#4A9EFF]/30 to-transparent rounded-full blur-md"
          />
        </div>

        {/* Hologram screen */}
        <div className="relative w-44">
          {/* Glow behind */}
          <div className="absolute inset-0 bg-[#4A9EFF]/5 blur-2xl rounded-2xl" />

          {/* Screen */}
          <div className="relative bg-[#0A1628]/40 backdrop-blur-sm rounded-xl border border-[#4A9EFF]/25 overflow-hidden shadow-[0_0_40px_rgba(74,158,255,0.1)]">
            {/* Scan lines */}
            <div className="absolute inset-0 bg-repeat opacity-[0.04] pointer-events-none"
              style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(74,158,255,0.3) 1px, rgba(74,158,255,0.3) 2px)' }}
            />

            {/* Sweeping scanline */}
            <motion.div
              animate={{ top: ['-10%', '110%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4A9EFF]/60 to-transparent z-10"
            />

            {/* Header with live dot */}
            <div className="flex items-center gap-2 px-3.5 pt-3 pb-1.5">
              <motion.div
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-[#4A9EFF] shadow-[0_0_8px_rgba(74,158,255,0.8)]"
              />
              <span className="text-[9px] font-mono font-bold text-[#4A9EFF]/70 tracking-[0.15em]">
                {data.label}
              </span>
            </div>

            {/* Divider */}
            <div className="mx-3.5 h-px bg-gradient-to-r from-transparent via-[#4A9EFF]/20 to-transparent" />

            {/* Data */}
            <div className="px-3.5 py-2 space-y-1.5">
              {data.lines.map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.2 }}
                  className="flex items-center gap-1.5"
                >
                  <span className="text-[#4A9EFF]/30 font-mono text-[8px]">{'>'}</span>
                  <span className="text-[9px] font-mono text-[#4A9EFF]/50 tracking-tight">
                    {line}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Bottom pulse line */}
            <motion.div
              animate={{ width: ['0%', '100%', '0%'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-px bg-gradient-to-r from-transparent via-[#4A9EFF]/40 to-transparent"
            />
          </div>

          {/* Glitch/static overlay */}
          <motion.div
            animate={{ opacity: [0, 0.03, 0, 0.02, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'2\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'1\'/%3E%3C/svg%3E")' }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
