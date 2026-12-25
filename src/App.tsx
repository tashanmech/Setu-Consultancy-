import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  Code2,
  Compass,
  Cpu,
  Handshake,
  Headphones,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  BRAND,
  COMPREHENSIVE_SERVICES,
  CORE_SOLUTIONS,
  INDUSTRIES,
  NAV_LINKS,
  SERVICE_OPTIONS,
  TESTIMONIALS,
  VALUE_PILLARS,
} from './data/siteData';
import { SetuLogo } from './components/SetuLogo';
import { IndustryVisual } from './components/IndustryVisual';
import { MetricsStrip } from './components/MetricsStrip';
import { ContactForm } from './components/ContactForm';
import { ContactModal } from './components/ContactModal';

const PILLAR_ICONS = {
  Handshake,
  Award,
  Building2,
};

const SOLUTION_ICONS = {
  Layers,
  Cpu,
  Code2,
  ShieldCheck,
};

const SERVICE_ICONS = {
  Rocket,
  Headphones,
  Compass,
  Wrench,
  RefreshCw,
  Users,
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeIndustryId, setActiveIndustryId] = useState(INDUSTRIES[0].id);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  const activeIndustry =
    INDUSTRIES.find((item) => item.id === activeIndustryId) ?? INDUSTRIES[0];

  const openConsultation = (serviceName?: string) => {
    setSelectedService(serviceName || SERVICE_OPTIONS[0]);
    setModalOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* 1. Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Brand Zone */}
          <a
            href="#top"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-md"
            aria-label="Setu Consultancy Home"
          >
            <SetuLogo variant="dark" />
          </a>

          {/* Navigation Zone */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#EA580C] after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Zone */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openConsultation(SERVICE_OPTIONS[0])}
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C2410C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 transition-colors whitespace-nowrap shrink-0"
            >
              Get in Touch
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-50 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-6 py-4 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F172A] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => openConsultation(SERVICE_OPTIONS[0])}
                className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C] transition-colors"
              >
                Get in Touch
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* 2. Hero Section */}
        <section className="relative overflow-hidden bg-[#0F172A] text-white">
          {!heroImgFailed && (
            <img
              src={BRAND.heroImage}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
            />
          )}
          {/* Measured dark navy scrim for strong text legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/88 to-[#0F172A]/50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/30"
          />

          <div className="relative mx-auto flex min-h-[580px] max-w-6xl flex-col justify-center px-6 py-20 lg:min-h-[650px] lg:py-28">
            <div className="max-w-3xl">
              <p className="text-sm font-medium tracking-wide text-[#FB923C]">
                {BRAND.tagline}
              </p>

              <h1
                className="mt-4 font-extrabold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.15rem, 4.4vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Revolutionize Your Business with Setu Consultancy’s SAP Expertise
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Drive growth and efficiency with custom SAP solutions built to bridge your operations with tomorrow’s technology.
              </p>

              {/* Unboxed Trust Badge Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
                <span>ISO-Aligned Processes</span>
                <span aria-hidden="true" className="text-[#EA580C]">|</span>
                <span>5+ Years Core Expertise</span>
                <span aria-hidden="true" className="text-[#EA580C]">|</span>
                <span>End-to-End S/4HANA &amp; ECC Delivery</span>
              </div>

              {/* Primary + Secondary CTAs */}
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#solutions"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#C2410C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A] transition-colors whitespace-nowrap"
                >
                  Explore Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => openConsultation('General Consultation')}
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A] transition-colors whitespace-nowrap"
                >
                  Book a Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. About Us & 3 Value Pillars */}
        <section id="about" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-semibold text-[#EA580C]">About Setu Consultancy</p>
                <h2
                  className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  The bridge between complex enterprise operations and dependable SAP execution
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600">
                  In Sanskrit, <span className="font-semibold text-[#0F172A]">Setu</span> means bridge. Founded in India, Setu Consultancy connects ambitious mid-market and enterprise organizations with practical digital transformation—without the overhead and slow handoffs of oversized legacy integrators.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Every engagement is guided by hands-on senior leadership and an agile delivery model that aligns functional business reality with clean, upgrade-safe technical engineering across S/4HANA and ECC landscapes.
                </p>

                <div className="mt-7 flex items-center gap-6 border-t border-slate-200 pt-6 text-sm">
                  <div>
                    <p className="font-semibold text-[#0F172A]">Hands-On Leadership</p>
                    <p className="mt-0.5 text-slate-500">Direct principal involvement</p>
                  </div>
                  <div className="h-9 w-px bg-slate-200" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F172A]">Agile Delivery</p>
                    <p className="mt-0.5 text-slate-500">Iterative milestones &amp; sign-offs</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  {!aboutImgFailed ? (
                    <img
                      src={BRAND.aboutImage}
                      alt="Setu Consultancy senior SAP advisors reviewing enterprise architecture in a boardroom"
                      referrerPolicy="no-referrer"
                      onError={() => setAboutImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-8 text-center">
                      <SetuLogo variant="dark" />
                      <p className="mt-3 max-w-sm text-sm text-slate-600">
                        {BRAND.tagline}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 3 Value Pillar Cards */}
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {VALUE_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.iconName];
                return (
                  <article
                    key={pillar.id}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-7 transition-colors hover:border-slate-300"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{pillar.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Core Solutions / Products (Card Grid) */}
        <section
          id="solutions"
          className="border-y border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#EA580C]">Core Solutions</p>
              <h2
                className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                SAP platforms and capabilities built for operational reliability
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                From full S/4HANA transitions to specialized ABAP extensions and round-the-clock AMS coverage, we focus on measurable stability and adoption.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CORE_SOLUTIONS.map((solution) => {
                const Icon = SOLUTION_ICONS[solution.iconName];
                return (
                  <article
                    key={solution.id}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA580C]/50 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#EA580C]/10 text-[#EA580C] transition-colors group-hover:bg-[#EA580C] group-hover:text-white">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0F172A]">
                        {solution.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {solution.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                      <span className="text-xs font-medium text-slate-500">
                        {solution.highlights}
                      </span>
                      <button
                        type="button"
                        onClick={() => openConsultation(solution.serviceOption)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] transition-colors whitespace-nowrap"
                      >
                        Discuss Solution
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Comprehensive Services Section (2x3 Grid) */}
        <section id="services" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#EA580C]">Comprehensive Services</p>
                <h2
                  className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Full-lifecycle SAP services tailored to your roadmap
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-600">
                Engage Setu for a complete project mandate or plug specialized consultants directly into your existing IT team.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COMPREHENSIVE_SERVICES.map((service) => {
                const Icon = SERVICE_ICONS[service.iconName];
                return (
                  <article
                    key={service.number}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:border-slate-300 hover:bg-[#F8FAFC]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="tabular-nums text-xs font-semibold text-slate-400">
                          {service.number}
                        </span>
                        <Icon
                          className="h-5 w-5 text-[#0F172A] transition-colors group-hover:text-[#EA580C]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{service.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openConsultation(service.title)}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#EA580C] transition-colors w-fit"
                    >
                      Request Scope
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Industry-Specific Solutions (Interactive Tabs) */}
        <section
          id="industries"
          className="border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#EA580C]">Industry Expertise</p>
              <h2
                className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Domain-ready templates solving real sector bottlenecks
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Select an industry to see how Setu Consultancy maps SAP processes to day-to-day operational realities.
              </p>
            </div>

            {/* Interactive Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Industries served"
              className="mt-10 flex flex-wrap gap-2 border-b border-slate-200 pb-4"
            >
              {INDUSTRIES.map((industry) => {
                const isActive = industry.id === activeIndustryId;
                return (
                  <button
                    key={industry.id}
                    type="button"
                    role="tab"
                    id={`tab-${industry.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${industry.id}`}
                    onClick={() => setActiveIndustryId(industry.id)}
                    className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                      isActive
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-[#0F172A]'
                    }`}
                  >
                    {industry.label}
                  </button>
                );
              })}
            </div>

            {/* Active Industry Panel */}
            <div
              role="tabpanel"
              id={`panel-${activeIndustry.id}`}
              aria-labelledby={`tab-${activeIndustry.id}`}
              className="mt-8 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="text-xs font-semibold text-[#EA580C]">
                    {activeIndustry.label} · {activeIndustry.modules}
                  </p>
                  <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F172A]">
                    {activeIndustry.headline}
                  </h3>

                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
                    <div>
                      <p className="font-semibold text-[#0F172A]">Operational Challenge</p>
                      <p className="mt-1">{activeIndustry.challenge}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#0F172A]">Setu SAP Approach</p>
                      <p className="mt-1">{activeIndustry.solution}</p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                    {activeIndustry.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => openConsultation('ERP Consulting Services')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C] transition-colors whitespace-nowrap"
                  >
                    Discuss {activeIndustry.label} Needs
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <IndustryVisual key={activeIndustry.id} industry={activeIndustry} />
              </div>
            </div>
          </div>
        </section>

        {/* 7. Metrics Counter Strip ("At a Glance") */}
        <MetricsStrip />

        {/* 8. Client Testimonials */}
        <section id="testimonials" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#EA580C]">Client Testimonials</p>
              <h2
                className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Trusted by operations and IT leaders who value clarity
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-7"
                >
                  <div>
                    <Quote
                      className="h-6 w-6 text-[#EA580C]/70"
                      aria-hidden="true"
                    />
                    <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 border-t border-slate-200 pt-5">
                    <p className="text-sm font-bold text-[#0F172A]">{item.name}</p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {item.role}, {item.company}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#EA580C]">
                      {item.engagement}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 9a. Anchor-Linked Lead Capture Contact Section */}
        <section
          id="contact"
          className="border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold text-[#EA580C]">Start a Conversation</p>
                <h2
                  className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Let’s discuss your SAP priorities
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Whether you are planning an S/4HANA conversion, stabilizing existing modules, or seeking experienced ABAP specialists, our team responds promptly with practical next steps.
                </p>

                <dl className="mt-8 space-y-4 border-t border-slate-200 pt-8 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F172A]">Location</dt>
                      <dd className="text-slate-600">{BRAND.location}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F172A]">Email</dt>
                      <dd>
                        <a
                          href={`mailto:${BRAND.email}`}
                          className="text-slate-600 hover:text-[#EA580C] transition-colors"
                        >
                          {BRAND.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0F172A]">Phone / WhatsApp</dt>
                      <dd>
                        <a
                          href={BRAND.phoneHref}
                          className="tabular-nums text-slate-600 hover:text-[#EA580C] transition-colors"
                        >
                          {BRAND.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
                <ContactForm initialService={selectedService} idPrefix="section" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9b. 4-Column Footer */}
      <footer className="bg-[#0F172A] text-slate-300">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Bio & Social */}
            <div className="space-y-4">
              <SetuLogo variant="light" />
              <p className="text-sm leading-relaxed text-slate-400">
                {BRAND.tagline}. Delivering dependable S/4HANA, ECC, integration, and managed support engagements from India.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="#contact"
                  aria-label="Connect on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-[#EA580C] hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  aria-label="Email Setu Consultancy"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-[#EA580C] hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Setu Consultancy"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-[#EA580C] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Solutions */}
            <div>
              <h3 className="text-sm font-semibold text-white">Solutions</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                {CORE_SOLUTIONS.map((sol) => (
                  <li key={sol.id}>
                    <a
                      href="#solutions"
                      className="hover:text-white transition-colors"
                    >
                      {sol.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h3 className="text-sm font-semibold text-white">Services</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                {COMPREHENSIVE_SERVICES.map((svc) => (
                  <li key={svc.number}>
                    <a
                      href="#services"
                      className="hover:text-white transition-colors"
                    >
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div>
              <h3 className="text-sm font-semibold text-white">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <span>{BRAND.location}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {BRAND.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <a
                    href={BRAND.phoneHref}
                    className="tabular-nums hover:text-white transition-colors"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Setu Consultancy. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#about" className="hover:text-slate-300 transition-colors">
                About
              </a>
              <a href="#industries" className="hover:text-slate-300 transition-colors">
                Industries
              </a>
              <a href="#contact" className="hover:text-slate-300 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Setu Consultancy on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg shadow-slate-900/20 hover:bg-[#15803D] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 transition-all"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>

      {/* Consultation Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
}
