import React from 'react';
import { PhoneCall, MessageCircle, Mail, MapPin } from 'lucide-react';

export default function ContactPage({ config }) {
  const openWhatsApp = () => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${clean}`, '_blank', 'noopener');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 animate-fade-up">
      <div className="mb-10">
        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
          24/7 Dispatch Desk
        </span>
        <h1 className="font-display mt-1 text-4xl font-extrabold uppercase text-white sm:text-5xl">
          Contact Us
        </h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="space-y-6 rounded-2xl border border-white/10 bg-[#111726] p-7">
            <div>
              <div className="text-xs font-bold uppercase text-amber-400">Contact Number</div>
              <a
                href={`tel:${config.phone}`}
                className="mt-1 inline-flex items-center gap-2 text-2xl font-extrabold text-white transition hover:text-amber-400"
              >
                <PhoneCall className="h-5 w-5 text-amber-400" />
                {config.phone}
              </a>
            </div>
            <div>
              <div className="text-xs font-bold uppercase text-emerald-400">WhatsApp Number</div>
              <button
                type="button"
                onClick={openWhatsApp}
                className="mt-1 inline-flex cursor-pointer items-center gap-2 text-xl font-bold text-white hover:underline"
              >
                <MessageCircle className="h-5 w-5 text-emerald-400" />
                +{config.whatsapp} (Open WhatsApp Chat)
              </button>
            </div>
            <div>
              <div className="text-xs font-bold uppercase text-amber-400">Email Address</div>
              <div className="mt-1 flex items-center gap-2 text-base text-slate-200">
                <Mail className="h-4 w-4 text-amber-400" />
                {config.email}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase text-amber-400">Business Address</div>
              <div className="mt-1 flex items-start gap-2 text-base text-slate-200">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-amber-400" />
                {config.address}
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <a
              href={`tel:${config.phone}`}
              className="btn-shimmer flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-4 text-center text-sm font-extrabold uppercase text-slate-950"
            >
              <PhoneCall className="h-4 w-4" /> Call Now
            </a>
            <button
              type="button"
              onClick={openWhatsApp}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 py-4 text-sm font-extrabold uppercase text-white transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </button>
          </div>
        </div>

        <div className="min-h-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#111726] p-2">
          <iframe
            title="Business Location Map"
            src={config.mapEmbedUrl}
            className="h-full min-h-[364px] w-full rounded-xl border-0"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
