import { motion } from 'motion/react';
import { ArrowRight, Zap, CheckCircle2, X, Sparkles, ShieldCheck, Search, MessageCircle, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';

import LinkedInSimulator from '../components/ui-simulators/LinkedIn';
import EmailSimulator from '../components/ui-simulators/Email';
import CalendarSimulator from '../components/ui-simulators/Calendar';
import SignalSimulator from '../components/ui-simulators/Signal';
import SplineHero from '../components/ui/SplineHero';
import MagneticButton from '../components/ui/MagneticButton';

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen bg-earth-cream text-earth-deep selection:bg-walnut selection:text-earth-cream overflow-x-hidden">
      <SeoHead
        title="AI Outbound Sales Service"
        description="Done-for-you AI outbound that finds prospects, writes personalized outreach, and books meetings on your calendar. We manage the whole system."
        path="/"
      />
      {/* Hero — 2-column grid, robot boxed on right */}
      <section className="relative pt-24 sm:pt-28 lg:pt-44 pb-16 sm:pb-20 lg:pb-28 flex items-center overflow-hidden">
        <motion.div
          className="absolute top-[-10%] left-[-8%] w-[45%] h-[45%] bg-fern/8 rounded-full blur-3xl pointer-events-none hidden sm:block"
          animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-8%] w-[45%] h-[45%] bg-sand/15 rounded-full blur-3xl pointer-events-none hidden sm:block"
          animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-5 sm:space-y-7"
            >
              <span className="inline-flex items-center rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-fern/10 text-fern-dark border border-fern/20 backdrop-blur-sm">
                <Zap size={12} className="mr-1.5 sm:mr-2 text-fern fill-fern" /> AI That Books Meetings
              </span>
              <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[72px] font-extrabold tracking-tight text-walnut-dark leading-[1.0] md:leading-[0.95] drop-shadow-sm">
                OutreachOS
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-walnut/50 tracking-tight">
                Your pipeline runs itself. <span className="text-fern italic font-serif">You just close.</span>
              </p>
              <p className="text-walnut/80 text-sm sm:text-base leading-relaxed max-w-xl font-medium">
                Our AI finds prospects, writes personalized outreach, and books meetings on your calendar. We manage the whole system — you just show up and close. Built for B2B founders, agency owners, and sales leaders who'd rather close deals than manage software.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3 sm:gap-4 pt-2">
                <MagneticButton strength={0.4}>
                  <Link
                    to="/demo"
                    className="group w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold rounded-2xl text-white bg-walnut hover:bg-walnut-dark transition-all duration-300 hover:shadow-[0_20px_40px_rgba(90,67,47,0.25)] border border-walnut/10"
                  >
                    <span>See the pipeline</span>
                    <ArrowRight size={18} className="ml-2 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
                  </Link>
                </MagneticButton>
                <MagneticButton strength={0.25}>
                  <Link
                    to="/contact"
                    className="group w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold rounded-2xl text-walnut bg-white border border-sand/50 hover:border-walnut hover:bg-sand-light/20 transition-all duration-300 shadow-sm whitespace-nowrap"
                  >
                    Talk to us
                  </Link>
                </MagneticButton>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs font-semibold text-walnut/40 pt-1">
                <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-fern flex-shrink-0" /> We do the work</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-fern flex-shrink-0" /> AI-managed outreach</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-fern flex-shrink-0" /> Month-to-month</span>
              </div>
            </motion.div>

            {/* Right: robot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 w-full h-[260px] sm:h-[420px] lg:h-[540px] relative rounded-[20px] sm:rounded-[28px] overflow-hidden"
            >
              <SplineHero />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pipeline: 4 steps — no cards, just content */}
      <section className="py-20 sm:py-28 bg-sand-light/30 border-t border-sand/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 sm:mb-20 max-w-2xl mx-auto">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-fern/10 text-fern-dark px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-fern/20">The Pipeline</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-walnut-dark mt-5 sm:mt-6 mb-3 sm:mb-4">From prospect to booked meeting.</h2>
            <p className="text-walnut/70 text-base sm:text-lg font-medium">Four stages. Every step runs on our end — you just see the results on your calendar.</p>
          </div>

          <div className="divide-y divide-sand/20">
            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 sm:py-12 first:pt-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="order-2 lg:order-1"
                >
                  <div className="flex items-center gap-3 mb-3 sm:mb-4">
                    <span className="text-fern font-bold text-sm">01</span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-fern/50">Prospecting</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-walnut-dark tracking-tight mb-2 sm:mb-3">Find prospects with buying intent</h3>
                  <p className="text-walnut/80 text-sm leading-relaxed font-medium">We surface companies that need your product right now — based on hiring, funding, and technology signals. No bought lists, no guesswork.</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="order-1 lg:order-2"
                >
                  <SignalSimulator />
                </motion.div>
              </div>
            </motion.div>

            {/* Step 2 — slide from right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 sm:py-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <LinkedInSimulator />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-3 mb-3 sm:mb-4">
                    <span className="text-walnut font-bold text-sm">02</span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-walnut/40">Outreach</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-walnut-dark tracking-tight mb-2 sm:mb-3">Start conversations on LinkedIn</h3>
                  <p className="text-walnut/80 text-sm leading-relaxed font-medium">Personalized messages referencing each prospect's role, company news, or recent activity. The goal is replies, not impressions.</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Step 3 — slide from left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 sm:py-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="order-2 lg:order-1"
                >
                  <div className="flex items-center gap-3 mb-3 sm:mb-4">
                    <span className="text-fern font-bold text-sm">03</span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-fern/50">Follow-up</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-walnut-dark tracking-tight mb-2 sm:mb-3">Follow up with emails that work</h3>
                  <p className="text-walnut/80 text-sm leading-relaxed font-medium">Timed email sequences with copy tailored to each prospect. When they reply, our AI reads their intent and responds — answers questions, handles objections, proposes a call.</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="order-1 lg:order-2"
                >
                  <EmailSimulator />
                </motion.div>
              </div>
            </motion.div>

            {/* Step 4 — slide from right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="py-10 sm:py-12 last:pb-0"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <CalendarSimulator />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-3 mb-3 sm:mb-4">
                    <span className="text-fern font-bold text-sm">04</span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-fern/50">Booking</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-walnut-dark tracking-tight mb-2 sm:mb-3">Booked meetings, ready for you</h3>
                  <p className="text-walnut/80 text-sm leading-relaxed font-medium">When a prospect is ready to talk, the meeting lands on your calendar. You show up and close. That's the entire pipeline — automated and managed end-to-end.</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bento Grid — What We Handle */}
      <section className="py-20 sm:py-28 bg-earth-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-fern/10 text-fern-dark px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-fern/20">What's Included</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-walnut-dark mt-5 sm:mt-6 mb-3 sm:mb-4">Everything included.</h2>
            <p className="text-walnut/70 text-base sm:text-lg font-medium">We build and manage your entire outbound motion. Zero work on your end.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* Prospecting — spans 2 cols, tall */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-2 bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 border border-sand/30 shadow-sm hover:shadow-lg transition-all duration-500 group"
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 h-full">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-fern/10 border border-fern/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Search size={20} className="text-fern" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-walnut-dark mb-2 sm:mb-3 tracking-tight">Prospecting on live signals</h3>
                  <p className="text-walnut/75 text-sm leading-relaxed font-medium max-w-lg">We find your ideal prospects using real buying signals — funding rounds, hiring surges, tech changes. You get a pipeline built from live opportunities, not stale lists.</p>
                  <ul className="mt-4 sm:mt-5 space-y-2">
                    {['Custom ICP targeting', 'Signal-based lead sourcing', 'Live account list management'].map((b, i) => (
                      <li key={i} className="flex items-center text-xs font-bold text-walnut/60"><Sparkles size={12} className="mr-2 text-fern" />{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Outreach — 1 col */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 border border-sand/30 shadow-sm hover:shadow-lg transition-all duration-500 group flex flex-col"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-walnut/10 border border-walnut/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target size={20} className="text-walnut" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-walnut-dark mb-2 sm:mb-3 tracking-tight">Outreach on email + LinkedIn</h3>
              <p className="text-walnut/75 text-sm leading-relaxed font-medium flex-grow">Personalized sequences across both channels. Our AI writes the copy, our team reviews it.</p>
              <ul className="mt-4 sm:mt-5 space-y-2">
                {['Email + LinkedIn', 'AI-written, reviewed', 'Cadence-optimized'].map((b, i) => (
                  <li key={i} className="flex items-center text-xs font-bold text-walnut/60"><Sparkles size={12} className="mr-2 text-fern" />{b}</li>
                ))}
              </ul>
            </motion.div>

            {/* Delivery — 1 col */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 border border-sand/30 shadow-sm hover:shadow-lg transition-all duration-500 group flex flex-col"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-fern/10 border border-fern/20 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck size={20} className="text-fern-dark" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-walnut-dark mb-2 sm:mb-3 tracking-tight">Deliverability & setup</h3>
              <p className="text-walnut/75 text-sm leading-relaxed font-medium flex-grow">We set up domains, configure email authentication, and warm up inboxes. Your messages land in the inbox.</p>
              <ul className="mt-4 sm:mt-5 space-y-2">
                {['Domain setup & warmup', 'SPF/DKIM/DMARC', 'Daily monitoring'].map((b, i) => (
                  <li key={i} className="flex items-center text-xs font-bold text-walnut/60"><Sparkles size={12} className="mr-2 text-fern" />{b}</li>
                ))}
              </ul>
            </motion.div>

            {/* Booking — spans 2 cols */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-2 bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 border border-sand/30 shadow-sm hover:shadow-lg transition-all duration-500 group relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 h-full">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-fern/10 border border-fern/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle size={20} className="text-fern" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-walnut-dark mb-2 sm:mb-3 tracking-tight">Reply handling & booking</h3>
                  <p className="text-walnut/75 text-sm leading-relaxed font-medium max-w-lg">We monitor replies daily, triage responses, and handle the back-and-forth. When a prospect is ready, the meeting goes straight onto your calendar.</p>
                  <ul className="mt-4 sm:mt-5 space-y-2">
                    {['Daily inbox monitoring', 'Objection handling & follow-up', 'Direct calendar booking'].map((b, i) => (
                      <li key={i} className="flex items-center text-xs font-bold text-walnut/60"><CheckCircle2 size={12} className="mr-2 text-fern" />{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 sm:py-28 bg-sand-light/30 border-t border-sand/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-fern/10 text-fern-dark px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-fern/20">Why Outsourcing?</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-walnut-dark mt-5 sm:mt-6 mb-3 sm:mb-4">Tools leave you with the work.</h2>
            <p className="text-walnut/70 text-base sm:text-lg font-medium">DIY platforms sell you software and hope you figure it out. We sell you a pipeline that runs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <motion.div
               initial={{ opacity: 0, x: -40, scale: 0.96 }}
               whileInView={{ opacity: 1, x: 0, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
               className="p-8 bg-white rounded-[28px] border border-sand/30 shadow-sm hover:shadow-md transition-all duration-300"
            >
               <h3 className="text-lg font-bold text-walnut-dark mb-6 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex justify-center items-center"><X size={18}/></div>
                  DIY Sales Tools
               </h3>
               <ul className="space-y-4 text-sm font-semibold text-walnut/80">
                  <li className="flex items-start gap-3"><span className="text-sand-dark font-extrabold shrink-0">—</span> You pay monthly and still do the work</li>
                 <li className="flex items-start gap-3"><span className="text-sand-dark font-extrabold shrink-0">—</span> You manage domains, warmup, deliverability</li>
                 <li className="flex items-start gap-3"><span className="text-sand-dark font-extrabold shrink-0">—</span> Generic AI models you have to train yourself</li>
               </ul>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, x: 40, scale: 0.96 }}
               whileInView={{ opacity: 1, x: 0, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
               className="p-8 bg-white rounded-[28px] border border-sand/30 shadow-sm hover:shadow-md transition-all duration-300 relative"
            >
               <h3 className="text-lg font-bold text-walnut-dark mb-6 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-fern/10 text-fern flex justify-center items-center"><CheckCircle2 size={18}/></div>
                  OutreachOS Managed Service
               </h3>
               <ul className="space-y-4 text-sm font-semibold text-walnut/80">
                  <li className="flex items-start gap-3"><span className="text-fern font-extrabold shrink-0">—</span> We do the work — you get the meetings</li>
                 <li className="flex items-start gap-3"><span className="text-fern font-extrabold shrink-0">—</span> We handle all setup and infrastructure</li>
                 <li className="flex items-start gap-3"><span className="text-fern font-extrabold shrink-0">—</span> AI purpose-built for sales outreach</li>
               </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 sm:py-24 md:py-36 bg-earth-deep overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-earth-deep/80 via-earth-deep to-walnut-dark" />
        <motion.div
          className="absolute top-[-15%] right-[-10%] w-[50%] h-[50%] bg-fern/6 rounded-full blur-3xl pointer-events-none hidden sm:block"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 sm:mb-6 text-white"
          >
            Let's build your pipeline.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-sand-light/70 font-semibold mb-8 sm:mb-10 max-w-xl mx-auto"
          >
            One 20-minute call to see if we're a fit. No contracts, no setup fees, no commitment. If we don't deliver, you don't pay.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4"
          >
             <MagneticButton strength={0.4}>
                <Link
                  to="/demo"
                  className="inline-flex justify-center items-center px-8 sm:px-10 py-4 sm:py-5 text-base sm:text-lg font-bold rounded-2xl text-earth-deep bg-white hover:bg-sand-light transition-all duration-300 shadow-xl"
                >
                  See the pipeline in action
                  <ArrowRight size={18} className="ml-2" />
                </Link>
             </MagneticButton>
             <MagneticButton strength={0.25}>
                <Link
                  to="/contact"
                  className="inline-flex justify-center items-center px-8 sm:px-10 py-4 sm:py-5 text-base sm:text-lg font-bold rounded-2xl text-white border-2 border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                >
                  Talk to us
                </Link>
             </MagneticButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
