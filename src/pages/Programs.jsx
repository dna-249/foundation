import React from 'react';
import { ShieldCheck , Sprout,GraduationCap, Heart} from 'lucide-react';

const ProgramsPage = () => (
  <div className="py-20 bg-stone-50 min-h-screen">
    <div className="max-w-7xl mx-auto px-6">
      
      {/* Page Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-blue-950">Our Operational Programs</h1>
        <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
          Implementing systematic solutions to fight illiteracy, hunger, and economic hardships across communities.
        </p>
        <div className="h-1 w-16 bg-amber-500 mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Core Institutional Initiatives (Left/Center Column) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Card 1: Education */}
          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-900 rounded-xl flex items-center justify-center font-bold">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Education & Enlightenment</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              At-Tasfiyah Classical Arabic and Qur'an Sciences Academy (AQSA Academy) is centered around combating standard learning gaps by spreading linguistic comprehension of Classical Arabic alongside modern skills.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 font-medium">
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Classical Arabic Language Tracks</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Noble Qur'an Sciences & Ethics</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Conventional School Frameworks</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Public Workshops & Seminars</li>
            </ul>
          </div>

          {/* Card 2: Humanitarian Assistance */}
          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center font-bold">
                <Heart size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Humanitarian Aid & Relief</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Providing direct field relief packages to internally displaced persons, managing seasonal nutrition grids, and optimizing local care indexes for marginalized citizens.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 font-medium">
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Ramadan Feeding Operations</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Crisis & Emergency Food Deployments</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Out-of-School Children Re-integration</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Community Healthcare Outreach</li>
            </ul>
          </div>

          {/* Card 3: Sustainability */}
          <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center font-bold">
                <Sprout size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Economic Sustainability</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Fostering long-term self-reliance through advanced farming techniques, tech literacy modules, and vocational small enterprise training tracks.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 font-medium">
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Technical & Vocational Skills</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Agricultural Extension Projects</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Youth Capacity Building</li>
              <li className="bg-stone-50 p-3 rounded-lg border border-stone-100">• Micro-Business Literacy Classes</li>
            </ul>
          </div>

        </div>

        {/* Support & Donation Channel (Right Column Sidebar Layout) */}
        <div className="bg-white p-8 rounded-3xl border border-blue-200 shadow-sm lg:sticky lg:top-24">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 block w-max mx-auto mb-3">
              Support Our Projects
            </span>
            <h3 className="text-xl font-bold text-blue-950">Official Banking Channels</h3>
            <p className="text-xs text-gray-400 mt-1">Direct donor and institutional remittance track</p>
          </div>
          
          <div className="space-y-4 text-sm bg-stone-50 p-4 rounded-xl border border-stone-100">
            <div className="border-b border-stone-200/60 pb-2">
              <span className="text-xs text-gray-400 block mb-0.5">Account Name:</span>
              <span className="font-bold text-slate-900 text-xs block leading-tight">
                At-Tasfiyah Islamic International Foundation
              </span>
            </div>
            <div className="border-b border-stone-200/60 pb-2">
              <span className="text-xs text-gray-400 block mb-0.5">Account Number:</span>
              <span className="font-mono font-bold text-blue-900 text-base block">0016592164</span>
            </div>
            <div>
              <span className="text-xs text-gray-400 block mb-0.5">Financial Institution:</span>
              <span className="font-bold text-slate-900 block">Jaiz Bank PLC</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-stone-100 flex items-start gap-2.5 text-xs text-gray-500 bg-blue-50/40 p-4 rounded-xl border border-blue-100/40">
            <ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
            <span>
              This financial ledger functions transparently under SCUML Certificate Registry Identifier **RN: SC 151418852**.
            </span>
          </div>
        </div>

      </div>
    </div>
  </div>
);

export default ProgramsPage;