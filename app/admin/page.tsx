"use client";

import { useState, useEffect } from "react";

// Unified interface representing the dual-data stream from the API
interface UnifiedLead {
  _id: string;
  name: string;
  type: string;
  context: string;
  contact: string;
  status: string;
  createdAt: string;
  isAudit: boolean;
  rawData: any; 
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<UnifiedLead[]>([]);
  const [selectedLead, setSelectedLead] = useState<UnifiedLead | null>(null);
  const [loading, setLoading] = useState(true);

  // Core metrics tally registers
  const [metrics, setMetrics] = useState({
    totalAudits: 0,
    totalCallbacks: 0,
    pendingAction: 0
  });

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin");
      const result = await response.json();
      if (result.success) {
        setLeads(result.ledger);
        
        // Calculate macro performance telemetry metrics live
        const auditsCount = result.ledger.filter((x: any) => x.isAudit).length;
        const callbacksCount = result.ledger.filter((x: any) => !x.isAudit).length;
        const pendingCount = result.ledger.filter((x: any) => x.status === "Pending").length;

        setMetrics({
          totalAudits: auditsCount,
          totalCallbacks: callbacksCount,
          pendingAction: pendingCount
        });
      }
    } catch (error) {
      console.error("🔴 LEAD TELEMETRY ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLeads(); }, []);

  const toggleStatus = async (id: string, currentStatus: string, isAudit: boolean) => {
    try {
      const response = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, currentStatus, isAudit })
      });
      const result = await response.json();
      
      if (result.success) {
        setLeads(leads.map(l => l._id === id ? { ...l, status: result.updatedStatus } : l));
        if (selectedLead?._id === id) {
          setSelectedLead({ ...selectedLead, status: result.updatedStatus });
        }
      }
    } catch (error) {
      console.error("🔴 STATUS MUTATION FAILURE:", error);
    }
  };

  // Split the data streams for the dual-table layout
  const callbackLeads = leads.filter(lead => !lead.isAudit);
  const auditLeads = leads.filter(lead => lead.isAudit);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <p className="text-xs font-bold tracking-widest text-slate-500 animate-pulse">SYNCHRONIZING HIGH-DENSITY SECURE TELEMETRY...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-full mx-auto">
        
        {/* HEADER & METRICS */}
        <div className="mb-6 border-b border-slate-200 pb-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Advisor Operations Desk</h1>
            <p className="text-[11px] text-slate-500 mt-0.5">Comprehensive macro financial profiles and intake streams.</p>
          </div>
          <button onClick={fetchLeads} className="bg-white border border-slate-300 text-slate-700 font-medium text-xs px-3 py-1.5 rounded-md hover:bg-slate-50 shadow-xs transition-all">
            Refresh Matrix
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white border border-slate-200 rounded-md p-4 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Portfolio Audits Run</span>
            <p className="text-2xl font-black text-slate-950 mt-1">{metrics.totalAudits}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-md p-4 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Callback Enquiries Received</span>
            <p className="text-2xl font-black text-slate-950 mt-1">{metrics.totalCallbacks}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-md p-4 border-l-4 border-l-blue-600 shadow-sm">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">Action Items Pending</span>
            <p className="text-2xl font-black text-slate-950 mt-1">{metrics.pendingAction}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          
          {/* LEFT COLUMN: DUAL LEDGER TABLES */}
          <div className="xl:col-span-1 space-y-6">
            
            {/* TABLE 1: QUICK CALLBACKS (PRIORITY) */}
            <div className="bg-white border border-blue-200 rounded-md shadow-sm overflow-hidden">
              <div className="bg-blue-50 p-3 border-b border-blue-200 flex justify-between items-center">
                <h2 className="text-[11px] font-bold text-blue-800 uppercase tracking-wide flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span> Priority Callback Queue
                </h2>
                <span className="text-[9px] font-bold bg-white text-blue-700 px-2 py-0.5 rounded border border-blue-200">{callbackLeads.length}</span>
              </div>
              <div className="overflow-y-auto max-h-[40vh]">
                <table className="w-full text-left border-collapse text-xs">
                  <tbody className="divide-y divide-slate-100">
                    {callbackLeads.map((lead) => (
                      <tr key={lead._id} onClick={() => setSelectedLead(lead)} className={`cursor-pointer transition-colors ${selectedLead?._id === lead._id ? "bg-blue-50/60" : "hover:bg-slate-50/50"}`}>
                        <td className="p-3">
                          <div className="text-slate-900 font-semibold">{lead.name}</div>
                          <div className="text-slate-500 text-[10px] mt-0.5">{lead.contact} | {new Date(lead.createdAt).toLocaleDateString("en-IN")}</div>
                        </td>
                        <td className="p-3 text-right">
                          <span className={`px-2 py-0.5 rounded-sm font-bold text-[9px] uppercase tracking-wider inline-block ${
                            lead.status === "Pending" ? "bg-amber-50 text-amber-700" :
                            lead.status === "Archived" ? "bg-slate-100 text-slate-600" :
                            "bg-emerald-50 text-emerald-700"
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {callbackLeads.length === 0 && <tr><td className="p-6 text-center text-slate-400 font-medium text-[11px]">No pending callback requests.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>

            {/* TABLE 2: DEEP PORTFOLIO AUDITS */}
            <div className="bg-white border border-slate-300 rounded-md shadow-sm overflow-hidden">
              <div className="bg-slate-100 p-3 border-b border-slate-300 flex justify-between items-center">
                <h2 className="text-[11px] font-bold text-slate-700 uppercase tracking-wide">Comprehensive Audit Ledger</h2>
                <span className="text-[9px] font-bold bg-white text-slate-600 px-2 py-0.5 rounded border border-slate-200">{auditLeads.length}</span>
              </div>
              <div className="overflow-y-auto max-h-[40vh]">
                <table className="w-full text-left border-collapse text-xs">
                  <tbody className="divide-y divide-slate-200">
                    {auditLeads.map((lead) => (
                      <tr key={lead._id} onClick={() => setSelectedLead(lead)} className={`cursor-pointer transition-colors ${selectedLead?._id === lead._id ? "bg-purple-50/50" : "hover:bg-slate-50/50"}`}>
                        <td className="p-3">
                          <div className="text-slate-900 font-semibold">{lead.name}</div>
                          <div className="text-slate-500 text-[10px] mt-0.5">Score: {lead.rawData.healthScore || lead.rawData.calculatedScore}/100 | {new Date(lead.createdAt).toLocaleDateString("en-IN")}</div>
                        </td>
                        <td className="p-3 text-right">
                          <span className={`px-2 py-0.5 rounded-sm font-bold text-[9px] uppercase tracking-wider inline-block ${
                            lead.status === "Pending" ? "bg-amber-50 text-amber-700" :
                            lead.status === "Archived" ? "bg-slate-100 text-slate-600" :
                            "bg-emerald-50 text-emerald-700"
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {auditLeads.length === 0 && <tr><td className="p-6 text-center text-slate-400 font-medium text-[11px]">No portfolio audits captured yet.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: UPGRADED CLIENT PROFILE INSPECTOR PANEL */}
          <div className="xl:col-span-2 bg-white border border-slate-300 rounded-md shadow-sm p-6 space-y-6 min-h-[500px]">
            <div className="border-b border-slate-200 pb-3 flex justify-between items-center">
              <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Comprehensive Profile Inspector</h2>
              {selectedLead && (
                <button
                  onClick={() => toggleStatus(selectedLead._id, selectedLead.status, selectedLead.isAudit)}
                  className={`px-3 py-1.5 font-bold rounded-md border text-[10px] uppercase transition shadow-sm ${
                    selectedLead.status === "Pending" ? "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100" :
                    selectedLead.status === "Archived" ? "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200" :
                    "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                  }`}
                >
                  Status: {selectedLead.status} ⚙️
                </button>
              )}
            </div>
            
            {selectedLead ? (
              <div className="space-y-6 text-xs text-slate-800 animate-in fade-in duration-300">
                
                {selectedLead.isAudit ? (
                  /* ======================================================== */
                  /* AUDIT MATRIX: 8-MODULE HIGH DENSITY RENDER               */
                  /* ======================================================== */
                  <>
                    {/* GRID 1: IDENTITY & JURISDICTION COMPLIANCE */}
                    <div>
                      <h3 className="font-bold text-purple-700 uppercase tracking-wider text-[10px] mb-2">Module 01: Identity & Compliance Anchors</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-md border border-slate-200">
                        <div><span className="text-slate-400 block font-medium">Legal Name</span><span className="font-bold text-slate-900">{selectedLead.rawData.fullName || selectedLead.name}</span></div>
                        <div><span className="text-slate-400 block font-medium">Mobile Network</span><span className="font-bold text-slate-900">{selectedLead.rawData.mobileNumber || selectedLead.contact}</span></div>
                        <div><span className="text-slate-400 block font-medium">Target Ret. Horizon</span><span className="font-bold text-slate-900">{selectedLead.rawData.age} &rarr; {selectedLead.rawData.intendedRetirementAge} yrs</span></div>
                        <div><span className="text-slate-400 block font-medium">FEMA Status</span><span className="font-bold text-amber-700">{selectedLead.rawData.residentialStatus}</span></div>
                        <div><span className="text-slate-400 block font-medium">Geographic Node</span><span className="font-bold text-slate-900">{selectedLead.rawData.city}, {selectedLead.rawData.country}</span></div>
                        <div><span className="text-slate-400 block font-medium">Marital Status</span><span className="font-bold text-slate-900">{selectedLead.rawData.maritalStatus}</span></div>
                        <div><span className="text-slate-400 block font-medium">Children Size</span><span className="font-bold text-slate-900">{selectedLead.rawData.childrenCount} kids</span></div>
                        <div><span className="text-slate-400 block font-medium">Dependent Parents</span><span className="font-bold text-slate-900">{selectedLead.rawData.dependentParents} members</span></div>
                      </div>
                    </div>

                    {/* GRID 2: CASHFLOW CHANNELS & LIABILITY SQUEEZE */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-bold text-blue-800 uppercase tracking-wider text-[10px] mb-2">Module 02: Inflow Trajectories</h3>
                        <div className="space-y-2 bg-slate-50 p-3 rounded-md border border-slate-200">
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Profession Type:</span><span className="font-bold text-slate-900">{selectedLead.rawData.professionType || selectedLead.rawData.primaryProfessionType}</span></div>
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Fixed In-Hand /mo:</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.fixedMonthlyIncome || 0).toLocaleString("en-IN")}</span></div>
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Variable Annual Bonus:</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.variableAnnualInflow || 0).toLocaleString("en-IN")}</span></div>
                          <div className="flex justify-between"><span>Rental/Passive Income:</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.rentalPassiveInflow || 0).toLocaleString("en-IN")}</span></div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-amber-800 uppercase tracking-wider text-[10px] mb-2">Module 03: Outflows & Debt Drag</h3>
                        <div className="space-y-2 bg-slate-50 p-3 rounded-md border border-slate-200">
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Living Overheads /mo:</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.monthlyLivingOverheads || 0).toLocaleString("en-IN")}</span></div>
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Total Debt Balance:</span><span className="font-bold text-red-600">₹{Number(selectedLead.rawData.totalOutstandingLoans || 0).toLocaleString("en-IN")}</span></div>
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Loan Interest Friction:</span><span className="font-bold text-slate-900">{selectedLead.rawData.weightedInterestRate}% W.A.</span></div>
                          <div className="flex justify-between"><span>EMIs (Home/Car/Pers):</span><span className="font-bold text-red-700">₹{Number(selectedLead.rawData.monthlyLoanEmiBurden || selectedLead.rawData.homeLoanEmi || 0).toLocaleString("en-IN")} /mo</span></div>
                        </div>
                      </div>
                    </div>

                    {/* GRID 3: GRANULAR BALANCES (THE TRUE PORTFOLIO AUDIT) */}
                    <div>
                      <h3 className="font-bold text-purple-800 uppercase tracking-wider text-[10px] mb-2">Module 04: Market Holding Inventory</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-md border border-slate-200">
                        <div><span className="text-slate-400 block font-medium">Equity & Stocks</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.assetEquityValue || selectedLead.rawData.equityValuation || 0).toLocaleString("en-IN")}</span></div>
                        <div><span className="text-slate-400 block font-medium">FDs & Debt Funds</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.assetDebtValue || selectedLead.rawData.debtValuation || 0).toLocaleString("en-IN")}</span></div>
                        <div><span className="text-slate-400 block font-medium">Provident (EPF/PPF)</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.assetProvidentValue || selectedLead.rawData.providentValuation || 0).toLocaleString("en-IN")}</span></div>
                        <div><span className="text-slate-400 block font-medium">Real Estate</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.assetRealEstateValue || selectedLead.rawData.realEstateValuation || 0).toLocaleString("en-IN")}</span></div>
                        <div><span className="text-slate-400 block font-medium">Gold Commodities</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.assetGoldValue || selectedLead.rawData.goldValuation || 0).toLocaleString("en-IN")}</span></div>
                        <div><span className="text-slate-400 block font-medium">Crypto/Alternative</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.assetAlternativeValue || selectedLead.rawData.alternativeValuation || 0).toLocaleString("en-IN")}</span></div>
                        <div className="col-span-2 bg-amber-50 border border-amber-200 p-1.5 rounded-sm"><span className="text-amber-800 block font-bold text-[9px] uppercase tracking-wide">Management Vehicle Drag</span><span className="font-bold text-amber-900 block mt-0.5 leading-tight">{selectedLead.rawData.portfolioManagementStyle || "Not Specified"}</span></div>
                      </div>
                    </div>

                    {/* GRID 4: INSULATION LAYER & BEHAVIORAL RISK */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-bold text-emerald-800 uppercase tracking-wider text-[10px] mb-2">Module 05: Contingency Barriers</h3>
                        <div className="space-y-2 bg-slate-50 p-3 rounded-md border border-slate-200">
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Emergency Reserve:</span><span className="font-bold text-emerald-700">₹{Number(selectedLead.rawData.emergencyCashReserve || 0).toLocaleString("en-IN")}</span></div>
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Health Indemnity:</span><span className="font-bold text-slate-900">₹{Number(selectedLead.rawData.healthInsuranceCoverage || 0).toLocaleString("en-IN")}</span></div>
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Term Life Cover:</span><span className="font-bold text-blue-700">₹{Number(selectedLead.rawData.termInsuranceSumAssured || 0).toLocaleString("en-IN")}</span></div>
                          <div className="flex justify-between"><span>Endowment/ULIP:</span><span className="font-bold text-amber-700">₹{Number(selectedLead.rawData.traditionalPolicyPremiums || 0).toLocaleString("en-IN")} /yr</span></div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-2">Module 06: Risk Psychology</h3>
                        <div className="space-y-2 bg-slate-50 p-3 rounded-md border border-slate-200">
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Investment Horizon:</span><span className="font-bold text-slate-900">{selectedLead.rawData.investmentHorizon}</span></div>
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Drawdown Psychology:</span><span className="font-bold text-purple-700">{selectedLead.rawData.drawdownPsychology || "Market Hold"}</span></div>
                          <div className="flex justify-between"><span>Core Philosophy:</span><span className="font-bold text-blue-800">{selectedLead.rawData.wealthPhilosophy || selectedLead.rawData.primaryWealthPhilosophy}</span></div>
                        </div>
                      </div>
                    </div>

                    {/* GRID 5: TARGET MILESTONES & FISCAL OPTIMIZATION */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200 pt-4">
                      <div>
                        <h3 className="font-bold text-slate-800 uppercase tracking-wider text-[10px] mb-2">Module 07: Horizon Targets</h3>
                        <div className="space-y-1 bg-slate-50 p-3 rounded-md border border-slate-200">
                          <div><span className="text-slate-400 font-medium">Anchor Goal:</span> <strong className="text-slate-900">{selectedLead.rawData.primaryGoal || selectedLead.rawData.primaryGoalPriority}</strong></div>
                          <div><span className="text-slate-400 font-medium">Target Window:</span> <strong className="text-slate-900">{selectedLead.rawData.goalTimelineYears || selectedLead.rawData.targetTimelineYears} Years</strong></div>
                          <div><span className="text-slate-400 font-medium">Target Corpus:</span> <strong className="text-blue-700">₹{Number(selectedLead.rawData.targetWealthNeeded || selectedLead.rawData.estimatedCapitalNeeded || 0).toLocaleString("en-IN")}</strong></div>
                          <div><span className="text-slate-400 font-medium">Score Status:</span> <strong className="text-emerald-700 text-sm">{selectedLead.rawData.healthScore || selectedLead.rawData.calculatedScore} / 100</strong></div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 uppercase tracking-wider text-[10px] mb-2">Module 08: Fiscal & Succession</h3>
                        <div className="space-y-2 bg-slate-50 p-3 rounded-md border border-slate-200">
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Income Tax Tier:</span><span className="font-bold text-red-600">{selectedLead.rawData.incomeTaxSlabRate || selectedLead.rawData.currentTaxSlab}</span></div>
                          <div className="flex justify-between border-b border-slate-200 pb-1"><span>Active Regime:</span><span className="font-bold text-slate-900">{selectedLead.rawData.preferredTaxRegime || selectedLead.rawData.preferredActiveTaxRegime}</span></div>
                          <div className="flex justify-between"><span>Estate Will:</span><span className="font-bold text-purple-800">{selectedLead.rawData.estateWillStatus || selectedLead.rawData.estatePlanningStatus}</span></div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  /* ======================================================== */
                  /* QUICK CALLBACK: STREAMLINED DATA RENDER                  */
                  /* ======================================================== */
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-blue-700 uppercase tracking-wider text-[10px] mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span> Callback Lead Telemetry
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-md border border-blue-100">
                        <div><span className="text-slate-400 block font-medium">Client Name</span><span className="font-bold text-slate-900 text-sm">{selectedLead.name}</span></div>
                        <div><span className="text-slate-400 block font-medium">Mobile Network</span><span className="font-bold text-slate-900 text-sm">{selectedLead.contact}</span></div>
                        <div><span className="text-slate-400 block font-medium">Preferred Comm Window</span><span className="font-bold text-blue-700">{selectedLead.rawData.preferredTime}</span></div>
                        <div><span className="text-slate-400 block font-medium">Advisory Focus</span><span className="font-bold text-slate-900">{selectedLead.context}</span></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* DIRECT ACTION TRIGGERS (UNIVERSAL) */}
                <div className="pt-4 border-t border-slate-200 flex gap-3">
                  <a href={`tel:${selectedLead.contact}`} className="flex-1 text-center bg-blue-600 text-white font-bold uppercase tracking-wider py-2.5 rounded-md hover:bg-blue-700 shadow-xs transition-colors">
                    Place Operational Line Call
                  </a>
                  <button 
                    onClick={() => {
                      const msg = selectedLead.isAudit
                        ? `Hello ${selectedLead.name}, this is Satish Shirode. I have reviewed your deep macro wealth diagnostic audit logs. Your score is ${selectedLead.rawData.healthScore || selectedLead.rawData.calculatedScore}/100. Let's validate your tax optimizations and insurance gaps over a call.`
                        : `Hello ${selectedLead.name}, this is Satish Shirode following up on your callback request regarding: ${selectedLead.context}.`;
                      window.open(`https://wa.me/${selectedLead.contact.replace(/[^\d]/g, "")}?text=${encodeURIComponent(msg)}`, "_blank");
                    }}
                    className="border border-slate-300 text-slate-700 font-bold uppercase tracking-wider px-4 rounded-md hover:bg-slate-50 shadow-xs transition-all"
                  >
                    WhatsApp Outreach
                  </button>
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 text-slate-400 font-medium border border-dashed border-slate-300 rounded-md">
                Select a client intake file from the ledger timeline list matrix to load zero-blind-spot advisory metrics.
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}