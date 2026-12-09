import React, { useEffect, useState } from 'react';
import { MapPin, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import SmartImage from '../components/SmartImage';
import TiltCard from '../components/TiltCard';

export default function GalleryPage({ gallery = [] }) {
  const [filter, setFilter] = useState('ALL');
  const [selectedIdx, setSelectedIdx] = useState(null);
  const items = gallery.filter((g) => filter === 'ALL' || g.category === filter);

  useEffect(() => {
    if (selectedIdx === null || items.length === 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') setSelectedIdx((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setSelectedIdx((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, items.length]);

  const selected = selectedIdx !== null ? items[selectedIdx] : null;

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
              onClick={() => {
                setFilter(cat);
                setSelectedIdx(null);
              }}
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
                onClick={() => setSelectedIdx(idx)}
                className="glass-panel group w-full cursor-pointer overflow-hidden rounded-2xl text-left transition-all duration-300 hover:border-amber-400/60"
              >
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <SmartImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1320] via-transparent to-transparent" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="animate-fade-up glass-panel relative w-full max-w-3xl overflow-hidden rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-950">
              <img
                src={selected.imageUrl}
                alt={selected.title}
                className="max-h-[68vh] w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                className="absolute right-3 top-3 z-10 cursor-pointer rounded-xl border border-white/15 bg-slate-950/80 p-2 text-slate-200 backdrop-blur transition hover:text-white"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedIdx((i) => (i - 1 + items.length) % items.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/80 p-2.5 text-white backdrop-blur transition hover:bg-amber-400 hover:text-slate-950"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setSelectedIdx((i) => (i + 1) % items.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/80 p-2.5 text-white backdrop-blur transition hover:bg-amber-400 hover:text-slate-950"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-6">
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
          </div>
        </div>
      )}
    </div>
  );
}
