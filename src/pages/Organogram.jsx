import React from 'react';
import { Landmark, Users, ShieldCheck, UserCheck } from 'lucide-react';

const Organogram = () => {
  const trustees = [
    "Sheikh Muhammad Tukur Abubakar JNI (Deputy Imam, Central Mosque Tilde)",
    "Salisu Ibrahim Zallaki (Foundation Director)",
    "Abdullahi Rabiu (Foundation Secretary)",
    "Dr. Muslim Abubakar Tilde (RN, BNsc, PGDE, LMIH)",
    "Hassan Bala Liman (B.Sc Computer Science)",
    "Anas Abubakar Muhammad (B. Engr. PMP)",
    "Yakubu Bala Liman (Trustee)"
  ];

  return (
    <div className="py-20 bg-stone-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-slate-100 text-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users size={32} />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Governance & Trust Council</h1>
          <p className="text-gray-500 text-sm mt-2">Board of Trustees and Senior Operations Executives</p>
          <div className="h-1 w-16 bg-slate-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Executive Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white p-8 rounded-2xl border border-blue-100 shadow-sm text-center">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest block mb-1">Director / CEO</span>
            <h3 className="text-xl font-bold text-slate-950">Salisu Ibrahim Zallaki</h3>
            <p className="text-xs text-slate-400 mt-1">Directing operational policies, deployment tracks, and partnership governance.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-blue-100 shadow-sm text-center">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest block mb-1">Secretary</span>
            <h3 className="text-xl font-bold text-slate-950">Abdullahi Rabiu</h3>
            <p className="text-xs text-slate-400 mt-1">Managing corporate communications, records, compliance audits, and legal reporting.</p>
          </div>
        </div>

        {/* Board List */}
        <div className="bg-white p-10 rounded-3xl border border-stone-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-950 mb-6 flex items-center gap-2 border-b border-stone-100 pb-4">
            <Landmark className="text-amber-500" size={20} /> Core Members
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trustees.map((name, i) => (
              <div key={i} className="flex items-center gap-3 bg-stone-50 p-4 rounded-xl border border-stone-100 text-slate-700 font-medium text-sm">
                <UserCheck size={16} className="text-emerald-600 shrink-0" />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Organogram;