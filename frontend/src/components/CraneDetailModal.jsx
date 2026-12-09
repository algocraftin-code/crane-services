import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, ArrowRight, MessageCircle, ShieldCheck, Gauge, Zap } from 'lucide-react';
import SmartImage from './SmartImage';

export default function CraneDetailModal({ crane, config, onClose }) {
  useEffect(() => {
    if (!crane) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [crane, onClose]);

  if (!crane) return null;

  const openWhatsApp = () => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${config.companyName}, I want to book ${crane.modelName} (${crane.capacity}).`
    );
    window.open(`https://wa.me/${clean}?text=${msg}`, '_blank', 'noopener');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="animate-fade-up glass-panel w-full max-w-2xl overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 overflow-hidden bg-slate-950 sm:h-72">
          <SmartImage
            src={crane.imageUrl}
            alt={crane.modelName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E17] via-transparent to-black/40" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="absolute right-4 top-4 cursor-pointer rounded-xl border border-white/15 bg-slate-950/80 p-2 text-slate-200 backdrop-blur transition hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="rounded-full bg-amber-400 px-3 py-0.5 text-[10px] font-extrabold uppercase text-slate-950">
                {crane.type} CRANE
              </span>
              <h3 className="font-display mt-1.5 text-3xl font-extrabold uppercase text-white">
                {crane.modelName}
              </h3>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase ${
                crane.status === 'AVAILABLE'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-amber-500 text-slate-950'
              }`}
            >
              {crane.status.replace('_', ' ')}
            </span>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <p className="text-sm leading-relaxed text-slate-300">{crane.description}</p>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3.5">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-400">
                <Gauge className="h-3.5 w-3.5 text-amber-400" /> Capacity
              </div>
              <div className="mt-1 text-base font-extrabold text-amber-400">{crane.capacity}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3.5">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-400">
                <Zap className="h-3.5 w-3.5 text-amber-400" /> Boom Reach
              </div>
              <div className="mt-1 text-sm font-extrabold text-white">{crane.boomLength}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3.5">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Safety
              </div>
              <div className="mt-1 text-sm font-extrabold text-emerald-300">Load-Tested</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Certified Operator Included
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Shift / Daily / Monthly Plans
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to={`/quote?crane=${encodeURIComponent(`${crane.modelName} (${crane.capacity})`)}`}
              onClick={onClose}
              className="btn-shimmer flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-3.5 text-xs font-extrabold uppercase tracking-wider text-slate-950"
            >
              Book This Crane <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={openWhatsApp}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-xs font-bold uppercase text-white transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
