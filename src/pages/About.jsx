import React from 'react';
import { Building2, ShieldCheck, Award, Heart, GraduationCap, Users, History } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-slate-900 overflow-x-hidden">
      
      {/* Premium Header Banner */}
      <section className="bg-gradient-to-r from-blue-950 to-slate-900 py-20 px-6 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')]"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-amber-400 font-bold tracking-widest text-xs uppercase block mb-2">Who We Are</span>
          <h1 className="text-4xl font-bold uppercase tracking-tight">About Our Foundation</h1>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>
      </section>

      {/* Identity & Background Story */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            
            {/* Left Column: Core Identity Points */}
            <div className="space-y-4">
              <div className="p-5 bg-blue-50/60 rounded-2xl border border-blue-100 flex gap-4 items-start">
                <History className="text-blue-800 shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-blue-950 text-sm">Established 2023</h4>
                  <p className="text-xs text-gray-500 mt-1">Incorporated to operate sustainable operations in Nigeria and beyond.</p>
                </div>
              </div>
              <div className="p-5 bg-amber-50/60 rounded-2xl border border-amber-100 flex gap-4 items-start">
                <Building2 className="text-amber-700 shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-amber-900 text-sm">Abuja Headquarters</h4>
                  <p className="text-xs text-gray-500 mt-1">Operating out of Life-Camp, managing cross-regional field projects.</p>
                </div>
              </div>
            </div>

            {/* Right/Center Column: Background Details */}
            <div className="md:col-span-2 space-y-6 text-slate-700 leading-relaxed text-sm">
              <h2 className="text-2xl font-bold text-blue-950 mb-2">Our Origins & Foundations</h2>
              <p>
                At-Tasfiyah Islamic International Foundation (AIIF) was established with a clear mandate: to combine rigorous academic development, immediate humanitarian aid networks, and sustainable community empowerment plans into a single, cohesive framework. 
              </p>
              <p>
                We recognize that modern challenges require multi-dimensional solutions. Our work focuses heavily on building foundational human capacities, training tomorrow's leaders, and providing the infrastructural assets needed to support local community independence.
              </p>
              <p className="font-medium text-blue-900 italic border-l-4 border-amber-500 pl-4 py-1">
                "Our focus is unlocking human resources to ensure balanced progress through educational superiority and professional accountability to our donors."
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Operational Methodology / Pillars */}
      <section className="py-20 bg-stone-100 border-y border-stone-200">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-xl font-bold text-blue-950">Our Operational Methodology</h3>
            <p className="text-xs text-gray-400 mt-1">How we transform institutional funding into meaningful global impact</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
              <div className="w-10 h-10 bg-blue-50 text-blue-800 rounded-xl flex items-center justify-center font-bold mb-4">
                <GraduationCap size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-2">Integrated Education</h4>
              <p className="text-gray-500 text-xs leading-relaxed">
                By maintaining standard institutions, we build deep linguistic and modern technological competence.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
              <div className="w-10 h-10 bg-amber-50 text-amber-800 rounded-xl flex items-center justify-center font-bold mb-4">
                <Heart size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-2">Direct Relief Matrix</h4>
              <p className="text-gray-500 text-xs leading-relaxed">
                We design rapid, direct field intervention strategies to protect and sustain vulnerable families.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center font-bold mb-4">
                <Award size={20} />
              </div>
              <h4 className="font-bold text-slate-900 text-base mb-2">Full Transparency</h4>
              <p className="text-gray-500 text-xs leading-relaxed">
                Strict adherence to regulatory guidelines ensures all donor accounts are professional, open, and heavily audited.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Values Call To Action Block */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h3 className="text-2xl font-bold text-blue-950 mb-4">Interested in Learning More?</h3>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            Discover how we map out our complete governance models, core targets, operational blueprints, or navigate straight to supporting our live project streams.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
            <Link to="/vision" className="border border-stone-300 text-slate-700 hover:bg-stone-50 px-6 py-3 rounded-xl transition">
              Vision & Philosophy
            </Link>
            <Link to="/organogram" className="border border-stone-300 text-slate-700 hover:bg-stone-50 px-6 py-3 rounded-xl transition">
              Management Board
            </Link>
            <Link to="/program" className="bg-amber-500 text-white hover:bg-amber-600 px-6 py-3 rounded-xl shadow transition">
              Explore Our Programs
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;