import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function EquipmentPage({ cranes }) {
  const [filter, setFilter] = useState('ALL');
  const visibleCranes = cranes.filter((c) => filter === 'ALL' || c.type === filter);

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
        <div>
          <span className="text-yellow-400 font-extrabold uppercase tracking-widest text-xs">Our Fleet</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold uppercase text-white mt-1">
            Hydra & Farana Equipment
          </h1>
        </div>
        <div className="flex gap-2">
          {['ALL', 'HYDRA', 'FARANA'].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-5 py-2.5 rounded-lg font-bold text-xs uppercase cursor-pointer ${
                filter === t ? 'bg-yellow-400 text-slate-950' : 'bg-slate-900 text-slate-300 border border-slate-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {visibleCranes.map((crane) => (
          <div key={crane.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden grid sm:grid-cols-5">
            <img src={crane.imageUrl} alt={crane.modelName} className="sm:col-span-2 w-full h-56 sm:h-full object-cover" />
            <div className="sm:col-span-3 p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-extrabold text-yellow-400 uppercase">{crane.type} CRANE</span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded ${
                      crane.status === 'AVAILABLE'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                    }`}
                  >
                    {crane.status.replace('_', ' ')}
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold text-white mb-2">{crane.modelName}</h2>
                <p className="text-xs text-slate-400 mb-4">{crane.description}</p>
                <div className="bg-slate-950 p-3 rounded-lg space-y-1.5 text-xs mb-5">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Lifting Capacity:</span>
                    <span className="font-bold text-yellow-400">{crane.capacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Max Boom Reach:</span>
                    <span className="font-bold text-white">{crane.boomLength}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Operator Included:</span>
                    <span className="font-bold text-emerald-400">Yes</span>
                  </div>
                </div>
              </div>
              <Link
                to="/quote"
                className="block text-center w-full bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold uppercase text-xs py-3 rounded-lg"
              >
                Request Quote For This Crane
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
