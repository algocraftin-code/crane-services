import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, ArrowUpRight, Gauge, Image as ImageIcon } from 'lucide-react';
import SmartImage from './SmartImage';
import TiltCard from './TiltCard';

const MODES = [
  {
    id: 'FARANA',
    badge: '4x4 Pick & Carry',
    title: 'Escorts F15 4x4 Farana',
    capacity: '14 – 15 Tons',
    reach: 'Up to 18.5m Boom',
    ideal: 'PEB Steel Sheds, Pipelines & Structural Erection',
    defaultImg: '/images/escorts-f15-fleet.jpg',
  },
  {
    id: 'HYDRA',
    badge: 'Agile ACE Fleet',
    title: 'ACE 14XW / 12XW Hydra',
    capacity: '12 – 14 Tons',
    reach: '12m – 14m Boom',
    ideal: 'DG Generator Placement, Factory Shifting & Tight Bays',
    defaultImg: '/images/ace-14xw-truss.jpg',
  },
  {
    id: 'RECOVERY',
    badge: '24/7 Emergency',
    title: 'Dual-Crane Truck Recovery',
    capacity: 'Tandem Lifting',
    reach: 'Highway & MIDC',
    ideal: 'Overturned Truck Rescue, Night Shifts & Urgent Support',
    defaultImg: '/images/truck-recovery-upright.jpg',
  },
];

export default function CraneShowcaseCard({ availableCount, cranes = [] }) {
  const [selected, setSelected] = useState(0);
  const [viewMode, setViewMode] = useState('PHOTO');
  const active = MODES[selected];

  const getModeImage = () => {
    if (selected === 0) {
      return cranes.find((c) => c.type === 'FARANA')?.imageUrl || active.defaultImg;
    }
    if (selected === 1) {
      return cranes.find((c) => c.type === 'HYDRA')?.imageUrl || active.defaultImg;
    }
    return active.defaultImg;
  };

  return (
    <TiltCard maxTilt={5} className="rounded-3xl">
      <div className="relative rounded-3xl border border-white/10 bg-slate-900/75 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-7">
        {/* Top Status Strip */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              {availableCount} Cranes Ready
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode((v) => (v === 'PHOTO' ? 'RIG' : 'PHOTO'))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold uppercase text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
            >
              <ImageIcon className="h-3 w-3 text-amber-400" />
              {viewMode === 'PHOTO' ? 'Animated Rig' : 'Real Photo'}
            </button>
            <span className="rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              {active.badge}
            </span>
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="relative my-5 h-52 overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
          {viewMode === 'PHOTO' ? (
            <>
              <SmartImage
                key={selected}
                src={getModeImage()}
                alt={active.title}
                className="animate-ken-burns h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="rounded-lg bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-amber-300 backdrop-blur">
                  {active.capacity}
                </span>
                <span className="rounded-lg bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur">
                  {active.reach}
                </span>
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-b from-slate-950/90 to-slate-900/60 px-4">
              <svg viewBox="0 0 320 170" className="h-full w-full max-w-[300px]" fill="none">
                <line x1="16" y1="150" x2="304" y2="150" stroke="#334155" strokeWidth="2" strokeDasharray="6 4" />
                <rect x="28" y="118" width="84" height="24" rx="5" fill="#F59E0B" />
                <rect x="34" y="96" width="38" height="24" rx="4" fill="#FBBF24" />
                <rect x="40" y="101" width="18" height="12" rx="2" fill="#0F172A" />
                <circle cx="46" cy="144" r="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="3" />
                <circle cx="94" cy="144" r="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="3" />
                <g className="animate-boom-lift">
                  <line x1="68" y1="118" x2="232" y2="34" stroke="#FACC15" strokeWidth="10" strokeLinecap="round" />
                  <line x1="74" y1="115" x2="256" y2="22" stroke="#FEF08A" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="256" cy="22" r="5" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
                  <g className="animate-hook-bob">
                    <line x1="256" y1="26" x2="256" y2="86" stroke="#CBD5E1" strokeWidth="2" />
                    <rect x="247" y="84" width="18" height="10" rx="2" fill="#F59E0B" />
                    <path
                      d="M256 94V104C256 109 250 112 246 108"
                      stroke="#FACC15"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <rect x="232" y="113" width="48" height="24" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
                    <text x="256" y="129" textAnchor="middle" fill="#FACC15" fontSize="9" fontWeight="700">
                      {selected === 0 ? '15T' : selected === 1 ? '14T' : '24/7'}
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          )}
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-950/80 p-1.5">
          {MODES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelected(idx)}
              className={`cursor-pointer rounded-lg py-2 text-xs font-bold uppercase tracking-wide transition-all ${
                selected === idx
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {m.id}
            </button>
          ))}
        </div>

        {/* Active Mode Details */}
        <div className="mt-5 space-y-3">
          <h3 className="font-display text-2xl font-extrabold uppercase text-white">
            {active.title}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/5 bg-slate-950/80 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-400">
                <Gauge className="h-3.5 w-3.5 text-amber-400" /> Max Capacity
              </div>
              <div className="mt-1 text-base font-extrabold text-amber-400">{active.capacity}</div>
            </div>
            <div className="rounded-xl border border-white/5 bg-slate-950/80 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-400">
                <Zap className="h-3.5 w-3.5 text-amber-400" /> Boom / Zone
              </div>
              <div className="mt-1 text-base font-extrabold text-white">{active.reach}</div>
            </div>
          </div>
          <p className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{active.ideal}</span>
          </p>
        </div>

        <Link
          to={`/quote?crane=${encodeURIComponent(active.title)}`}
          className="btn-shimmer mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-3.5 text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-105"
        >
          Book {active.id} Crane <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </TiltCard>
  );
}
