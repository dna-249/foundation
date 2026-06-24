import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">At-Tasfiyah Islamic International Foundation</h4>
          <p className="leading-relaxed mb-4 text-slate-400">
            Dedicated to extending standard education, immediate humanitarian aid, and permanent economic sustainability solutions in Nigeria and globally.
          </p>
          <span className="text-xs font-mono bg-slate-800 text-amber-400 px-2.5 py-1 rounded border border-slate-700">RC: 7252388</span>
        </div>

        <div>
          <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Headquarters</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-amber-500 shrink-0 mt-0.5" />
              <span>House 17, 2nd Avenue, Efab Global Estate, along Idu Karimu Express Way, off Jabi Airport Road, Before Nizamiyyah Hospital, Life-camp, Abuja.</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Direct Channels</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-amber-500" />
              <span>09121966277, 08064495443</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-amber-500" />
              <span>attasfiyah2023@gmail.com</span>
            </li>
            <li className="flex items-center gap-3">
              <Globe size={16} className="text-amber-500" />
              <span>www.attasfiyahfoundation.org</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500 bg-slate-950">
        &copy; {new Date().getFullYear()} At-Tasfiyah Islamic International Foundation. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;