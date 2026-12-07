import React, { useState } from 'react';
import { GALLERY_PHOTOS } from '../data/initialData';

export default function GalleryPage() {
  const [filter, setFilter] = useState('ALL');
  const items = GALLERY_PHOTOS.filter((g) => filter === 'ALL' || g.category === filter);

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
        <div>
          <span className="text-yellow-400 font-extrabold uppercase tracking-widest text-xs">Working-Site Photos</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold uppercase text-white mt-1">
            Project & Work Gallery
          </h1>
        </div>
        <div className="flex gap-2">
          {['ALL', 'HYDRA', 'FARANA', 'HEAVY_LIFTING'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg font-bold text-xs uppercase cursor-pointer ${
                filter === cat ? 'bg-yellow-400 text-slate-950' : 'bg-slate-900 text-slate-300'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="group rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="p-4 bg-slate-950">
              <span className="text-[11px] font-extrabold text-yellow-400 uppercase">{item.category.replace('_', ' ')}</span>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400">📍 {item.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
