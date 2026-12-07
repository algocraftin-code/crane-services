import React, { useState } from 'react';
import { MapPin, X, Maximize2 } from 'lucide-react';
import SmartImage from './SmartImage';

export default function WorkPhotoMarquee({ photos }) {
  const [selected, setSelected] = useState(null);
  if (!photos || photos.length === 0) return null;

  const looped = [...photos, ...photos];

  return (
    <div className="relative">
      <div className="marquee-wrapper overflow-hidden py-3">
        <div className="marquee-track gap-6">
          {looped.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              onClick={() => setSelected(item)}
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
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#0B0F17] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0B0F17] to-transparent sm:w-24" />

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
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
