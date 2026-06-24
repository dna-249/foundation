import React, { useState } from 'react';
import { ShieldCheck, Landmark, Copy, CheckCircle2, Info, Receipt, CreditCard, MessageSquare } from 'lucide-react';

const DonationPage = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const accountNumber = "0016592164";
  const whatsappNumber = "+23409121966277"; // Replace with your official WhatsApp contact

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=Assalamu%20Alaikum,%20attached%20is%20my%20payment%20receipt%20for%20At-Tasfiyah%20Academy.`;

  return (
    <div className="py-24 sm:py-28 bg-stone-50 min-h-screen antialiased">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-blue-950 uppercase">
            FEES PAYMENT PORTAL
          </h1>
          <div className="h-1 w-16 bg-amber-500 mx-auto mt-5 rounded-full"></div>
        </div>

        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* General Information & Guidelines (Left/Center Column) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Box 1: Payment Guide Panel */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-100 text-blue-900 rounded-xl flex items-center justify-center shrink-0">
                  <Landmark size={24} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">Payment Guide</h3>
              </div>
              
              {/* Structured Instructions Stack */}
              <div className="space-y-4">
                {/* Step 1: Reference Guidance */}
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-100/80 flex items-start gap-3">
                  <span className="w-6 h-6 bg-blue-900 text-white rounded-full flex items-center justify-center font-mono text-xs shrink-0 font-bold mt-0.5">1</span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong>Payment Narrative:</strong> When setting up your transaction reference in your bank application, kindly specify the student's full name, registration number, and payment purpose (e.g., <code>[STUDENT NAME] - FEES</code>).
                  </p>
                </div>

                {/* Step 2: WhatsApp Verification Trigger */}
                <div className="bg-emerald-50/50 p-5 rounded-xl border border-emerald-100/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center font-mono text-xs shrink-0 font-bold mt-0.5">2</span>
                    <div>
                      <p className="text-xs sm:text-sm text-slate-800 font-bold mb-1">Receipt Verification Required</p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        After successful payment, instantly share a copy or screenshot of the transaction receipt with our bursary support desk for verification and clearance.
                      </p>
                    </div>
                  </div>
                  
                  {/* WhatsApp Native Link Button */}
                  <a 
                    href={whatsappUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-4 py-3 rounded-xl transition shadow-sm hover:shadow-md shrink-0 self-start sm:self-center"
                  >
                    {/* SVG WhatsApp Icon Path */}
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.62.962 3.21 1.493 4.904 1.495 5.482.004 9.944-4.461 9.947-9.95.002-2.659-1.023-5.158-2.885-7.022C16.8 1.812 14.3.788 11.64.786 6.155.782 1.691 5.247 1.688 10.736c-.001 1.742.454 3.447 1.321 4.947L2.01 21.01l5.44-1.426z" />
                    </svg>
                    Send Receipt
                  </a>
                </div>
              </div>
            </div>

            {/* Concise Information Banner */}
            <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200/60 flex gap-3 items-start">
              <Info size={16} className="text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900/80 leading-relaxed">
                Need customized corporate billing, invoices, or sibling discount tracking? Speak directly with the registrar's bursary desk.
              </div>
            </div>

          </div>

          {/* Support & Donation Channel (Right Column Sidebar Layout) */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl border border-blue-200/80 shadow-md lg:sticky lg:top-28 animate-fadeIn">
            <div className="text-center mb-6">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 block w-max mx-auto mb-2">
                Bursary Accounts
              </span>
              <h3 className="text-lg font-bold text-blue-950 uppercase tracking-tight">Payment Channel</h3>
              <p className="text-xs text-gray-400 mt-1">Tuition and educational dues collection ledger</p>
            </div>
            
            <div className="space-y-4 text-xs sm:text-sm bg-stone-50 p-4 rounded-xl border border-stone-100">
              <div className="border-b border-stone-200/60 pb-3">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Account Name:</span>
                <span className="font-bold text-slate-900 text-xs sm:text-sm block leading-tight">
                  At-Tasfiyah Islamic International Foundation
                </span>
              </div>
              
              <div className="border-b border-stone-200/60 pb-3">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Account Number:</span>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-blue-900 text-lg tracking-wider block">
                    {accountNumber}
                  </span>
                  
                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(accountNumber, 1)}
                    className={`p-2 rounded-lg border transition-all ${
                      copiedIndex === 1 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                        : 'bg-white border-stone-200 text-stone-500 hover:bg-stone-100 hover:text-stone-700'
                    }`}
                    title="Copy Account Number"
                  >
                    {copiedIndex === 1 ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
              
              <div className="pt-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Financial Institution:</span>
                <span className="font-bold text-slate-900 block text-xs sm:text-sm">Jaiz Bank PLC</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-stone-100 flex items-start gap-2.5 text-[11px] text-gray-500 bg-blue-50/40 p-3 rounded-xl border border-blue-100/40 leading-relaxed">
              <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Verified and compliant under SCUML Certificate Registry <strong className="font-mono text-slate-800 text-[10px]">RN: SC 151418852</strong>.
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DonationPage;