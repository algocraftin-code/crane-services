import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sliders, CheckCircle2, ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import SmartImage from './SmartImage';

const SITE_TYPES = [
  { id: 'FACTORY', label: 'Factory / Tight Bay' },
  { id: 'ERECTION', label: 'PEB / Steel Erection' },
  { id: 'YARD', label: 'Open Yard / Highway' },
];

const TONNAGE_PRESETS = [5, 10, 12, 14, 15, 20];

export default function CraneEstimator({ config, cranes = [] }) {
  const [tonnage, setTonnage] = useState(14);
  const [siteType, setSiteType] = useState('FACTORY');
  const [duration, setDuration] = useState('1 Shift (8 Hours)');

  const getRecommendation = () => {
    if (tonnage <= 12 && siteType === 'FACTORY') {
      return {
        model: 'ACE 12XW Hydra (12 Tons)',
        type: 'HYDRA CRANE',
        boom: '12.0m Hydraulic Boom',
        image:
          cranes.find((c) => c.modelName.includes('12XW'))?.imageUrl ||
          '/images/ace-12xw-dg-lift.jpg',
        reason: 'Best maneuverability inside compact factory bays and DG generator placement.',
      };
    }
    if (tonnage <= 14) {
      return {
        model: 'ACE 14XW Hydra (14 Tons)',
        type: 'HYDRA CRANE',
        boom: '14.0m Hydraulic Boom',
        image:
          cranes.find((c) => c.modelName.includes('14XW'))?.imageUrl ||
          '/images/ace-14xw-truss.jpg',
        reason: 'Ideal for industrial shed truss erection, yard shifting, and factory operations.',
      };
    }
    return {
      model: 'Escorts F15 4x4 Farana (14 Tons)',
      type: '4x4 FARANA CRANE',
      boom: '18.2m Telescopic Boom',
      image:
        cranes.find((c) => c.type === 'FARANA')?.imageUrl ||
        '/images/escorts-f15-fleet.jpg',
      reason: 'High-stability 4x4 pick-and-carry rig engineered for heavy pipelines and PEB erection.',
    };
  };

  const rec = getRecommendation();

  const sendEstimateWhatsApp = () => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${config.companyName}, I used the Crane Selector:\nLoad: ~${tonnage} Tons\nSite: ${siteType}\nDuration: ${duration}\nRecommended: ${rec.model}`
    );
    window.open(`https://wa.me/${clean}?text=${msg}`, '_blank', 'noopener');
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-10">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <Sliders className="h-3.5 w-3.5" /> Interactive Crane Selector
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold uppercase text-white sm:text-4xl">
              Match the Perfect Crane in Seconds
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Pick your load tonnage and site environment to preview our recommended rig instantly.
            </p>
          </div>

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase">
              <span className="text-slate-300">Approximate Load Weight</span>
              <div className="flex items-center gap-1.5">
                {TONNAGE_PRESETS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTonnage(t)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition ${
                      tonnage === t
                        ? 'bg-amber-400 text-slate-950 shadow'
                        : 'border border-white/10 bg-slate-950/70 text-slate-400 hover:text-white'
                    }`}
                  >
                    {t}T
                  </button>
                ))}
              </div>
            </div>
            <input
              type="range"
              min="2"
              max="25"
              value={tonnage}
              onChange={(e) => setTonnage(Number(e.target.value))}
              className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400"
            />
            <div className="mt-1.5 flex justify-between text-[11px] font-semibold text-slate-500">
              <span>2T Light</span>
              <span>Selected: {tonnage} Tons</span>
              <span>25T Heavy</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase text-slate-300">
                Work Environment
              </label>
              <div className="flex flex-wrap gap-2">
                {SITE_TYPES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSiteType(s.id)}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      siteType === s.id
                        ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                        : 'border-white/10 bg-slate-950/60 text-slate-400 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase text-slate-300">
                Rental Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3.5 py-2.5 text-xs font-semibold text-white outline-none focus:border-amber-400"
              >
                <option>1 Shift (8 Hours)</option>
                <option>2 - 5 Days</option>
                <option>1 Week</option>
                <option>1 Month Contract</option>
              </select>
            </div>
          </div>
        </div>

        {/* Live Visual Recommendation Card */}
        <div className="overflow-hidden rounded-2xl border border-amber-400/35 bg-slate-950/90 shadow-2xl lg:col-span-5">
          <div className="relative h-40 overflow-hidden bg-slate-900">
            <SmartImage
              src={rec.image}
              alt={rec.model}
              className="h-full w-full object-cover transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
            <span className="absolute left-4 top-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase text-slate-950">
              <Sparkles className="h-3 w-3" /> Recommended Match
            </span>
          </div>

          <div className="p-6 pt-4">
            <h3 className="font-display text-2xl font-extrabold uppercase text-white sm:text-3xl">
              {rec.model}
            </h3>
            <div className="mt-2 inline-block rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold uppercase text-emerald-300">
              {rec.type} · {rec.boom}
            </div>

            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{rec.reason}</span>
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <Link
                to={`/quote?crane=${encodeURIComponent(rec.model)}&duration=${encodeURIComponent(duration)}`}
                className="btn-shimmer flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-3 text-xs font-extrabold uppercase text-slate-950 transition hover:brightness-105"
              >
                Book Recommended <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={sendEstimateWhatsApp}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold uppercase text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
