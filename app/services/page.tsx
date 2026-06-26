"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Services() {
  const [activeTab, setActiveTab] = useState<'sip' | 'inflation' | 'debt'>('sip');

  // Input States
  const [monthlySIP, setMonthlySIP] = useState<number>(25000);
  const [returnRate, setReturnRate] = useState<number>(12);
  const [timeHorizon, setTimeHorizon] = useState<number>(15);
  const [monthlyExpense, setMonthlyExpense] = useState<number>(50000);
  const [inflationRate, setInflationRate] = useState<number>(6);
  const [emiAmount, setEmiAmount] = useState<number>(20000);

  // Derived Results
  const [results, setResults] = useState({
    futureValue: 0,
    totalInvested: 0,
    wealthGained: 0,
    inflationFV: 0,
    debtOpportunityCost: 0
  });

  useEffect(() => {
    // SIP Calculation
    const monthlyRate = returnRate / 12 / 100;
    const totalMonths = timeHorizon * 12;
    const invested = monthlySIP * totalMonths;
    const fv = monthlySIP * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate);

    // Inflation Calculation: PV * (1 + i)^n
    const infFV = monthlyExpense * Math.pow(1 + (inflationRate / 100), timeHorizon);

    // Debt Drag Calculation
    const debtFV = emiAmount * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate);

    setResults({
      futureValue: fv,
      totalInvested: invested,
      wealthGained: fv - invested,
      inflationFV: infFV,
      debtOpportunityCost: debtFV - (emiAmount * totalMonths)
    });
  }, [monthlySIP, returnRate, timeHorizon, monthlyExpense, inflationRate, emiAmount]);

  const serviceLedger = [
    { id: "sip", title: "SIP Investment Planning", description: "Systematic Investment Plans designed to build wealth gradually through disciplined, regular investments." },
    { id: "portfolio", title: "Portfolio Management", description: "Professional management and rebalancing of your investment portfolio aligned with market conditions." },
    { id: "retirement", title: "Retirement Planning", description: "Strategic planning to ensure a comfortable retirement with adequate corpus and steady income streams." },
    { id: "education", title: "Child Education Planning", description: "Secure your child's educational future with targeted investment plans for schools and higher education." },
    { id: "wealth", title: "Wealth Creation", description: "Build substantial wealth through diversified portfolio strategies and optimized asset allocation." },
    { id: "tax", title: "Tax Saving Investments", description: "Maximize tax efficiency with investments under Section 80C and other tax-saving instruments." }
  ];

  return (
    <main className="min-h-screen bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="border-b border-slate-200 pb-8 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Pillars of Practice</span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">Comprehensive Investment Solutions</h1>
          <p className="text-slate-600 mt-2 max-w-2xl">Financial products engineered to insulate capital while systematically compounding long-term purchasing power.</p>
        </div>

        {/* INTERACTIVE WEALTH HUB */}
        <div className="mb-16 bg-slate-50 border border-slate-200 rounded-md shadow-sm">
          <div className="flex border-b border-slate-200">
            {['sip', 'inflation', 'debt'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-4 text-xs font-bold uppercase tracking-widest ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600 bg-white' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {tab === 'sip' ? 'Wealth Compounding' : tab === 'inflation' ? 'Inflation Impact' : 'Debt Drag Analysis'}
              </button>
            ))}
          </div>

          <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Controls */}
            <div className="space-y-6">
              {activeTab === 'sip' && (
                <>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Monthly Investment: ₹{monthlySIP.toLocaleString('en-IN')}</label>
                    <input type="range" min="5000" max="200000" step="1000" value={monthlySIP} onChange={(e) => setMonthlySIP(Number(e.target.value))} className="w-full h-1 bg-slate-200 accent-blue-600 cursor-pointer" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Return Rate: {returnRate}%</label>
                    <input type="range" min="8" max="18" step="0.5" value={returnRate} onChange={(e) => setReturnRate(Number(e.target.value))} className="w-full h-1 bg-slate-200 accent-blue-600 cursor-pointer" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Horizon: {timeHorizon} Years</label>
                    <input type="range" min="5" max="35" step="1" value={timeHorizon} onChange={(e) => setTimeHorizon(Number(e.target.value))} className="w-full h-1 bg-slate-200 accent-blue-600 cursor-pointer" />
                  </div>
                </>
              )}
              {activeTab === 'inflation' && (
                <>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Current Monthly Expense: ₹{monthlyExpense.toLocaleString('en-IN')}</label>
                    <input type="range" min="10000" max="500000" step="5000" value={monthlyExpense} onChange={(e) => setMonthlyExpense(Number(e.target.value))} className="w-full h-1 bg-slate-200 accent-blue-600 cursor-pointer" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Inflation Rate: {inflationRate}%</label>
                    <input type="range" min="4" max="10" step="0.5" value={inflationRate} onChange={(e) => setInflationRate(Number(e.target.value))} className="w-full h-1 bg-slate-200 accent-blue-600 cursor-pointer" />
                  </div>
                  <div>
                     <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Time Horizon: {timeHorizon} Years</label>
                     <input type="range" min="5" max="35" step="1" value={timeHorizon} onChange={(e) => setTimeHorizon(Number(e.target.value))} className="w-full h-1 bg-slate-200 accent-blue-600 cursor-pointer" />
                  </div>
                </>
              )}
              {activeTab === 'debt' && (
                <>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Monthly EMI Drag: ₹{emiAmount.toLocaleString('en-IN')}</label>
                    <input type="range" min="5000" max="200000" step="1000" value={emiAmount} onChange={(e) => setEmiAmount(Number(e.target.value))} className="w-full h-1 bg-slate-200 accent-blue-600 cursor-pointer" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Duration: {timeHorizon} Years</label>
                    <input type="range" min="5" max="35" step="1" value={timeHorizon} onChange={(e) => setTimeHorizon(Number(e.target.value))} className="w-full h-1 bg-slate-200 accent-blue-600 cursor-pointer" />
                  </div>
                </>
              )}
            </div>

            {/* Results */}
            <div className="bg-white p-6 border border-slate-200 rounded-md">
              {activeTab === 'sip' && (
                <>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Projected Future Value</span>
                  <p className="text-3xl font-black text-slate-950 mb-6">₹{results.futureValue.toLocaleString('en-IN', {maximumFractionDigits: 0})}</p>
                  <p className="text-xs text-slate-600">By investing just ₹{monthlySIP.toLocaleString('en-IN')} monthly, you could potentially generate a wealth gain of <strong>₹{results.wealthGained.toLocaleString('en-IN', {maximumFractionDigits: 0})}</strong>.</p>
                </>
              )}
              {activeTab === 'inflation' && (
                <>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Cost of Living in {timeHorizon} Years</span>
                  <p className="text-3xl font-black text-slate-950 mb-6">₹{results.inflationFV.toLocaleString('en-IN', {maximumFractionDigits: 0})} /mo</p>
                  <p className="text-xs text-slate-600">Your current lifestyle costing ₹{monthlyExpense.toLocaleString('en-IN')} will require significant planning to maintain due to inflation.</p>
                </>
              )}
              {activeTab === 'debt' && (
                <>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Potential Wealth Lost to Debt</span>
                  <p className="text-3xl font-black text-red-600 mb-6">₹{results.debtOpportunityCost.toLocaleString('en-IN', {maximumFractionDigits: 0})}</p>
                  <p className="text-xs text-slate-600">If this EMI amount were diverted into disciplined investments instead of debt interest, your potential corpus growth is significant.</p>
                </>
              )}
              <Link href="/contact" className="w-full mt-6 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-md text-center block hover:bg-blue-700 transition">Speak to an Advisor</Link>
            </div>
          </div>
        </div>

        {/* PROMPT TO ACTION BLOCK */}
        <div className="mt-16 bg-blue-50 border border-blue-200 rounded-md p-8 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-slate-950 mb-2">Ready to take control of your financial future?</h2>
          <p className="text-slate-600 mb-6 max-w-xl mx-auto">Get a comprehensive wealth diagnostic audit and actionable insights tailored to your unique financial goals.</p>
          <Link href="/portfolio-audit" className="inline-block bg-blue-600 text-white font-bold uppercase tracking-wider text-xs px-8 py-3 rounded-md hover:bg-blue-700 transition">
            Start Free Portfolio Audit
          </Link>
        </div>

      </div>
    </main>
  );
}