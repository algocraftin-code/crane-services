import React, { useState } from 'react';
import { submitQuoteRequest } from '../services/api';

export default function QuotePage({ config, services, cranes, onAddLocalQuote }) {
  const [form, setForm] = useState({
    customerName: '',
    mobileNumber: '',
    email: '',
    serviceRequired: 'Hydra Crane Services',
    craneType: 'Hydra Crane',
    projectLocation: '',
    requiredDate: '',
    rentalDuration: '1 Shift (8 Hours)',
    projectDescription: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitQuoteRequest(form);
    } catch {
      // Fallback to local state if backend server is not running
    }
    onAddLocalQuote({ ...form, id: Date.now(), status: 'NEW' });
    setSubmitted(true);
  };

  const openWhatsApp = () => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${config.companyName}, Quote Request:\nName: ${form.customerName}\nCrane: ${form.craneType}\nLocation: ${form.projectLocation}\nDate: ${form.requiredDate}`
    );
    window.open(`https://wa.me/${clean}?text=${msg}`, '_blank', 'noopener');
  };

  return (
    <div className="py-16 max-w-3xl mx-auto px-4 sm:px-6 animate-reveal">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
        <span className="text-yellow-400 font-extrabold uppercase tracking-widest text-xs">Quotation Form</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold uppercase text-white mt-1 mb-2">
          Request a Quote
        </h1>
        <p className="text-slate-400 text-sm mb-8">
          Provide your lifting requirements below and our team will respond promptly.
        </p>

        {submitted ? (
          <div className="bg-emerald-950/60 border border-emerald-500/50 p-6 rounded-xl text-center space-y-4">
            <div className="text-4xl">✅</div>
            <h3 className="text-2xl font-bold text-white">Quote Request Submitted!</h3>
            <p className="text-sm text-slate-300">
              Thank you, <strong>{form.customerName}</strong>. Your quotation details have been recorded.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button onClick={openWhatsApp} className="bg-emerald-600 text-white font-bold px-5 py-2.5 rounded-lg text-sm cursor-pointer">
                Share Details on WhatsApp
              </button>
              <button onClick={() => setSubmitted(false)} className="bg-slate-800 text-slate-200 px-5 py-2.5 rounded-lg text-sm cursor-pointer">
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Customer Name *</label>
                <input
                  required
                  type="text"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Mobile Number *</label>
                <input
                  required
                  type="tel"
                  value={form.mobileNumber}
                  onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                  placeholder="[PHONE_NUMBER]"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Service Required *</label>
                <select
                  value={form.serviceRequired}
                  onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Crane Type *</label>
                <select
                  value={form.craneType}
                  onChange={(e) => setForm({ ...form, craneType: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
                >
                  <option value="Hydra Crane">Hydra Crane</option>
                  <option value="Farana Crane">Farana Crane</option>
                  {cranes.map((c) => (
                    <option key={c.id} value={`${c.modelName} (${c.capacity})`}>
                      {c.modelName} ({c.capacity})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Project Location *</label>
                <input
                  required
                  type="text"
                  value={form.projectLocation}
                  onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                  placeholder="Enter site address / industrial zone"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Required Date *</label>
                <input
                  required
                  type="date"
                  value={form.requiredDate}
                  onChange={(e) => setForm({ ...form, requiredDate: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Rental Duration *</label>
                <select
                  value={form.rentalDuration}
                  onChange={(e) => setForm({ ...form, rentalDuration: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
                >
                  <option>1 Shift (8 Hours)</option>
                  <option>2 - 5 Days</option>
                  <option>1 Week</option>
                  <option>1 Month</option>
                  <option>Long-Term Contract</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">Project Description</label>
              <textarea
                rows="3"
                value={form.projectDescription}
                onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                placeholder="Approximate load weight, lifting height, or special instructions..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-sm text-white focus:border-yellow-400 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold uppercase py-4 rounded-lg text-sm tracking-wider shadow-lg transition cursor-pointer"
            >
              Submit Quote Request →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
