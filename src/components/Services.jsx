import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Braces,
  Check,
  Code2,
  Gauge,
  LayoutTemplate,
  Megaphone,
  Search,
  ShoppingCart,
  Smartphone,
  Target,
  Workflow
} from 'lucide-react';

const serviceGroups = [
  {
    eyebrow: 'Visibility • traffic • qualified leads',
    title: 'Digital Marketing',
    description: 'Strategy and execution across the complete customer journey—from being discovered to generating and nurturing enquiries.',
    Icon: Megaphone,
    services: [
      { title: 'SEO & Local SEO', detail: 'Technical SEO, keyword strategy, content optimisation, Google Business Profile and authority building.', Icon: Search, href: '/seo-expert-hyderabad/' },
      { title: 'Google & Meta Ads', detail: 'Search, display and paid-social campaigns with targeting, creative testing and conversion tracking.', Icon: Target, href: '/google-ads-expert-hyderabad/' },
      { title: 'Performance Marketing', detail: 'Funnel strategy, landing-page alignment, budget optimisation, CPL and ROAS improvement.', Icon: BarChart3, href: '/digital-marketing-expert-hyderabad/' },
      { title: 'Lead Generation', detail: 'Campaign offers, forms, WhatsApp journeys, CRM handoff and lead-quality improvement.', Icon: Workflow, href: '/digital-marketing-expert-hyderabad/' },
      { title: 'Social Media & Content', detail: 'Content planning, brand communication, campaign creatives and audience growth.', Icon: Smartphone, href: '/digital-marketing-expert-hyderabad/' },
      { title: 'Analytics & CRO', detail: 'GA4, Search Console, event tracking, reporting and conversion-rate optimisation.', Icon: Gauge, href: '/digital-marketing-expert-hyderabad/' }
    ]
  },
  {
    eyebrow: 'Design • development • conversion',
    title: 'Web Development',
    description: 'Complete websites designed around business goals, mobile usability, search visibility, speed and lead generation.',
    Icon: Code2,
    services: [
      { title: 'Business Websites', detail: 'Professional service and company websites with clear architecture and conversion-focused journeys.', Icon: LayoutTemplate, href: '/website-development-hyderabad/' },
      { title: 'WordPress Development', detail: 'Responsive WordPress builds, redesigns, CMS setup, integrations and ongoing maintenance.', Icon: Braces, href: '/wordpress-developer-hyderabad/' },
      { title: 'Landing Pages', detail: 'Focused pages for Google Ads, Meta campaigns, service launches and lead-generation offers.', Icon: Target, href: '/website-development-hyderabad/' },
      { title: 'WooCommerce Stores', detail: 'Product catalogues, shopping flows, payment setup and conversion-ready e-commerce experiences.', Icon: ShoppingCart, href: '/wordpress-developer-hyderabad/' },
      { title: 'Responsive UI Development', detail: 'Accessible, mobile-first interfaces that work smoothly across phones, tablets and desktops.', Icon: Smartphone, href: '/website-development-hyderabad/' },
      { title: 'Speed, SEO & Tracking', detail: 'Core performance improvements, technical foundations, analytics and conversion-event setup.', Icon: Gauge, href: '/website-development-hyderabad/' }
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-[#f4f4f4] px-6 py-24 text-black md:px-12 md:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-brand-red/10 blur-[110px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-4xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand-red" /> Complete growth services
          </div>
          <h2 className="text-4xl font-black uppercase leading-[0.94] tracking-tight md:text-6xl">
            Web development and digital marketing, <span className="text-brand-red">working together.</span>
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-7 text-black/65 md:text-lg">
            You do not need separate vendors for your website, SEO, advertising and analytics. I connect every part into one practical system built to attract, convert and measure customers.
          </p>
        </motion.div>

        <div className="grid gap-6 xl:grid-cols-2">
          {serviceGroups.map((group, groupIndex) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
              className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.08)]"
            >
              <header className="border-b border-black/10 bg-[#111111] p-6 text-white md:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-red text-white shadow-[0_12px_30px_rgba(255,42,42,0.28)]">
                    <group.Icon size={22} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">0{groupIndex + 1} / 02</span>
                </div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-red">{group.eyebrow}</p>
                <h3 className="mt-2 text-3xl font-black uppercase tracking-tight md:text-4xl">{group.title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">{group.description}</p>
              </header>

              <div className="grid gap-px bg-black/10 sm:grid-cols-2">
                {group.services.map(({ title, detail, Icon, href }) => (
                  <a key={title} href={href} className="group block bg-white p-5 text-black no-underline transition-colors duration-200 hover:bg-brand-red/[0.045] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-red/25 md:p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black text-white transition-colors duration-200 group-hover:bg-brand-red">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <h4 className="text-sm font-black uppercase tracking-tight">{title}</h4>
                    </div>
                    <p className="text-sm leading-6 text-black/58">{detail}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.08em] text-brand-red">View service & pricing <ArrowRight size={13} aria-hidden="true" /></span>
                  </a>
                ))}
              </div>

              <footer className="flex flex-col gap-3 border-t border-black/10 p-5 sm:flex-row md:p-6">
                <a
                  href={group.title === 'Digital Marketing' ? '/digital-marketing-expert-hyderabad/' : '/website-development-hyderabad/'}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-black focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-red/25"
                >
                  View {group.title} & pricing <ArrowRight size={16} aria-hidden="true" />
                </a>
                {group.title === 'Web Development' && (
                  <a
                    href="/wordpress-developer-hyderabad/"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-black/15 px-5 py-3 text-sm font-bold transition duration-200 hover:border-black hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/15"
                  >
                    WordPress services <ArrowRight size={16} aria-hidden="true" />
                  </a>
                )}
              </footer>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 grid gap-3 rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4 md:p-6">
          {['One accountable partner', 'Mobile-first delivery', 'SEO-ready foundations', 'Tracking from day one'].map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm font-bold">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-brand-red"><Check size={14} aria-hidden="true" /></span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

