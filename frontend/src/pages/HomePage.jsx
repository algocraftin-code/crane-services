import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneCall,
  MessageCircle,
  FileText,
  ArrowRight,
  ShieldCheck,
  Clock,
  Wrench,
  Truck,
  Layers,
  Award,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Eye,
} from 'lucide-react';
import { TESTIMONIALS } from '../data/initialData';
import { Reveal, AnimatedCounter } from '../components/MotionPrimitives';
import CraneShowcaseCard from '../components/CraneShowcaseCard';
import CraneEstimator from '../components/CraneEstimator';
import CraneDetailModal from '../components/CraneDetailModal';
import SafetyTicker from '../components/SafetyTicker';
import TiltCard from '../components/TiltCard';
import SmartImage from '../components/SmartImage';
import WorkPhotoMarquee from '../components/WorkPhotoMarquee';

const SERVICE_ICONS = [Truck, Layers, ShieldCheck, Wrench, Clock, PhoneCall];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Share Lift Details',
    desc: 'Tell us load weight, site location, and required date via Call, WhatsApp, or Quote form.',
  },
  {
    num: '02',
    title: 'Rig Selection & Quote',
    desc: 'We match the ideal Escorts F15 or ACE Hydra crane with transparent shift or monthly rates.',
  },
  {
    num: '03',
    title: 'Rapid Site Dispatch',
    desc: 'Load-tested crane arrives on site with an experienced certified operator and rigging gear.',
  },
  {
    num: '04',
    title: 'Safe Lift Execution',
    desc: 'Precision hoisting, unloading, or structural placement with zero-incident safety focus.',
  },
];

export default function HomePage({ config, cranes, services, media, gallery }) {
  const [fleetFilter, setFleetFilter] = useState('ALL');
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [activeCraneModal, setActiveCraneModal] = useState(null);

  const slides = media?.heroSlides?.length ? media.heroSlides : [];

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const openWhatsApp = () => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hello ${config.companyName}, I need a quote for crane services.`
    );
    window.open(`https://wa.me/${clean}?text=${text}`, '_blank', 'noopener');
  };

  const availableCount = cranes.filter((c) => c.status === 'AVAILABLE').length;
  const filteredCranes = cranes.filter((c) => {
    if (fleetFilter === 'ALL') return true;
    if (fleetFilter === 'AVAILABLE') return c.status === 'AVAILABLE';
    return c.type === fleetFilter;
  });

  const currentSlide = slides[heroSlideIdx];

  return (
    <div className="overflow-x-clip">
      {/* 1. CINEMATIC STUDIO HERO WITH TIMED SLIDE PROGRESS */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#070A10]">
        {slides.map((slide, idx) => (
          <img
            key={slide.id || idx}
            src={slide.url}
            alt={slide.label || 'Hydra and Farana Cranes'}
            className={`animate-ken-burns absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              idx === heroSlideIdx ? 'opacity-42' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070A10] via-[#070A10]/85 to-[#070A10]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A10] via-transparent to-transparent" />
        <div className="hero-spotlight pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          {/* Left Headline & CTAs */}
          <div className="lg:col-span-7">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-300 backdrop-blur-md">
              <span className="h-2 w-2 animate-ping rounded-full bg-amber-400" />
              <span>Industrial Lifting · Crane Rental · 24/7 Recovery</span>
            </div>

            <h1 className="animate-fade-up font-display mt-6 text-5xl font-extrabold uppercase leading-[0.95] text-white sm:text-6xl lg:text-[78px]">
              Heavy-Duty{' '}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Hydra &amp; Farana
              </span>{' '}
              Crane Services
            </h1>

            <p className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {config.companyName} deploys load-tested Escorts F15 4x4 &amp; ACE Hydra cranes with certified operators for PEB erection, DG &amp; machinery shifting, pipeline lowering, and 24/7 highway recovery.
            </p>

            <div className="animate-fade-up mt-8 flex flex-wrap gap-3.5">
              <a
                href={`tel:${config.phone}`}
                className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-slate-950 shadow-xl shadow-amber-500/25 transition hover:-translate-y-0.5"
              >
                <PhoneCall className="h-5 w-5" /> Call Dispatch
              </a>
              <button
                type="button"
                onClick={openWhatsApp}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-500"
              >
                <MessageCircle className="h-5 w-5" /> WhatsApp Quote
              </button>
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-amber-400/50 hover:bg-white/10"
              >
                <FileText className="h-5 w-5 text-amber-400" /> Request Quote
              </Link>
            </div>

            {/* Trust Points + Timed Slide Control */}
            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-400" /> Load-Tested Machinery
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-400" /> Certified Operators
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-400" /> {availableCount} Units Ready
                </span>
              </div>

              {slides.length > 1 && (
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/75 px-3.5 py-2 backdrop-blur-md">
                  <button
                    type="button"
                    aria-label="Previous hero photo"
                    onClick={() =>
                      setHeroSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                    }
                    className="cursor-pointer text-slate-400 transition hover:text-amber-400"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-[120px]">
                    <div className="truncate text-[10px] font-bold uppercase tracking-wider text-slate-300">
                      {currentSlide?.label || `Slide ${heroSlideIdx + 1}`}
                    </div>
                    <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        key={heroSlideIdx}
                        className="animate-slide-progress h-full w-full bg-gradient-to-r from-amber-400 to-orange-500"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Next hero photo"
                    onClick={() => setHeroSlideIdx((prev) => (prev + 1) % slides.length)}
                    className="cursor-pointer text-slate-400 transition hover:text-amber-400"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Interactive Crane Showcase */}
          <div className="animate-fade-up lg:col-span-5">
            <CraneShowcaseCard availableCount={availableCount} cranes={cranes} />
          </div>
        </div>
      </section>

      {/* 2. CAPABILITY & SAFETY TICKER */}
      <SafetyTicker />

      {/* 3. ASYMMETRIC BENTO HIGHLIGHTS GRID */}
      <section className="section-ambient mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Large Featured Photo Bento Card */}
          <Reveal className="lg:col-span-6">
            <TiltCard maxTilt={4} className="h-full rounded-3xl">
              <div className="relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-7 shadow-2xl">
                <SmartImage
                  src={media?.aboutImage || '/images/pipeline-dual-f15.jpg'}
                  alt="Dual Crane Heavy Lifting"
                  className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070A10] via-[#070A10]/60 to-transparent" />
                <div className="relative z-10">
                  <span className="rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-950">
                    Tandem &amp; Solo Operations
                  </span>
                  <h2 className="font-display mt-3 text-3xl font-extrabold uppercase text-white sm:text-4xl">
                    Built for Heavy Industrial Sites &amp; Emergency Rescues
                  </h2>
                  <p className="mt-2 max-w-lg text-xs leading-relaxed text-slate-300 sm:text-sm">
                    Serving {config.serviceArea} with shift, daily, and monthly mobile crane contracts.
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* 3 Compact Animated Metric Bento Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            <Reveal delay={80}>
              <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6 transition hover:border-amber-400/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400">
                  <Award className="h-6 w-6" />
                </div>
                <div className="mt-6">
                  <div className="font-display text-4xl font-extrabold text-white">
                    <AnimatedCounter target={config.experienceYears} suffix="+ Years" />
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Industrial Lifting Track Record
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="glass-panel flex h-full flex-col justify-between rounded-3xl p-6 transition hover:border-emerald-400/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="mt-6">
                  <div className="font-display text-4xl font-extrabold text-white">
                    24/7 Live
                  </div>
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Rapid On-Site Mobilization
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200} className="sm:col-span-2">
              <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6 transition hover:border-amber-400/40">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400">
                    <Wrench className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="font-display text-4xl font-extrabold text-white">
                      <AnimatedCounter target={config.projectsCompleted} suffix="+ Lifts" />
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Completed Safely Across Steel Sheds, Plants &amp; Highways
                    </div>
                  </div>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase text-amber-300 transition hover:bg-amber-400 hover:text-slate-950"
                >
                  About Us <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE CRANE SELECTOR */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <CraneEstimator config={config} cranes={cranes} />
        </Reveal>
      </section>

      {/* 5. SERVICES WITH ANIMATED PHOTO HEADERS */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
                Our Expertise
              </span>
              <h2 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
                Crane &amp; Heavy Lifting Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase text-amber-400 transition hover:text-amber-300"
            >
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((srv, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <Reveal key={srv.id} delay={idx * 70}>
                <TiltCard maxTilt={5} className="h-full rounded-2xl">
                  <div className="glass-panel group flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-all duration-300 hover:border-amber-400/60">
                    <div>
                      <div className="relative h-44 overflow-hidden bg-slate-900">
                        <SmartImage
                          src={srv.imageUrl}
                          alt={srv.title}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1320] via-[#0D1320]/25 to-transparent" />
                        <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg transition duration-300 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="absolute right-4 top-4 rounded-full border border-amber-400/35 bg-slate-950/80 px-3 py-1 text-[10px] font-extrabold uppercase text-amber-300 backdrop-blur">
                          {srv.badge}
                        </span>
                      </div>

                      <div className="p-6 pb-4">
                        <h3 className="font-display text-2xl font-extrabold uppercase text-white transition group-hover:text-amber-400">
                          {srv.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {srv.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <Link
                        to={`/quote?service=${encodeURIComponent(srv.title)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400 transition group-hover:translate-x-1"
                      >
                        Enquire Now <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 6. 3D TILT FLEET SHOWCASE WITH QUICK-SPEC MODAL */}
      <section className="border-y border-white/10 bg-[#0B101B] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
                  Equipment Fleet
                </span>
                <h2 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
                  Hydra &amp; Farana Cranes
                </h2>
              </div>

              <div className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-slate-950/80 p-1.5">
                {[
                  { id: 'ALL', label: 'All Cranes' },
                  { id: 'HYDRA', label: 'Hydra' },
                  { id: 'FARANA', label: 'Farana' },
                  { id: 'AVAILABLE', label: 'Available' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFleetFilter(tab.id)}
                    className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold uppercase transition ${
                      fleetFilter === tab.id
                        ? 'bg-amber-400 text-slate-950 shadow'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCranes.map((crane, idx) => (
              <Reveal key={crane.id} delay={idx * 70}>
                <TiltCard maxTilt={7} className="h-full rounded-2xl">
                  <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#070A10] transition-all duration-300 hover:border-amber-400/60 hover:shadow-2xl hover:shadow-black/60">
                    <div>
                      <div className="relative h-48 overflow-hidden bg-slate-900">
                        <SmartImage
                          src={crane.imageUrl}
                          alt={crane.modelName}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070A10] via-transparent to-transparent" />
                        <span
                          className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase shadow ${
                            crane.status === 'AVAILABLE'
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-amber-500 text-slate-950'
                          }`}
                        >
                          {crane.status.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="p-5">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                          {crane.type} CRANE
                        </span>
                        <h3 className="font-display mt-0.5 text-2xl font-extrabold text-white">
                          {crane.modelName}
                        </h3>
                        <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs text-slate-300">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Lifting Capacity</span>
                            <strong className="text-amber-400">{crane.capacity}</strong>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Boom Length</span>
                            <strong className="text-white">{crane.boomLength}</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 p-5 pt-0">
                      <button
                        type="button"
                        onClick={() => setActiveCraneModal(crane)}
                        aria-label={`Inspect specs for ${crane.modelName}`}
                        className="cursor-pointer rounded-xl border border-white/10 bg-slate-900 px-3 py-3 text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
                        title="Quick Specs"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <Link
                        to={`/quote?crane=${encodeURIComponent(`${crane.modelName} (${crane.capacity})`)}`}
                        className="btn-shimmer flex-1 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-3 text-center text-xs font-extrabold uppercase text-slate-950 transition hover:brightness-105"
                      >
                        Book Crane
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ANIMATED WORK GALLERY MARQUEE */}
      <section className="py-20">
        <div className="mx-auto mb-8 flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
              Live Project Showcase
            </span>
            <h2 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
              Recent On-Site Lifting
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-bold uppercase text-amber-400 hover:text-amber-300"
          >
            Open Full Gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <WorkPhotoMarquee photos={gallery} />
      </section>

      {/* 8. 4-STEP DISPATCH PROCESS */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
              Fast &amp; Hassle-Free
            </span>
            <h2 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
              How Crane Dispatch Works
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((st, idx) => (
            <Reveal key={st.num} delay={idx * 90}>
              <div className="glass-panel relative h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-amber-400/50">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 font-display text-xl font-extrabold text-slate-950 shadow-lg shadow-amber-500/20">
                  {st.num}
                </div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-white">
                  {st.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{st.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 9. TESTIMONIALS + BOTTOM CTA */}
      <section className="border-t border-white/10 bg-[#0B101B] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display mb-12 text-center text-4xl font-extrabold uppercase text-white sm:text-5xl">
              Trusted by Industrial Clients
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.id} delay={idx * 90}>
                <div className="glass-panel h-full rounded-2xl p-7 transition hover:border-amber-400/40">
                  <div className="mb-3 text-sm tracking-widest text-amber-400">★★★★★</div>
                  <p className="text-sm italic leading-relaxed text-slate-300">"{t.quote}"</p>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="text-sm font-bold text-white">{t.clientName}</div>
                    <div className="text-xs text-slate-400">{t.company}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 p-8 text-slate-950 shadow-2xl sm:flex-row sm:p-10">
              <div>
                <h3 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">
                  Need a Hydra or Farana Crane Today?
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Instant rate estimate and 24/7 mobilization across {config.serviceArea}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${config.phone}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-xs font-extrabold uppercase text-amber-400 transition hover:bg-slate-800"
                >
                  <PhoneCall className="h-4 w-4" /> Call Dispatch
                </a>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-950 px-6 py-3.5 text-xs font-extrabold uppercase text-slate-950 transition hover:bg-slate-950 hover:text-white"
                >
                  Get Free Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CraneDetailModal
        crane={activeCraneModal}
        config={config}
        onClose={() => setActiveCraneModal(null)}
      />
    </div>
  );
}
