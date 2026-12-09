import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { submitQuoteRequest } from '../services/api';

const BASE_CRANE_OPTIONS = ['Hydra Crane', 'Farana Crane'];

function resolveCraneOption(craneParam, cranes) {
  if (!craneParam) return 'Hydra Crane';
  const normalized = craneParam.trim();
  const exact = cranes.find(
    (c) => `${c.modelName} (${c.capacity})`.toLowerCase() === normalized.toLowerCase()
  );
  if (exact) return `${exact.modelName} (${exact.capacity})`;
  const byModel = cranes.find((c) =>
    normalized.toLowerCase().includes(c.modelName.toLowerCase())
  );
  if (byModel) return `${byModel.modelName} (${byModel.capacity})`;
  return normalized;
}

export default function QuotePage({ config, services, cranes, onAddLocalQuote }) {
  const [searchParams] = useSearchParams();
  const initialCrane = useMemo(
    () => resolveCraneOption(searchParams.get('crane'), cranes),
    [searchParams, cranes]
  );

  const [form, setForm] = useState({
    customerName: '',
    mobileNumber: '',
    email: '',
    serviceRequired: searchParams.get('service') || 'Hydra Crane Services',
    craneType: initialCrane,
    projectLocation: searchParams.get('location') || '',
    requiredDate: '',
    rentalDuration: searchParams.get('duration') || '1 Shift (8 Hours)',
    projectDescription: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const craneParam = searchParams.get('crane');
    const serviceParam = searchParams.get('service');
    const durationParam = searchParams.get('duration');
    setForm((prev) => ({
      ...prev,
      ...(craneParam ? { craneType: resolveCraneOption(craneParam, cranes) } : {}),
      ...(serviceParam ? { serviceRequired: serviceParam } : {}),
      ...(durationParam ? { rentalDuration: durationParam } : {}),
    }));
  }, [searchParams, cranes]);

  const craneOptions = useMemo(() => {
    const fleetLabels = cranes.map((c) => `${c.modelName} (${c.capacity})`);
    const all = [...BASE_CRANE_OPTIONS, ...fleetLabels];
    if (form.craneType && !all.includes(form.craneType)) {
      all.push(form.craneType);
    }
    return all;
  }, [cranes, form.craneType]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const created = await submitQuoteRequest(form);
      onAddLocalQuote(created);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err?.message ||
          'Unable to reach the dispatch server right now. Please retry or send your details on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const openWhatsApp = () => {
    const clean = config.whatsapp.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent(
      `Hello ${config.companyName}, Quote Request:\nName: ${form.customerName}\nMobile: ${form.mobileNumber}\nCrane: ${form.craneType}\nLocation: ${form.projectLocation}\nDate: ${form.requiredDate}\nDuration: ${form.rentalDuration}`
    );
    window.open(`https://wa.me/${clean}?text=${msg}`, '_blank', 'noopener');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 animate-fade-up">
      <div className="rounded-3xl border border-white/10 bg-[#111726] p-6 shadow-2xl sm:p-10">
        <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
          Quotation Form
        </span>
        <h1 className="font-display mt-1 text-3xl font-extrabold uppercase text-white sm:text-4xl">
          Request a Quote
        </h1>
        <p className="mt-2 mb-8 text-sm text-slate-400">
          Provide your lifting requirements below and our dispatch team will respond promptly.
        </p>

        {submitted ? (
          <div className="space-y-4 rounded-2xl border border-emerald-500/40 bg-emerald-950/35 p-7 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
            <h3 className="font-display text-2xl font-extrabold uppercase text-white">
              Quote Request Submitted!
            </h3>
            <p className="text-sm text-slate-300">
              Thank you, <strong>{form.customerName}</strong>. Your quotation details have been
              saved to our dispatch system.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={openWhatsApp}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" /> Share Details on WhatsApp
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="cursor-pointer rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-700"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {submitError && (
              <div className="flex flex-col gap-3 rounded-2xl border border-rose-500/40 bg-rose-950/35 p-4 text-xs text-rose-200 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{submitError}</span>
                </div>
                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 font-bold text-white hover:bg-emerald-500"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Send on WhatsApp
                </button>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Customer Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Mobile Number *
                </label>
                <input
                  required
                  type="tel"
                  value={form.mobileNumber}
                  onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Service Required *
                </label>
                <select
                  value={form.serviceRequired}
                  onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Crane Type *
                </label>
                <select
                  value={form.craneType}
                  onChange={(e) => setForm({ ...form, craneType: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
                >
                  {craneOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Project Location *
                </label>
                <input
                  required
                  type="text"
                  value={form.projectLocation}
                  onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                  placeholder="Enter site address / industrial zone"
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Required Date *
                </label>
                <input
                  required
                  type="date"
                  value={form.requiredDate}
                  onChange={(e) => setForm({ ...form, requiredDate: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                  Rental Duration *
                </label>
                <select
                  value={form.rentalDuration}
                  onChange={(e) => setForm({ ...form, rentalDuration: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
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
              <label className="mb-1.5 block text-xs font-bold uppercase text-slate-300">
                Project Description
              </label>
              <textarea
                rows="3"
                value={form.projectDescription}
                onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                placeholder="Approximate load weight, lifting height, or special instructions..."
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-400"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-shimmer flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-4 text-sm font-extrabold uppercase tracking-wider text-slate-950 shadow-lg transition hover:brightness-105 disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : 'Submit Quote Request'} <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
