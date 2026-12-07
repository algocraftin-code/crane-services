import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import SmartImage from '../components/SmartImage';
import TiltCard from '../components/TiltCard';

export default function EquipmentPage({ cranes }) {
  const [filter, setFilter] = useState('ALL');
  const visibleCranes = cranes.filter((c) => {
    if (filter === 'ALL') return true;
    if (filter === 'AVAILABLE') return c.status === 'AVAILABLE';
    return c.type === filter;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 animate-fade-up">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
            Our Fleet
          </span>
          <h1 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
            Hydra &amp; Farana Equipment
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Well-maintained, load-tested mobile cranes supplied with certified operators.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-[#111726] p-1.5">
          {[
            { id: 'ALL', label: 'All Fleet' },
            { id: 'HYDRA', label: 'Hydra' },
            { id: 'FARANA', label: 'Farana' },
            { id: 'AVAILABLE', label: 'Available' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold uppercase transition ${
                filter === t.id
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {visibleCranes.map((crane, idx) => (
          <Reveal key={crane.id} delay={idx * 80}>
            <TiltCard maxTilt={5} className="h-full rounded-2xl">
              <div className="group grid h-full overflow-hidden rounded-2xl border border-white/10 bg-[#111726] transition-all duration-300 hover:border-amber-400/60 hover:shadow-2xl sm:grid-cols-5">
                <div className="relative overflow-hidden bg-slate-900 sm:col-span-2">
                  <SmartImage
                    src={crane.imageUrl}
                    alt={crane.modelName}
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-full"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-3">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase text-amber-400">
                        {crane.type} CRANE
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase ${
                          crane.status === 'AVAILABLE'
                            ? 'border border-emerald-500/40 bg-emerald-500/20 text-emerald-300'
                            : 'border border-amber-500/40 bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {crane.status.replace('_', ' ')}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-extrabold text-white">
                      {crane.modelName}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {crane.description}
                    </p>

                    <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-slate-950/80 p-3.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Lifting Capacity:</span>
                        <span className="font-bold text-amber-400">{crane.capacity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Max Boom Reach:</span>
                        <span className="font-bold text-white">{crane.boomLength}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Operator Included:</span>
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Yes
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/quote?crane=${encodeURIComponent(`${crane.modelName} (${crane.capacity})`)}`}
                    className="btn-shimmer mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-3 text-xs font-extrabold uppercase text-slate-950 transition hover:brightness-105"
                  >
                    Request Quote For This Crane <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
