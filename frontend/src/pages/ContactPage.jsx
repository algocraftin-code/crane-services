import React from 'react';

export default function ContactPage({ config }) {
  const openWhatsApp = () => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${clean}`, '_blank', 'noopener');
  };

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-reveal">
      <h1 className="text-4xl sm:text-5xl font-extrabold uppercase text-white mb-10">
        Contact Us
      </h1>
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-5">
            <div>
              <div className="text-xs uppercase text-yellow-400 font-bold">Contact Number</div>
              <a href={`tel:${config.phone}`} className="text-2xl font-extrabold text-white hover:text-yellow-400">
                {config.phone}
              </a>
            </div>
            <div>
              <div className="text-xs uppercase text-emerald-400 font-bold">WhatsApp Number</div>
              <button onClick={openWhatsApp} className="text-xl font-bold text-white hover:underline cursor-pointer">
                +{config.whatsapp} (Open WhatsApp Chat)
              </button>
            </div>
            <div>
              <div className="text-xs uppercase text-yellow-400 font-bold">Email Address</div>
              <div className="text-base text-slate-200">{config.email}</div>
            </div>
            <div>
              <div className="text-xs uppercase text-yellow-400 font-bold">Business Address</div>
              <div className="text-base text-slate-200">{config.address}</div>
            </div>
          </div>

          <div className="flex gap-4">
            <a href={`tel:${config.phone}`} className="flex-1 bg-yellow-400 text-slate-950 font-extrabold uppercase py-4 rounded-lg text-center">
              📞 Call Now
            </a>
            <button onClick={openWhatsApp} className="flex-1 bg-emerald-600 text-white font-extrabold uppercase py-4 rounded-lg cursor-pointer">
              💬 WhatsApp
            </button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden min-h-[360px]">
          <iframe
            title="Business Location Map"
            src={config.mapEmbedUrl}
            className="w-full h-full min-h-[360px] border-0"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
