import Link from 'next/link';

export default function Home() {
  // Anonymized institutional performance case tracking matrix arrays
  const caseStudies = [
    { client: "HNI Corporate Executive", initial: "₹2.4 Cr (Regular Mutual Funds)", optimized: "₹2.4 Cr (Direct Asset Mix)", strategy: "Commission Leakage Purge", impact: "Saved ₹3.8 Lakhs/year in hidden distributor commissions" },
    { client: "Business Owner Family", initial: "₹5.8 Cr (Unstructured Real Estate/FD)", optimized: "₹4.2 Cr Equity / ₹1.6 Cr Debt SGB", strategy: "Goal-Linked Asset Realignment", impact: "Generated ₹18L tax-optimized liquid cash flow" },
    { client: "Retiring Senior Professional", initial: "₹1.5 Cr (High Expense Insurance Hybrid)", optimized: "₹35L Term Cover + ₹1.15 Cr Balanced Allocation", strategy: "Toxic Insurance Restructuring", impact: "Eliminated low-yield ULIP drag; increased projected yield by 4.2%" },
  ];

  return (
    <main className="min-h-screen bg-white">
      
      {/* HERO SECTION */}
      <section className="border-b border-slate-200 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Mission Statement & CTAs */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6">
                Build Wealth. Achieve Dreams. <span className="text-blue-600">Secure Your Future.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-xl">
                Personalized mutual fund solutions, SIP planning, retirement strategies, and long-term wealth creation guidance backed by data-driven precision.
              </p>
              
              {/* Action Matrix */}
              <div className="flex flex-wrap gap-4">
                <Link href="/portfolio-audit" className="bg-blue-600 text-white px-8 py-3 rounded-md font-semibold tracking-wide hover:bg-blue-700 transition-colors shadow-sm">
                  Free Portfolio Audit
                </Link>
                <Link href="/contact" className="bg-white text-slate-700 border border-slate-300 px-8 py-3 rounded-md font-semibold tracking-wide hover:bg-slate-50 transition-colors shadow-sm">
                  Schedule Consultation
                </Link>
              </div>
            </div>

            {/* Right Column: Institutional Trust Metrics */}
            <div className="bg-slate-50 border border-slate-200 rounded-md p-8 shadow-sm">
              <div className="border-b border-slate-200 pb-4 mb-6 flex justify-between items-end">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Satish Shirode</h2>
                  <p className="text-sm font-medium text-slate-500 mt-1 uppercase tracking-wider">Financial Advisory</p>
                </div>
                <div className="text-blue-600 font-bold text-2xl">✓</div>
              </div>
              
              <div className="grid grid-cols-2 gap-x-4 gap-y-8">
                <div>
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">₹50Cr+</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Assets Managed</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">500+</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">15+</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-blue-600 mb-1">12%</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Est. Target CAGR</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4-STEP INVESTMENT FRAMEWORK */}
      <section className="bg-slate-50 border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 uppercase tracking-tight">The Execution Loop</h2>
            <p className="text-slate-600 mt-2 max-w-2xl">Our proprietary 4-step framework for systematic wealth generation and risk mitigation.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-slate-200 rounded-md overflow-hidden shadow-sm bg-white">
            <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 relative group hover:bg-slate-50 transition-colors">
              <div className="text-5xl font-black text-slate-100 absolute top-4 right-4 pointer-events-none group-hover:text-blue-50 transition-colors">01</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 relative z-10">Risk Profiling</h3>
              <p className="text-sm text-slate-600 relative z-10 leading-relaxed">Deep-dive analysis of your cash flow, risk appetite, and existing liabilities to establish a baseline.</p>
            </div>

            <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 relative group hover:bg-slate-50 transition-colors">
              <div className="text-5xl font-black text-slate-100 absolute top-4 right-4 pointer-events-none group-hover:text-blue-50 transition-colors">02</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 relative z-10">Asset Allocation</h3>
              <p className="text-sm text-slate-600 relative z-10 leading-relaxed">Mapping specific mutual funds to your distinct financial milestones (e.g., Retirement, Education).</p>
            </div>

            <div className="p-8 border-b md:border-b-0 md:border-r border-slate-200 relative group hover:bg-slate-50 transition-colors">
              <div className="text-5xl font-black text-slate-100 absolute top-4 right-4 pointer-events-none group-hover:text-blue-50 transition-colors">03</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 relative z-10">Auto-Execution</h3>
              <p className="text-sm text-slate-600 relative z-10 leading-relaxed">Deploying Systematic Investment Plans (SIPs) to remove emotional bias and leverage rupee-cost averaging.</p>
            </div>

            <div className="p-8 relative group hover:bg-slate-50 transition-colors">
              <div className="text-5xl font-black text-slate-100 absolute top-4 right-4 pointer-events-none group-hover:text-blue-50 transition-colors">04</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 relative z-10">Quarterly Audits</h3>
              <p className="text-sm text-slate-600 relative z-10 leading-relaxed">Rigorous 90-day reviews to rebalance the portfolio based on market shifts and changing personal goals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK MARKET ADVISORY SNIPPETS TABLE */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 uppercase tracking-tight">Strategic Allocation Benchmarks</h2>
            <p className="text-slate-600 mt-2 max-w-2xl">Standard baseline allocation profiles used to systematically engineer long-term risk-adjusted returns.</p>
          </div>

          {/* Corporate style structured table matrix */}
          <div className="border border-slate-200 rounded-md overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                    <th className="p-4">Profile Model</th>
                    <th className="p-4">Equity Split</th>
                    <th className="p-4">Debt Split</th>
                    <th className="p-4">Ideal Horizon</th>
                    <th className="p-4">Primary Objective</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-bold text-slate-950">Conservative Capital Guard</td>
                    <td className="p-4">20% — Large Cap / Liquid</td>
                    <td className="p-4">80% — Corporate Debt / G-Sec</td>
                    <td className="p-4">1 - 3 Years</td>
                    <td className="p-4">Capital preservation with inflation defense</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-bold text-slate-950">Balanced Milestone Builder</td>
                    <td className="p-4">60% — Flexi Cap / Large & Mid</td>
                    <td className="p-4">40% — Short-Term Debt Funds</td>
                    <td className="p-4">3 - 5 Years</td>
                    <td className="p-4">Steady compounding matched to specific targets</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-bold text-slate-950">Aggressive Alpha Generator</td>
                    <td className="p-4">85% — Mid Cap / Small Cap / Sectoral</td>
                    <td className="p-4">15% — Dynamic Bond / Arbitrage</td>
                    <td className="p-4">5+ Years</td>
                    <td className="p-4">Maximizing long-term geometric equity compounding</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT THE ADVISOR CREDENTIALS (TASK 3 ADDITION) */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-md p-8 shadow-sm">
            <div className="w-16 h-16 bg-blue-600 rounded-md flex items-center justify-center text-white text-xl font-black mb-6">
              SS
            </div>
            <h3 className="text-xl font-bold text-slate-950">Satish Shirode</h3>
            <p className="text-blue-600 font-semibold text-xs uppercase tracking-wider mt-1 mb-6">Principal Wealth Advisor</p>
            
            <div className="space-y-4 text-xs text-slate-600">
              <div className="flex items-start gap-3 border-b border-slate-200/60 pb-3">
                <span className="font-bold text-slate-900 shrink-0">Credentials:</span>
                <p>NISM Series V-A Certified Mutual Fund Advisor. Aligned completely to institutional asset selection frameworks.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-bold text-slate-900 shrink-0">Regulatory:</span>
                <p>AMFI Registered Mutual Fund Distributor. Operating strictly within regulatory parity standards.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-4">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">The Fiduciary Paradigm</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2 mb-6">
              Complete fee transparency. Strategic precision asset allocation.
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Traditional distribution spaces are heavily populated with opaque hybrid commissions and conflicting structures. Many traditional channels favor regular plans because of hidden trailing incentives, often working against the clear mathematical yield goals of HNI families.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              My wealth practice functions via direct parameters. Every dynamic cash flow alignment chart, compound interest target, and deployment layer is custom built for pure efficiency. Your long-term trust is our legal baseline.
            </p>
          </div>
        </div>
      </section>

      {/* ANONYMIZED CLIENT PERFORMANCE MATRIX (TASK 3 ADDITION) */}
      <section className="bg-slate-50 border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Institutional Social Proof</span>
            <h2 className="text-2xl font-extrabold text-slate-900 uppercase tracking-tight mt-2">Optimization Case Summaries</h2>
            <p className="text-slate-600 mt-2 max-w-2xl">Verified structural adjustments made for incoming portfolio nodes to mitigate cost leakage.</p>
          </div>

          <div className="border border-slate-200 rounded-md overflow-hidden shadow-sm bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold uppercase tracking-wider text-xs">
                    <th className="p-4">Profile Archetype</th>
                    <th className="p-4">Legacy Portfolio Status</th>
                    <th className="p-4">Structural Intervention</th>
                    <th className="p-4 text-blue-600">Quantifiable Fiscal Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  {caseStudies.map((study, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-bold text-slate-950">{study.client}</td>
                      <td className="p-4 font-mono text-xs text-slate-500">{study.initial}</td>
                      <td className="p-4 font-medium text-slate-800">{study.strategy}</td>
                      <td className="p-4 font-medium text-emerald-700 bg-emerald-50/30">{study.impact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL INSTUTUTIONAL CTA BANNER */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="border border-slate-200 bg-white p-12 rounded-md shadow-sm">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Is Your Portfolio Outperforming the Market?
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
              Don't leave your mutual fund yields to guesswork. Get a data-driven diagnostic report on asset mix, risk alignment, and underperforming expense ratios completely free.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/portfolio-audit" className="bg-blue-600 text-white px-8 py-3 rounded-md font-semibold tracking-wide hover:bg-blue-700 transition-colors shadow-sm">
                Run Free Portfolio Audit
              </Link>
              <Link href="/services" className="bg-white text-slate-700 border border-slate-300 px-8 py-3 rounded-md font-semibold tracking-wide hover:bg-slate-50 transition-colors shadow-sm">
                Explore Advisory Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}