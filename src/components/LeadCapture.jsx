import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { validateLead, whatsappLink } from '../leadValidation';
import { ArrowUpRight, Code2, MessageCircle, SearchCheck, Timer } from 'lucide-react';

const serviceOptions = [
  'WordPress website development',
  'Business website or landing page',
  'SEO and local search growth',
  'Google Ads or Meta Ads',
  'Complete digital marketing support'
];

const benefits = [
  { Icon: Code2, text: 'Complete responsive WordPress websites' },
  { Icon: SearchCheck, text: 'SEO-ready structure and conversion tracking' },
  { Icon: Timer, text: 'Clear scope, timeline, and direct communication' }
];

export default function LeadCapture() {
  const [formData, setFormData] = useState({ name: '', phone: '', service: serviceOptions[0] });
  const [errors, setErrors] = useState({});
  const nameRef = useRef(null);
  const phoneRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = validateLead(formData);
    setErrors(result.errors);
    if (Object.keys(result.errors).length) {
      (result.errors.name ? nameRef : phoneRef).current?.focus();
      return;
    }
    // Same-tab navigation avoids popup blocking. WhatsApp still requires Send.
    window.location.assign(whatsappLink({ ...formData, name: result.name, phone: result.phone }));
  };

  return (
    <section id="start-project" tabIndex={-1} className="relative overflow-hidden bg-[#0b0b0b] px-5 py-24 text-white sm:px-8 md:py-32 lg:px-12">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[radial-gradient(#ff2a2a_1px,transparent_1px)] bg-[size:18px_18px]" />
      <div className="pointer-events-none absolute -right-28 top-0 h-96 w-96 rounded-full bg-brand-red/15 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-red/35 bg-brand-red/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-red">
            <MessageCircle size={15} aria-hidden="true" /> Available for freelance projects
          </div>
          <h2 className="max-w-3xl text-4xl font-black uppercase leading-[0.94] tracking-tight sm:text-5xl md:text-6xl">
            Need a website that also <span className="text-brand-red">generates leads?</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/65">
            I build complete WordPress websites, business websites, landing pages, and e-commerce experiences for Hyderabad businesses—then connect them with SEO, analytics, and paid campaigns that support measurable growth.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {benefits.map(({ Icon, text }) => (
              <div key={text} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <Icon size={18} className="mt-0.5 shrink-0 text-brand-red" aria-hidden="true" />
                <p className="text-sm font-semibold leading-5 text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="rounded-3xl border border-white/10 bg-[#151515] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.45)] sm:p-8"
        >
          <div className="mb-7">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-red">Start a conversation</p>
            <h3 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">Tell me what you need</h3>
            <p className="mt-2 text-sm leading-6 text-white/50">Complete three fields, then review and send your message in WhatsApp.</p>
          </div>

          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="lead-name" className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-white/75">Your name</label>
              <input
                id="lead-name"
                ref={nameRef}
                maxLength={100}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "lead-errors" : undefined}
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="min-h-12 w-full rounded-xl border border-white/10 bg-black/35 px-4 text-base text-white outline-none transition placeholder:text-white/25 focus:border-brand-red focus:ring-2 focus:ring-brand-red/25"
              />
            </div>

            <div>
              <label htmlFor="lead-phone" className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-white/75">Phone number</label>
              <input
                id="lead-phone"
                ref={phoneRef}
                maxLength={30}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "lead-errors" : undefined}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your WhatsApp number"
                className="min-h-12 w-full rounded-xl border border-white/10 bg-black/35 px-4 text-base text-white outline-none transition placeholder:text-white/25 focus:border-brand-red focus:ring-2 focus:ring-brand-red/25"
              />
            </div>

            <div>
              <label htmlFor="lead-service" className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-white/75">Service required</label>
              <select
                id="lead-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="min-h-12 w-full cursor-pointer rounded-xl border border-white/10 bg-[#101010] px-4 text-base text-white outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/25"
              >
                {serviceOptions.map((service) => <option key={service}>{service}</option>)}
              </select>
            </div>

            <button
              type="submit"
              className="group inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-action-red px-5 py-3.5 text-sm font-black uppercase tracking-[0.08em] text-white transition duration-200 hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-red/35"
            >
              Discuss my project <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>

            <p id="lead-errors" aria-live="polite" className="min-h-5 text-sm text-red-200">
              {errors.name || errors.phone || ""}
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
