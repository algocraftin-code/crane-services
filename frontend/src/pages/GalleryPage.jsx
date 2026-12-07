import React, { useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import SmartImage from '../components/SmartImage';
import TiltCard from '../components/TiltCard';

export default function GalleryPage({ gallery = [] }) {
  const [filter, setFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);
  const items = gallery.filter((g) => filter === 'ALL' || g.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 animate-fade-up">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
            Working-Site Photos
          </span>
          <h1 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
            Project &amp; Work Gallery
          </h1>
        </div>

        <div className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-[#111726] p-1.5">
          {['ALL', 'HYDRA', 'FARANA', 'HEAVY_LIFTING'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold uppercase transition ${
                filter === cat
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 70}>
            <TiltCard maxTilt={6} className="rounded-2xl">
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#111726] text-left transition-all duration-300 hover:border-amber-400/60 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <SmartImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111726] via-transparent to-transparent" />
                  {item.tonnage && (
                    <span className="absolute right-3 top-3 rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-bold text-amber-400 backdrop-blur">
                      {item.tonnage}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-extrabold uppercase text-amber-400">
                    {item.category.replace('_', ' ')}
                  </span>
                  <h3 className="font-display mt-0.5 text-xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" /> {item.location}
                  </p>
                </div>
              </button>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="animate-fade-up w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#111726] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.imageUrl}
              alt={selected.title}
              className="max-h-[65vh] w-full object-cover"
            />
            <div className="flex items-center justify-between gap-4 p-6">
              <div>
                <div className="text-xs font-extrabold uppercase text-amber-400">
                  {selected.category.replace('_', ' ')} {selected.tonnage ? `· ${selected.tonnage}` : ''}
                </div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  {selected.title}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" /> {selected.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer rounded-xl border border-white/15 bg-slate-900 p-2.5 text-slate-300 hover:text-white"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
