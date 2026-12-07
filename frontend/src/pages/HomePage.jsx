import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, MessageCircle, FileText, ArrowRight, Shield, Clock, Wrench } from 'lucide-react';
import { TESTIMONIALS } from '../data/initialData';

export default function HomePage({ config, cranes, services }) {
  const [fleetFilter, setFleetFilter] = useState('ALL');

  const openWhatsApp = () => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(`Hello ${config.companyName}, I need a quote for crane services.`);
    window.open(`https://wa.me/${clean}?text=${text}`, '_blank', 'noopener');
  };

  const filteredCranes = cranes.filter((c) => fleetFilter === 'ALL' || c.type === fleetFilter);

  return (
    <div>
      <section className="relative min-h-[86vh] flex items-center bg-slate-950 overflow-hidden">
        <img
          src="https://www.ace-cranes.com/images/banner/152301162020180406.jpg"
          alt="Hydra and Farana Cranes at Industrial Site"
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />

        <div className="hidden xl:flex flex-col items-center absolute right-24 top-0 animate-crane-sway pointer-events-none opacity-80">
          <div className="w-1 h-32 bg-yellow-400/70" />
          <div className="px-4 py-2 bg-yellow-400 text-slate-950 font-display font-extrabold uppercase text-sm rounded shadow-xl">
            HYDRA & FARANA FLEET
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <span className="inline-block bg-yellow-400/15 border border-yellow-400/40 text-yellow-400 text-xs sm:text-sm font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5 animate-reveal">
              Industrial Lifting • Crane Rental • 24/7 Recovery
            </span>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase text-white leading-[1.04] mb-6 animate-reveal delay-100">
              Reliable <span className="text-yellow-400">Hydra & Farana</span> Crane Services
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-9 max-w-2xl animate-reveal delay-200">
              {config.companyName} provides heavy-duty mobile Hydra and Farana cranes, certified operators, industrial material handling, and rapid site mobilization.
            </p>

            <div className="flex flex-wrap gap-4 animate-reveal delay-300">
              <a
                href={`tel:${config.phone}`}
                className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold uppercase px-7 py-4 rounded-lg text-sm sm:text-base inline-flex items-center gap-2 shadow-xl shadow-yellow-400/20 transition transform hover:-translate-y-0.5"
              >
                <PhoneCall className="w-5 h-5" /> Call Now
              </a>
              <button
                onClick={openWhatsApp}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase px-7 py-4 rounded-lg text-sm sm:text-base inline-flex items-center gap-2 shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp
              </button>
              <Link
                to="/quote"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold uppercase px-7 py-4 rounded-lg text-sm sm:text-base inline-flex items-center gap-2 transition"
              >
                <FileText className="w-5 h-5 text-yellow-400" /> Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="h-3 hazard-bar" />

      <section className="bg-slate-900 border-b border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 bg-slate-950/70 border border-slate-800 p-5 rounded-xl">
            <Shield className="w-10 h-10 text-yellow-400 shrink-0" />
            <div>
              <div className="font-display text-2xl font-extrabold text-white">{config.experienceYears} Years</div>
              <div className="text-xs uppercase tracking-wider text-slate-400">Industrial Lifting Experience</div>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-slate-950/70 border border-slate-800 p-5 rounded-xl">
            <Clock className="w-10 h-10 text-yellow-400 shrink-0" />
            <div>
              <div className="font-display text-2xl font-extrabold text-white">24/7 Dispatch</div>
              <div className="text-xs uppercase tracking-wider text-slate-400">Rapid On-Site Mobilization</div>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-slate-950/70 border border-slate-800 p-5 rounded-xl">
            <Wrench className="w-10 h-10 text-yellow-400 shrink-0" />
            <div>
              <div className="font-display text-2xl font-extrabold text-white">{config.projectsCompleted} Projects</div>
              <div className="text-xs uppercase tracking-wider text-slate-400">Load-Tested Fleet & Operators</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-yellow-400 font-extrabold uppercase tracking-widest text-xs">Our Expertise</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase text-white mt-1">
              Crane & Heavy Lifting Services
            </h2>
          </div>
          <Link to="/services" className="text-yellow-400 hover:text-yellow-300 font-bold text-sm uppercase inline-flex items-center gap-1 mt-4 md:mt-0">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="bg-slate-900 border border-slate-800 hover:border-yellow-400/70 p-7 rounded-xl transition duration-300 hover:-translate-y-1 group"
            >
              <span className="inline-block bg-yellow-400/10 text-yellow-400 text-xs font-bold px-3 py-1 rounded mb-4">
                {srv.badge}
              </span>
              <h3 className="text-2xl font-bold uppercase text-white group-hover:text-yellow-400 transition mb-2">
                {srv.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{srv.description}</p>
              <Link to="/quote" className="text-xs font-extrabold uppercase tracking-wider text-yellow-400 hover:underline">
                Enquire Now →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-slate-900/70 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-yellow-400 font-extrabold uppercase tracking-widest text-xs">Equipment Fleet</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase text-white mt-1">
                Hydra & Farana Cranes
              </h2>
            </div>
            <div className="flex gap-2">
              {['ALL', 'HYDRA', 'FARANA'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFleetFilter(type)}
                  className={`px-4 py-2 rounded-lg font-bold text-xs uppercase transition cursor-pointer ${
                    fleetFilter === type
                      ? 'bg-yellow-400 text-slate-950'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCranes.map((crane) => (
              <div
                key={crane.id}
                className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={crane.imageUrl}
                      alt={crane.modelName}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span
                      className={`absolute top-3 right-3 text-[11px] font-extrabold px-2.5 py-1 rounded uppercase ${
                        crane.status === 'AVAILABLE'
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-amber-500 text-slate-950'
                      }`}
                    >
                      {crane.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-extrabold text-yellow-400 uppercase">{crane.type}</span>
                    <h3 className="text-xl font-bold text-white mt-0.5">{crane.modelName}</h3>
                    <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-300 space-y-1">
                      <div className="flex justify-between">
                        <span>Lifting Capacity:</span>
                        <strong className="text-yellow-400">{crane.capacity}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Boom Length:</span>
                        <strong>{crane.boomLength}</strong>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <Link
                    to="/quote"
                    className="block text-center w-full bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold uppercase text-xs py-3 rounded-lg transition"
                  >
                    Book This Crane
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-center text-white mb-12">
          Client Testimonials
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <div className="text-yellow-400 text-sm mb-3">★★★★★</div>
              <p className="text-slate-300 text-sm italic mb-4">"{t.quote}"</p>
              <div className="font-bold text-white text-sm">{t.clientName}</div>
              <div className="text-xs text-slate-400">{t.company}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
