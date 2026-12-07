import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';

export default function Navbar({ config }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Our Equipment', path: '/equipment' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      <div className="bg-yellow-400 text-slate-950 text-xs font-bold py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>⚡ 24/7 HYDRA & FARANA CRANE DISPATCH • {config.address}</span>
          <div className="flex items-center gap-4">
            <a href={`tel:${config.phone}`} className="flex items-center gap-1 hover:underline">
              <PhoneCall className="w-3.5 h-3.5" /> {config.phone}
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 bg-slate-950 text-yellow-400 px-2.5 py-0.5 rounded uppercase tracking-wider hover:bg-slate-800 transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Admin
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center font-display font-extrabold text-2xl shadow-lg shadow-yellow-400/20 group-hover:scale-105 transition">
            🏗️
          </div>
          <div>
            <span className="font-display text-2xl font-extrabold uppercase text-white block leading-none">
              {config.companyName}
            </span>
            <span className="text-[11px] uppercase tracking-widest text-yellow-400 font-semibold">
              Hydra & Farana Crane Services
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-bold uppercase tracking-wider py-1 border-b-2 transition ${
                  active
                    ? 'text-yellow-400 border-yellow-400'
                    : 'text-slate-300 border-transparent hover:text-yellow-400'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/quote"
            className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold uppercase text-sm px-5 py-2.5 rounded-lg shadow-lg shadow-yellow-400/20 transition transform hover:-translate-y-0.5"
          >
            Get a Quote
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="lg:hidden p-2 rounded-lg border border-slate-700 text-yellow-400 hover:bg-slate-900"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 animate-reveal">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold uppercase text-slate-200 hover:bg-slate-800 hover:text-yellow-400"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/quote"
            onClick={() => setOpen(false)}
            className="block text-center bg-yellow-400 text-slate-950 font-extrabold uppercase text-sm py-3 rounded-lg mt-2"
          >
            Request a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
