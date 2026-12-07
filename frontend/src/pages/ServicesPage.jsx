import React from 'react';
import { Link } from 'react-router-dom';

export default function ServicesPage({ config, services }) {
  const openWhatsApp = (serviceName) => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(`Hello ${config.companyName}, I would like details about ${serviceName}.`);
    window.open(`https://wa.me/${clean}?text=${text}`, '_blank', 'noopener');
  };

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-yellow-400 font-extrabold uppercase tracking-widest text-xs">What We Offer</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold uppercase text-white mt-2">
          Our Crane & Lifting Services
        </h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((srv) => (
          <div key={srv.id} className="bg-slate-900 border border-slate-800 rounded-xl p-8 flex flex-col justify-between">
            <div>
              <span className="bg-yellow-400 text-slate-950 text-xs font-extrabold uppercase px-3 py-1 rounded">
                {srv.badge}
              </span>
              <h2 className="text-2xl font-extrabold uppercase text-white mt-4 mb-3">{srv.title}</h2>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">{srv.description}</p>
            </div>
            <div className="flex gap-3">
              <Link
                to="/quote"
                className="flex-1 text-center bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold uppercase text-xs py-3 rounded-lg"
              >
                Get a Quote
              </Link>
              <button
                onClick={() => openWhatsApp(srv.title)}
                className="px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase text-xs rounded-lg cursor-pointer"
              >
                WhatsApp
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
