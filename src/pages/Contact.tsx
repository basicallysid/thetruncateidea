import { useState, type FormEvent } from 'react';
import { CheckCircle2, ArrowRight, Zap, Calendar, MessageSquare, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import MagneticButton from '../components/ui/MagneticButton';

const WHY = [
  { icon: CheckCircle2, label: 'We do the work for you' },
  { icon: CheckCircle2, label: 'No tool to learn or manage' },
  { icon: CheckCircle2, label: 'Personalized to your ICP' },
  { icon: CheckCircle2, label: 'Month-to-month, cancel anytime' },
];

const STEPS = [
  { icon: MessageSquare, title: 'Fill this form', desc: 'Takes about 2 minutes.' },
  { icon: Calendar, title: 'Discovery call', desc: 'We learn your ICP & goals in 20 minutes.' },
  { icon: Zap, title: 'Pipeline goes live', desc: 'We build and launch your campaign in 7–10 days.' },
];

const INCLUDES = [
  'Prospect research & lead sourcing',
  'Email domain setup & warmup',
  'LinkedIn outreach management',
  'Personalized AI-written copy',
  'Reply monitoring & follow-up',
  'Performance dashboard',
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', volume: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const isValid = form.name && form.email && form.company;

  return (
    <div className="min-h-screen bg-earth-cream pt-24 sm:pt-28 pb-20 sm:pb-24 bg-noise">
      <SeoHead title="Contact" description="Tell us about your company and ICP. We'll schedule a 20-minute call and start building your pipeline." path="/contact" />
      <div className="fixed top-0 left-0 w-[60vw] h-[60vh] bg-fern/6 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10 hidden sm:block" />
      <div className="fixed bottom-0 right-0 w-[50vw] h-[50vh] bg-sand/20 rounded-full blur-3xl translate-x-1/4 translate-y-1/4 pointer-events-none -z-10 hidden sm:block" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-walnut-dark mb-3 sm:mb-4">
            Get your first meetings.<br />
            <span className="text-fern font-normal italic font-serif">In about a week.</span>
          </h1>
          <p className="text-base sm:text-xl text-walnut/60 font-medium max-w-2xl mx-auto leading-relaxed">
            Tell us about your company and ICP. We'll schedule a 20-minute call and start building your pipeline.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-10 items-start">
          {/* LEFT — Trust & Process */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-3">
              {WHY.map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-white rounded-[16px] px-5 py-4 border border-sand/30 shadow-sm">
                  <item.icon size={18} className="text-fern flex-shrink-0" />
                  <span className="text-sm font-bold text-walnut-dark">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="bg-earth-deep rounded-[24px] p-8 border border-walnut/30 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-fern/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-6 relative z-10">What's included</h3>
              <ul className="space-y-3 relative z-10">
                {INCLUDES.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium text-earth-cream/70">
                    <CheckCircle2 size={16} className="text-fern flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-[24px] p-8 border border-sand/30 shadow-sm">
              <h3 className="text-walnut-dark font-bold text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
                <TrendingUp size={14} className="text-fern" />
                What happens next
              </h3>
              <div className="space-y-5">
                {STEPS.map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-fern/10 border border-fern/20 flex items-center justify-center flex-shrink-0">
                      <step.icon size={16} className="text-fern" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-walnut-dark">{step.title}</p>
                      <p className="text-xs font-medium text-walnut/50 mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-[32px] p-6 sm:p-8 lg:p-10 border border-sand/30 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-fern/5 rounded-full blur-3xl translate-x-1/4 -translate-y-1/4 pointer-events-none" />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="py-16 text-center"
                  >
                    <div className="w-20 h-20 bg-fern/10 border border-fern/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={36} className="text-fern" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-walnut-dark mb-4 tracking-tight">You're on the list.</h2>
                    <p className="text-walnut/60 font-medium mb-8 max-w-xs mx-auto leading-relaxed">
                      Expect a calendar invite from our team within 1–2 business days. We'll review your ICP before the call so we hit the ground running.
                    </p>
                    <Link
                      to="/demo"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-earth-deep text-earth-cream font-bold rounded-2xl text-sm hover:bg-walnut-dark transition-all duration-200 shadow-sm"
                    >
                      See OutreachOS in action <ArrowRight size={15} />
                    </Link>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5 relative z-10"
                    noValidate
                  >
                    <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-walnut-dark tracking-tight mb-1">Talk to us</h2>
                  <p className="text-sm font-medium text-walnut/60">Tell us about your company and ICP. We'll let you know if we're a fit.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-walnut/60 uppercase tracking-widest mb-2">Your Name</label>
                        <input
                          required
                          type="text"
                          placeholder="Alex Monroe"
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full px-4 py-3 rounded-2xl border border-sand/40 bg-sand-light/30 text-sm font-medium text-walnut-dark placeholder:text-walnut/30 focus:outline-none focus:ring-2 focus:ring-fern/30 focus:border-fern/40 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-walnut/60 uppercase tracking-widest mb-2">Work Email</label>
                        <input
                          required
                          type="email"
                          placeholder="alex@company.com"
                          value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full px-4 py-3 rounded-2xl border border-sand/40 bg-sand-light/30 text-sm font-medium text-walnut-dark placeholder:text-walnut/30 focus:outline-none focus:ring-2 focus:ring-fern/30 focus:border-fern/40 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-walnut/60 uppercase tracking-widest mb-2">Company</label>
                      <input
                        required
                        type="text"
                        placeholder="Acme Inc."
                        value={form.company}
                        onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl border border-sand/40 bg-sand-light/30 text-sm font-medium text-walnut-dark placeholder:text-walnut/30 focus:outline-none focus:ring-2 focus:ring-fern/30 focus:border-fern/40 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-walnut/60 uppercase tracking-widest mb-2">Monthly Outbound Volume</label>
                      <select
                        value={form.volume}
                        onChange={e => setForm(f => ({ ...f, volume: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl border border-sand/40 bg-sand-light/30 text-sm font-medium text-walnut-dark focus:outline-none focus:ring-2 focus:ring-fern/30 focus:border-fern/40 transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select a range...</option>
                        <option>Less than 500 / mo</option>
                        <option>500 – 2,000 / mo</option>
                        <option>2,000 – 5,000 / mo</option>
                        <option>5,000+ / mo</option>
                        <option>Starting from zero</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-walnut/60 uppercase tracking-widest mb-2">
                        Describe your ICP <span className="text-walnut/30 normal-case font-normal">(optional)</span>
                      </label>
                      <textarea
                        rows={4}
                        placeholder="e.g. B2B SaaS founders at Series A/B companies, 50–500 employees, selling to VP/C-suite of Sales or Marketing..."
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl border border-sand/40 bg-sand-light/30 text-sm font-medium text-walnut-dark placeholder:text-walnut/30 focus:outline-none focus:ring-2 focus:ring-fern/30 focus:border-fern/40 transition-all resize-none"
                      />
                    </div>

                    <MagneticButton strength={0.3} as="button" type="submit" disabled={loading || !isValid}>
                      <div
                        className="w-full flex items-center justify-center gap-1.5 py-3.5 sm:py-4 px-4 bg-walnut hover:bg-walnut-dark text-white font-bold rounded-2xl text-sm transition-all duration-300 shadow-[0_8px_24px_rgba(90,67,47,0.2)] hover:shadow-[0_12px_32px_rgba(90,67,47,0.3)] disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                        id="contact-submit"
                      >
                        {loading ? (
                          <>
                            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            Talk to us
                            <ArrowRight size={16} />
                          </>
                        )}
                      </div>
                    </MagneticButton>

                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
