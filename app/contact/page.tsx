"use client";

import { useState } from "react";

export default function Contact() {
  // Callback request form data state tracking
  const [callbackData, setCallbackData] = useState({
    clientName: "",
    contactNumber: "",
    preferredTime: "Morning (09:00 AM - 12:00 PM)",
    portfolioContext: "Mutual Fund Portfolio Review"
  });

  const [submissionLogged, setSubmissionLogged] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCallbackData(prev => ({ ...prev, [name]: value }));
  };

  const executeCallbackRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Core input integrity validation
    if (!callbackData.clientName.trim() || !/^\d{10}$/.test(callbackData.contactNumber)) {
      alert("System Diagnostics Check: Please enter a valid name and a 10-digit operational mobile number.");
      return;
    }

    setSubmissionLogged(true);

    try {
      // Dispatch payload packet directly to backend MongoDB api route
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(callbackData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("🟢 SYSTEM SYNC: Contact callback log locked to MongoDB. Lead ID:", data.leadId);
      } else {
        console.error("🔴 SYSTEM WARNING: API rejected client contact integration submission.");
      }
    } catch (err) {
      console.error("🔴 ARCHITECTURE NETWORK EXCEPTION ERROR:", err);
    }

    // Format secure routing text parameter payload for WhatsApp transmission channel
    const leadText = `Hello Satish, I would like to request an immediate secure callback consultation.\n\nName: ${callbackData.clientName}\nMobile: ${callbackData.contactNumber}\nPreferred Timing Window: ${callbackData.preferredTime}\nContext Layer: ${callbackData.portfolioContext}`;
    
    // Fire external transmission link delay window
    setTimeout(() => {
      window.open(`https://wa.me/919011090101?text=${encodeURIComponent(leadText)}`, "_blank");
      setSubmissionLogged(false);
    }, 800);
  };

  return (
    <main className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* TOP COMPLIANCE STRIP HEADER */}
        <div className="border-b border-slate-200 pb-8 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Institutional Interface</span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Secure Consultation Gateway
          </h1>
          <p className="text-slate-600 mt-2 max-w-2xl">
            Establish direct secure connection lines to the advisory desk. All transmission paths are routed directly to Mr. Satish Shirode for HNI review.
          </p>
        </div>

        {/* TWO-COLUMN LAYOUT MATRIX */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT PANEL: DIRECT CHANNELS & CREDENTIALS (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* PHYSICAL COORDINATES CAPTURE BOX */}
            <div className="border border-slate-200 rounded-md bg-slate-50/50 p-6 shadow-sm">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4">Direct Office Coordinates</h2>
              
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3 border-b border-slate-200/60 pb-3">
                  <span className="text-blue-600 font-bold shrink-0">📍</span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Office Headquarters</strong>
                    YBR Cafe, Datts mandir chowk, Dhule, India
                  </div>
                </div>

                <div className="flex items-center gap-3 border-b border-slate-200/60 pb-3">
                  <span className="text-blue-600 font-bold shrink-0">📞</span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Primary Voice Line</strong>
                    <a href="tel:+919011090101" className="text-blue-600 hover:underline">+91 9011090101</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-blue-600 font-bold shrink-0">📧</span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">Secure Mailbox</strong>
                    <a href="mailto:satishshirode@gmail.com" className="text-blue-600 hover:underline">satishshirode@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* INSTITUTIONAL DISCLOSURE & TRUST METRICS */}
            <div className="border border-slate-200 rounded-md bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-tight mb-2">Regulatory Framework</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Satish Shirode acts strictly as an AMFI-registered Mutual Fund Distributor. Mutual fund investments sit rigidly within standard market volatility schedules. Read all related offering blueprints carefully before deploying investment capital.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>ARN CODE: ACTIVE</span>
                <span>STATUS: VERIFIED REGULATORY NODE</span>
              </div>
            </div>

          </div>

          {/* RIGHT PANEL: SECURE CALLBACK ENGINE (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* COMPACT SECURE CALLBACK ENGINE */}
            <div className="border border-slate-200 rounded-md bg-white p-8 shadow-sm">
              <div className="border-b border-slate-100 pb-3 mb-6">
                <h2 className="text-lg font-bold text-slate-950">Direct Callback Request</h2>
                <p className="text-xs text-slate-500 mt-1">Submit your operational parameters below to request a manual advisory return call from the desk.</p>
              </div>

              <form onSubmit={executeCallbackRequest} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="clientName" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">Your Full Name *</label>
                    <input 
                      id="clientName"
                      type="text" 
                      name="clientName" 
                      value={callbackData.clientName}
                      onChange={handleInputChange}
                      placeholder="Jane Doe" 
                      className="w-full text-xs border border-slate-200 rounded-md p-3 bg-slate-50 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all" 
                    />
                  </div>
                  <div>
                    <label htmlFor="contactNumber" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">Mobile Contact Vector *</label>
                    <input 
                      id="contactNumber"
                      type="tel" 
                      name="contactNumber" 
                      value={callbackData.contactNumber}
                      onChange={handleInputChange}
                      placeholder="10-Digit Mobile" 
                      className="w-full text-xs border border-slate-200 rounded-md p-3 bg-slate-50 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="preferredTime" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">Preferred Return Window</label>
                    <select 
                      id="preferredTime"
                      name="preferredTime" 
                      title="Preferred Return Window"
                      value={callbackData.preferredTime}
                      onChange={handleInputChange}
                      className="w-full text-xs border border-slate-200 rounded-md p-3 bg-slate-50 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                    >
                      <option>Morning (09:00 AM - 12:00 PM)</option>
                      <option>Afternoon (12:00 PM - 04:00 PM)</option>
                      <option>Evening (04:00 PM - 07:00 PM)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="portfolioContext" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-1.5">Advisory Core Focus</label>
                    <select 
                      id="portfolioContext"
                      name="portfolioContext" 
                      title="Advisory Core Focus"
                      value={callbackData.portfolioContext}
                      onChange={handleInputChange}
                      className="w-full text-xs border border-slate-200 rounded-md p-3 bg-slate-50 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all"
                    >
                      <option>Mutual Fund Portfolio Review</option>
                      <option>New SIP Architecture Mapping</option>
                      <option>Retirement/Lumpsum Strategy Plan</option>
                      <option>Tax Optimization Blueprint</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={submissionLogged}
                  className="w-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-md hover:bg-blue-600 transition-colors shadow-sm mt-2 disabled:opacity-50"
                >
                  {submissionLogged ? "Syncing Communication Protocols..." : "Authorize Callback Routing Request"}
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>
    </main>
  );
}