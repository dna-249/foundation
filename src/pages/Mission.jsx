import React from 'react';
import { Target, CheckCircle } from 'lucide-react';

const Mission = () => {
  return (
    <div className="py-20 bg-stone-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Target size={32} />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Our Mission Statement</h1>
          <div className="h-1 w-16 bg-blue-900 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="bg-white p-12 rounded-3xl border border-stone-200 shadow-sm text-slate-700">
          <p className="text-xl font-medium text-slate-950 mb-8 leading-relaxed border-l-4 border-blue-900 pl-6 italic">
            "Providing effective educational, humanitarian, and sustainable projects as a catalyst for national transformational development."
          </p>
          <h3 className="font-bold text-blue-950 text-base mb-4 uppercase tracking-wider">Strategic Pillars of Execution</h3>
          <ul className="space-y-4 text-base text-slate-600">
            <li className="flex items-start gap-3">
              <CheckCircle size={18} className="text-blue-800 shrink-0 mt-1" />
              <span>Combating illiteracy by deploying accessible primary, tertiary, and functional linguistic frameworks.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle size={18} className="text-blue-800 shrink-0 mt-1" />
              <span>Partnering with verified global bodies to execute emergency nutrition and financial stabilization networks.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Mission;