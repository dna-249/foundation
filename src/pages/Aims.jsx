import React from 'react';
import { Compass, Sparkles, Crosshair } from 'lucide-react';

const Aims = () => {
  return (
    <div className="py-20 bg-stone-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Compass size={32} />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Core Aims & Objectives</h1>
          <div className="h-1 w-16 bg-emerald-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "To promote sound Islamic and western education by establishing standard primary, secondary, and tertiary institutions.",
            "To establish comprehensive vocational and ICT training modules for youth skill acquisition.",
            "To coordinate with matching government ministries to provide community healthcare clinics and essential medical operations.",
            "To build clean water access infrastructure including standard borehole projects across communities.",
            "To support and care for orphans, widows, and vulnerable citizens through economic inclusion frameworks.",
            "To launch public lectures, standard journals, and television/media content dealing with core community research values."
          ].map((text, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm flex gap-4">
              <div className="w-8 h-8 bg-stone-50 text-amber-500 rounded-lg flex items-center justify-center border border-stone-100 font-bold text-sm shrink-0">
                {i + 1}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Aims;