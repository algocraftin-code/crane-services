import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Layers, ShieldCheck, Wrench, Clock, PhoneCall, MessageCircle, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import SmartImage from '../components/SmartImage';
import TiltCard from '../components/TiltCard';

const SERVICE_ICONS = [Truck, Layers, ShieldCheck, Wrench, Clock, PhoneCall];

export default function ServicesPage({ config, services }) {
  const openWhatsApp = (serviceName) => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hello ${config.companyName}, I would like details about ${serviceName}.`
    );
    window.open(`https://wa.me/${clean}?text=${text}`, '_blank', 'noopener');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 animate-fade-up">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
          What We Offer
        </span>
        <h1 className="font-display mt-2 text-4xl font-extrabold uppercase text-white sm:text-5xl">
          Our Crane &amp; Lifting Services
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          Reliable Escorts F15 &amp; ACE Hydra rentals, PEB erection, DG lifting, and 24/7 recovery tailored to your schedule.
        </p>
      </div>

      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {services.map((srv, idx) => {
          const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
          return (
            <Reveal key={srv.id} delay={idx * 70}>
              <TiltCard maxTilt={5} className="h-full rounded-2xl">
                <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111726] transition-all duration-300 hover:border-amber-400/60 hover:shadow-2xl hover:shadow-amber-500/10">
                  <div>
                    <div className="relative h-48 overflow-hidden bg-slate-900">
                      <SmartImage
                        src={srv.imageUrl}
                        alt={srv.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111726] via-[#111726]/25 to-transparent" />
                      <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg transition duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="absolute right-4 top-4 rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-extrabold uppercase text-amber-300 backdrop-blur">
                        {srv.badge}
                      </span>
                    </div>

                    <div className="p-6 pb-2">
                      <h2 className="font-display text-2xl font-extrabold uppercase text-white transition group-hover:text-amber-400">
                        {srv.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {srv.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-6 pt-5">
                    <Link
                      to={`/quote?service=${encodeURIComponent(srv.title)}`}
                      className="btn-shimmer flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-3 text-xs font-extrabold uppercase text-slate-950 transition hover:brightness-105"
                    >
                      Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openWhatsApp(srv.title)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold uppercase text-white transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </button>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
