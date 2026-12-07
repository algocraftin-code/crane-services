import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Wrench, FileCheck, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/MotionPrimitives';
import SmartImage from '../components/SmartImage';
import TiltCard from '../components/TiltCard';

export default function AboutPage({ config, media }) {
  const pillars = [
    {
      num: '01',
      icon: ShieldCheck,
      title: 'Certified Operators',
      desc: 'Experienced operators trained in safe rigging, outrigger balancing, and load-chart compliance.',
    },
    {
      num: '02',
      icon: Wrench,
      title: 'Inspected Fleet',
      desc: 'Regularly serviced Hydra and Farana cranes with verified hydraulic systems and safety certifications.',
    },
    {
      num: '03',
      icon: Clock,
      title: '24/7 Rapid Dispatch',
      desc: 'Round-the-clock availability for urgent plant shutdowns, night shifts, and highway breakdown recovery.',
    },
    {
      num: '04',
      icon: FileCheck,
      title: 'Clear Rental Plans',
      desc: 'Flexible shift, daily, weekly, and monthly crane hire options with transparent pricing.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8 animate-fade-up">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
            About Us
          </span>
          <h1 className="font-display mt-2 text-4xl font-extrabold uppercase text-white sm:text-5xl">
            Trusted Hydra &amp; Farana Crane Lifting Partner
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            {config.aboutText}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 border-l-4 border-l-amber-400 bg-[#111726] p-5">
              <h3 className="font-display text-lg font-extrabold uppercase text-white">Our Mission</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{config.mission}</p>
            </div>
            <div className="rounded-2xl border border-white/10 border-l-4 border-l-amber-400 bg-[#111726] p-5">
              <h3 className="font-display text-lg font-extrabold uppercase text-white">Our Vision</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{config.vision}</p>
            </div>
          </div>
        </div>

        <TiltCard maxTilt={5} className="rounded-3xl">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111726] p-2 shadow-2xl">
            <SmartImage
              src={media?.aboutImage}
              alt="Crane Lifting Operations"
              className="h-full max-h-[420px] w-full rounded-2xl object-cover"
            />
          </div>
        </TiltCard>
      </div>

      <div>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
              Our Standards
            </span>
            <h2 className="font-display mt-1 text-3xl font-extrabold uppercase text-white sm:text-4xl">
              Why Choose {config.companyName}
            </h2>
          </div>
          <Link
            to="/quote"
            className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 px-5 py-3 text-xs font-extrabold uppercase text-slate-950"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.num} delay={idx * 80}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#111726] p-6 transition hover:-translate-y-1 hover:border-amber-400/50">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 font-display text-lg font-extrabold text-slate-950">
                      {item.num}
                    </div>
                    <Icon className="h-5 w-5 text-amber-400" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
