import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Navbar({ config, availableCount = 3 }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Equipment', path: '/equipment' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0F17]/85 backdrop-blur-xl">
      {/* Top Dispatch Bar */}
      <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 text-xs font-bold py-1.5 px-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-700" />
            <span>24/7 HYDRA &amp; FARANA DISPATCH · {availableCount} CRANES READY · {config.address}</span>
          </div>
          <div className="flex items-center gap-3">
            <a href={`tel:${config.phone}`} className="inline-flex items-center gap-1 hover:underline">
              <PhoneCall className="h-3.5 w-3.5" /> {config.phone}
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 rounded-md bg-slate-950 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-400 transition hover:bg-slate-800"
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
            <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
              <path d="M5 23V14L19 5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M19 5V13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M19 13C19 15.2 17 16.5 15.5 15.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <rect x="3" y="19" width="12" height="5" rx="1.5" fill="currentColor" />
            </svg>
          </div>
          <div>
            <span className="font-display block text-2xl font-extrabold uppercase leading-none text-white">
              {config.companyName}
            </span>
            <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-widest text-amber-400">
              Hydra &amp; Farana Crane Services
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? 'bg-amber-400/15 text-amber-400'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/quote"
            className="btn-shimmer ml-3 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-lg shadow-amber-500/20 transition hover:-translate-y-0.5"
          >
            Get a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="cursor-pointer rounded-xl border border-white/10 bg-slate-900 p-2.5 text-amber-400 transition hover:bg-slate-800 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="animate-fade-up border-t border-white/10 bg-[#0E1420] px-4 pb-6 pt-3 space-y-1.5 lg:hidden">
          {navItems.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-bold uppercase transition ${
                  active
                    ? 'bg-amber-400/15 text-amber-400'
                    : 'text-slate-200 hover:bg-white/5 hover:text-amber-400'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/quote"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 py-3.5 text-center text-sm font-extrabold uppercase text-slate-950"
          >
            Request a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
