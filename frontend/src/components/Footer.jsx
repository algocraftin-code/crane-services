import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer({ config }) {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8 pb-10 border-b border-slate-900">
        <div>
          <h3 className="font-display text-2xl font-extrabold uppercase text-white mb-2">
            {config.companyName}
          </h3>
          <p className="text-xs leading-relaxed text-slate-400">
            Professional Hydra & Farana Crane Rental, Heavy Machinery Shifting, Industrial Material Handling, and 24/7 Towing Support.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-yellow-400 mb-3">Quick Navigation</h4>
          <ul className="space-y-2 text-xs font-semibold uppercase">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Our Services</Link></li>
            <li><Link to="/equipment" className="hover:text-white transition">Our Equipment</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition">Work Gallery</Link></li>
            <li><Link to="/quote" className="hover:text-white transition">Request a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-yellow-400 mb-3">Core Services</h4>
          <ul className="space-y-2 text-xs">
            <li>Hydra Crane Services</li>
            <li>Farana Crane Services</li>
            <li>Flexible Crane Rental</li>
            <li>Heavy Machinery Lifting</li>
            <li>Industrial Material Handling</li>
            <li>24/7 Recovery & Towing</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-yellow-400 mb-3">Contact Dispatch</h4>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
              <a href={`tel:${config.phone}`} className="hover:text-white">{config.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>{config.email}</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
              <span>{config.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {config.companyName}. All Rights Reserved.
      </div>
    </footer>
  );
}
