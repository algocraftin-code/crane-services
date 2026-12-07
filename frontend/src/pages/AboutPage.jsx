import React from 'react';

export default function AboutPage({ config }) {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 animate-reveal">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-yellow-400 font-extrabold uppercase tracking-widest text-xs">About Us</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold uppercase text-white mt-2 mb-6">
            Trusted Hydra & Farana Crane Lifting Partner
          </h1>
          <p className="text-slate-300 leading-relaxed mb-6">{config.aboutText}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-slate-900 p-5 rounded-xl border-l-4 border-yellow-400">
              <h3 className="font-bold uppercase text-white">Our Mission</h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{config.mission}</p>
            </div>
            <div className="bg-slate-900 p-5 rounded-xl border-l-4 border-yellow-400">
              <h3 className="font-bold uppercase text-white">Our Vision</h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{config.vision}</p>
            </div>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80"
          alt="Crane Lifting Operations"
          className="rounded-2xl border border-slate-800 shadow-2xl"
        />
      </div>

      <div>
        <h2 className="text-3xl font-extrabold uppercase text-white mb-8 text-center">
          Why Choose {config.companyName}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Certified Operators', desc: 'Experienced operators trained in safe rigging and load-chart compliance.' },
            { title: 'Inspected Fleet', desc: 'Regularly serviced Hydra and Farana cranes with valid safety certifications.' },
            { title: '24/7 Dispatch', desc: 'Round-the-clock availability for urgent plant shutdowns and breakdown recovery.' },
            { title: 'Clear Rental Plans', desc: 'Flexible shift, daily, weekly, and monthly crane hire options.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <div className="w-10 h-10 bg-yellow-400 text-slate-950 font-extrabold rounded flex items-center justify-center mb-4">
                0{idx + 1}
              </div>
              <h3 className="text-xl font-bold uppercase text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
