import React from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';

export default function FloatingActions({ config }) {
  const openWhatsApp = () => {
    const cleanNumber = config.whatsapp.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hello ${config.companyName}, I would like to enquire about Hydra / Farana Crane Rental.`
    );
    window.open(`https://wa.me/${cleanNumber}?text=${text}`, '_blank', 'noopener');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 animate-float-slow">
      <button
        type="button"
        onClick={openWhatsApp}
        title="Chat on WhatsApp"
        aria-label="WhatsApp Enquiry"
        className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-2xl shadow-emerald-500/35 ring-1 ring-white/20 transition duration-300 hover:scale-110 hover:bg-emerald-400"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
      <a
        href={`tel:${config.phone}`}
        title="Call Dispatch"
        aria-label="Call Now"
        className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-2xl shadow-amber-500/35 ring-1 ring-white/20 transition duration-300 hover:scale-110"
      >
        <PhoneCall className="h-6 w-6" />
      </a>
    </div>
  );
}
