import React from 'react';
import { ShieldCheck } from 'lucide-react';

const ITEMS = [
  'ESCORTS F15 4x4 FARANA',
  'ACE 14XW & 12XW HYDRA',
  'PEB STEEL SHED ERECTION',
  'DG SET & CNC SHIFTING',
  'HEAVY PIPELINE LOWERING',
  '24/7 HIGHWAY RECOVERY',
  'LOAD-TESTED HYDRAULICS',
  'CERTIFIED OPERATORS INCLUDED',
];

export default function SafetyTicker() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="ticker-wrapper relative overflow-hidden border-y border-amber-400/25 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 py-2.5 text-slate-950">
      <div className="ticker-track items-center gap-8">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em]"
          >
            <ShieldCheck className="h-4 w-4 shrink-0 text-slate-950" />
            <span>{label}</span>
            <span className="ml-4 text-slate-900/40">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
