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
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 animate-float-pulse">
      <button
        onClick={openWhatsApp}
        title="Chat on WhatsApp"
        aria-label="WhatsApp Enquiry"
        className="w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-2xl shadow-emerald-500/30 flex items-center justify-center transition transform hover:scale-110 cursor-pointer"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
      <a
        href={`tel:${config.phone}`}
        title="Call Now"
        aria-label="Call Now"
        className="w-13 h-13 rounded-full bg-yellow-400 hover:bg-yellow-300 text-slate-950 shadow-2xl shadow-yellow-400/30 flex items-center justify-center transition transform hover:scale-110"
      >
        <PhoneCall className="w-6 h-6" />
      </a>
    </div>
  );
}
