import React from 'react';
import { Mail, Phone, MapPin, Globe, MessageCircle, Send, Music } from 'lucide-react'; // Added Music icon

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Foundation Info Column */}
        <div>
          <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">At-Tasfiyah Islamic International Foundation</h4>
          <p className="leading-relaxed mb-4 text-slate-400">
            Dedicated to extending standard education, immediate humanitarian aid, and permanent economic sustainability solutions in Nigeria and globally.
          </p>
          <span className="text-xs font-mono bg-slate-800 text-amber-400 px-2.5 py-1 rounded border border-slate-700">RC: 7252388</span>
        </div>

        {/* Headquarters Column */}
        <div>
          <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Headquarters</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-red-500 shrink-0 mt-0.5" />
              <span>House 17, 2nd Avenue, Efab Global Estate, along Idu Karimu Express Way, off Jabi Airport Road, Before Nizamiyyah Hospital, Life-camp, Abuja.</span>
            </li>
          </ul>
        </div>

        {/* Channels Column */}
        <div>
          <h4 className="text-white font-bold text-base mb-4 uppercase tracking-wider">Connect & Channels</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-emerald-500" />
              <span>09121966277, 08064495443</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-blue-400" />
              <a href="mailto:attasfiyah2023@gmail.com" className="hover:text-white transition">attasfiyah2023@gmail.com</a>
            </li>
            <li className="flex items-center gap-3">
              <Globe size={16} className="text-sky-400" />
              <a href="https://www.attasfiyahfoundation.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">www.attasfiyahfoundation.org</a>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle size={16} className="text-green-500" />
              <a href="https://chat.whatsapp.com/D9tMJmTVr6NDacpckQLikH" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">WhatsApp Community</a>
            </li>
            <li className="flex items-center gap-3">
              <Music size={16} className="text-pink-500" />
              <a href="https://tiktok.com/@attasfiyahtv" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">TikTok Channel</a>
            </li>
            <li className="flex items-center gap-3">
              <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.263c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
              <a href="https://facebook.com/profile.php?id=61573534265095" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Facebook Profile</a>
            </li>
            <li className="flex items-center gap-3">
              <Send size={16} className="text-sky-500" />
              <a href="https://t.me/+1bRzHmx7x6g3NTY0" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Telegram Channel</a>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500 bg-slate-950">
        &copy; {new Date().getFullYear()} At-Tasfiyah Islamic International Foundation. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;