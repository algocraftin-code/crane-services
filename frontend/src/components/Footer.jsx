import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer({ config }) {
  return (
    <footer className="border-t border-white/10 bg-[#080B11] text-slate-400 pt-16 pb-8">
      <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/10 px-4 pb-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-display text-2xl font-extrabold uppercase text-white">
            {config.companyName}
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Professional Hydra &amp; Farana Crane Rental, Heavy Machinery Shifting, Industrial Material Handling, and 24/7 Towing Support.
          </p>
          <Link
            to="/quote"
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-bold uppercase text-amber-400 transition hover:bg-amber-400 hover:text-slate-950"
          >
            Book Crane Now <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-amber-400">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs font-semibold uppercase">
            <li><Link to="/" className="transition hover:text-white">Home</Link></li>
            <li><Link to="/about" className="transition hover:text-white">About Us</Link></li>
            <li><Link to="/services" className="transition hover:text-white">Our Services</Link></li>
            <li><Link to="/equipment" className="transition hover:text-white">Our Equipment</Link></li>
            <li><Link to="/gallery" className="transition hover:text-white">Work Gallery</Link></li>
            <li><Link to="/quote" className="transition hover:text-amber-400">Request a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-amber-400">
            Core Services
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li>Hydra Crane Services (12T–14T)</li>
            <li>Farana Crane Services (15T–25T)</li>
            <li>Shift / Daily / Monthly Rentals</li>
            <li>Heavy Machinery &amp; CNC Shifting</li>
            <li>Industrial Material Handling</li>
            <li>24/7 Highway Recovery &amp; Towing</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-amber-400">
            Contact Dispatch
          </h4>
          <ul className="space-y-3 text-xs">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-amber-400" />
              <a href={`tel:${config.phone}`} className="font-semibold text-white hover:text-amber-400">
                {config.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-amber-400" />
              <a href={`mailto:${config.email}`} className="hover:text-white">
                {config.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{config.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 pt-6 text-xs text-slate-500 sm:px-6 lg:px-8">
        <span>© {new Date().getFullYear()} {config.companyName}. All Rights Reserved.</span>
        <span>{config.serviceArea}</span>
      </div>
    </footer>
  );
}
