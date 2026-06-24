import React from 'react';
import { Eye, ShieldCheck } from 'lucide-react';

const Vision = () => {
  return (
    <div className="py-20 bg-stone-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-blue-100 text-blue-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Eye size={32} />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Our Strategic Vision</h1>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="bg-white p-12 rounded-3xl border border-stone-200 shadow-sm leading-relaxed text-lg text-slate-700">
          <p className="mb-6 font-light italic text-xl text-blue-950 border-l-4 border-amber-500 pl-6">
            "To be one of the best integrated and humanitarian centers that positively impacts fellow citizens and humanity at large."
          </p>
          <p className="text-base text-slate-600 mb-8">
            Through this vision, we aim to design state-of-the-art administrative blueprints capable of mitigating extreme educational deficiencies, systemic poverty, and ethical challenges across global lines.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mt-8 border-t border-stone-100 pt-8">
            <div className="flex items-center gap-2 text-slate-600">
              <ShieldCheck className="text-emerald-600" size={18} /> Social Equalization
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <ShieldCheck className="text-emerald-600" size={18} /> Balanced Civilization
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vision;