import { Cpu, ShieldCheck, Database, Sliders, Layers, Sparkles, ArrowRight, Zap, Bot, Search, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import MagneticButton from '../components/ui/MagneticButton';

const CORE_CAPABILITIES = [
  {
    icon: Search,
    title: "Prospecting & qualification",
    subtitle: "Find prospects ready to buy",
    description: "We surface your ideal prospects using real buying signals — funding rounds, hiring surges, and tech stack changes. Every lead is researched and qualified before outreach begins.",
    bullets: [
      "Custom ICP targeting",
      "Signal-based lead sourcing",
      "Live account list management",
    ],
    color: "bg-sand/15 text-walnut"
  },
  {
    icon: Bot,
    title: "Personalized outreach",
    subtitle: "Relevant to each person",
    description: "We write tailored email and LinkedIn messages for each prospect — referencing their role, company, and recent activity. Our AI drafts the copy, our team reviews everything before it sends.",
    bullets: [
      "Email + LinkedIn sequences",
      "AI-written, team-reviewed copy",
      "Cadence-optimized follow-ups",
    ],
    color: "bg-fern/10 text-fern"
  },
  {
    icon: ShieldCheck,
    title: "Deliverability & setup",
    subtitle: "Your messages actually land",
    description: "We set up domains, configure email authentication, and warm up inboxes before any campaign launches. Your messages reach the inbox, not spam — and we monitor deliverability daily.",
    bullets: [
      "Domain setup & warmup",
      "SPF/DKIM/DMARC configuration",
      "Daily deliverability monitoring",
    ],
    color: "bg-fern/10 text-fern-dark"
  },
  {
    icon: MessageCircle,
    title: "Reply handling & booking",
    subtitle: "Your calendar fills itself",
    description: "We monitor replies daily, triage responses, and handle the back-and-forth. When a prospect is ready to talk, the meeting goes straight onto your calendar. You just show up and close.",
    bullets: [
      "Daily inbox monitoring",
      "Objection handling & follow-up",
      "Direct calendar booking",
    ],
    color: "bg-walnut/10 text-walnut"
  }
];

export default function Capabilities() {
  return (
    <div className="min-h-screen bg-earth-cream pt-20 sm:pt-36 pb-16 sm:pb-32 bg-noise">
      <SeoHead title="Capabilities" description="See how our done-for-you AI outbound service handles prospecting, outreach, deliverability, and booking." path="/capabilities" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16 sm:mb-24 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-fern/10 text-fern-dark mb-4 sm:mb-6 border border-fern/20 shadow-sm">
            <Layers size={12} className="mr-2 text-fern" /> Full-Service Outreach
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-walnut-dark mb-4 sm:mb-6">
            What we manage <span className="text-fern italic font-serif">for your pipeline.</span>
          </h1>
          <p className="text-walnut/60 text-base sm:text-lg font-semibold leading-relaxed">
            From finding the right prospects to booking meetings on your calendar — we handle the whole chain. You just close.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 mb-16 sm:mb-24">
          {CORE_CAPABILITIES.map((cap, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              key={idx} 
              className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 border border-sand/30 shadow-sm flex flex-col group hover:shadow-lg transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-extrabold text-walnut-dark mb-1">{cap.title}</h3>
                  <span className="text-xs font-bold text-fern uppercase tracking-wider">{cap.subtitle}</span>
                </div>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${cap.color} shadow-sm group-hover:scale-105 transition-transform duration-300`}>
                  <cap.icon size={20} />
                </div>
              </div>
              
              <div className="flex-grow mb-8">
                <p className="text-sm text-walnut/75 leading-relaxed font-semibold">{cap.description}</p>
              </div>

              <div className="border-t border-sand/20 pt-6">
                <ul className="space-y-2">
                  {cap.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex items-center text-xs font-bold text-walnut/70">
                      <Sparkles size={12} className="mr-2.5 text-fern flex-shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-earth-deep text-white rounded-[24px] sm:rounded-[32px] p-8 sm:p-16 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden border border-walnut/40"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-fern/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <span className="inline-flex items-center rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-fern/10 text-fern-dark mb-4 sm:mb-6 border border-fern/20 shadow-sm relative z-10">
            <Zap size={12} className="mr-2 text-fern fill-fern" /> Start today
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 sm:mb-4 relative z-10">Let's build your pipeline</h2>
          <p className="text-sand-light/60 text-sm sm:text-base font-medium mb-6 sm:mb-8 max-w-lg mx-auto relative z-10">One 20-minute call to get started. Month-to-month, cancel anytime.</p>
          <MagneticButton strength={0.3}>
            <Link to="/contact" className="inline-flex justify-center items-center px-8 sm:px-10 py-4 sm:py-5 text-sm sm:text-base font-bold rounded-2xl text-earth-deep bg-white hover:bg-sand-light transition-all duration-300 shadow-xl relative z-10">
              Talk to us <ArrowRight size={16} className="ml-2"/>
            </Link>
          </MagneticButton>
        </motion.div>

      </div>
    </div>
  );
}
