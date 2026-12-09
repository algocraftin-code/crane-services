import React, { useEffect, useState } from 'react';
import { MapPin, X, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import SmartImage from './SmartImage';

export default function WorkPhotoMarquee({ photos }) {
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    if (selectedIdx === null || !photos?.length) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') setSelectedIdx((i) => (i + 1) % photos.length);
      if (e.key === 'ArrowLeft') setSelectedIdx((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, photos]);

  if (!photos || photos.length === 0) return null;

  const looped = [...photos, ...photos];
  const selected = selectedIdx !== null ? photos[selectedIdx] : null;

  return (
    <div className="relative">
      <div className="marquee-wrapper overflow-hidden py-3">
        <div className="marquee-track gap-6">
          {looped.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx % photos.length)}
              className="group relative w-72 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#111726] text-left shadow-xl transition duration-300 hover:-translate-y-1.5 hover:border-amber-400/70 sm:w-80"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <SmartImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-transparent" />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/75 text-amber-400 opacity-0 backdrop-blur transition group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                {item.tonnage && (
                  <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-950">
                    {item.tonnage}
                  </span>
                )}
              </div>

              <div className="p-4">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                  {item.category.replace('_', ' ')}
                </span>
                <h3 className="font-display mt-0.5 truncate text-xl font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span className="truncate">{item.location}</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Side edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#070A10] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#070A10] to-transparent sm:w-24" />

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
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedIdx((i) => (i - 1 + photos.length) % photos.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-slate-950/80 p-2.5 text-white backdrop-blur transition hover:bg-amber-400 hover:text-slate-950"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setSelectedIdx((i) => (i + 1) % photos.length)}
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
