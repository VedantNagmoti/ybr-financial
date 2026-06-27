"use client";

import { useState } from "react";

export default function PortfolioAudit() {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  const [formData, setFormData] = useState({
    // Module 01
    fullName: "", mobile: "", email: "", age: "", intendedRetirementAge: "60",
    residentialStatus: "Resident Indian", city: "", country: "India",
    maritalStatus: "Single", childrenCount: "0", spouseAge: "", dependentParents: "0",
    // Module 02
    professionType: "Salaried (Corporate)", fixedMonthlyIncome: "", variableAnnualInflow: "", rentalPassiveInflow: "", businessNetProfit: "",
    // Module 03
    monthlyLivingOverheads: "", homeLoanEmi: "", carLoanEmi: "", personalLoanEmi: "", businessLoanEmi: "", totalOutstandingLoans: "", weightedInterestRate: "",
    // Module 04
    assetEquityValue: "", assetDebtValue: "", assetProvidentValue: "", assetRealEstateValue: "", assetGoldValue: "", assetAlternativeValue: "", portfolioManagementStyle: "Self-Managed",
    // Module 05
    emergencyCashReserve: "", healthInsuranceCoverage: "", termInsuranceSumAssured: "", traditionalPolicyPremiums: "",
    // Module 06
    investmentHorizon: "5 to 7 Years", drawdownPsychology: "Balanced Remainder", wealthPhilosophy: "Balanced Sustainable Growth",
    // Module 07
    primaryGoal: "Retirement Planning", goalTimelineYears: "", estimatedCorpusTodayValue: "",
    // Module 08
    incomeTaxSlabRate: "30%", preferredTaxRegime: "New Simplified Tax Regime", estateWillStatus: "No, Asset Transfer Unlocked"
  });

  const [results, setResults] = useState<{
    healthScore: number; statusLabel: string; targetWealthNeeded: number; estimatedMonthlySipNeeded: number; recommendations: string[];
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep = () => {
    if (currentStep === 1) {
      return formData.fullName.trim() !== "" && /^\d{10}$/.test(formData.mobile) && formData.age !== "" && formData.city.trim() !== "";
    }
    if (currentStep === 2) {
      return formData.fixedMonthlyIncome !== "" && formData.monthlyLivingOverheads !== "";
    }
    if (currentStep === 5) {
      return formData.goalTimelineYears !== "" && formData.estimatedCorpusTodayValue !== "";
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) {
      alert("System Warning: Please complete all required operational fields correctly before advancing.");
      return;
    }
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    } else {
      calculateAssessment();
    }
  };

  const calculateAssessment = () => {
    let score = 100;
    const recs: string[] = [];

    const age = parseInt(formData.age) || 30;
    const monthlyIncome = parseFloat(formData.fixedMonthlyIncome) || 1;
    const overheads = parseFloat(formData.monthlyLivingOverheads) || 0;
    
    // Corrected Variable Identifiers to Match the Payload Shorthand Exactly
    const homeLoanEmi = parseFloat(formData.homeLoanEmi) || 0;
    const carLoanEmi = parseFloat(formData.carLoanEmi) || 0;
    const personalLoanEmi = parseFloat(formData.personalLoanEmi) || 0;
    const businessLoanEmi = parseFloat(formData.businessLoanEmi) || 0;
    const totalEmis = homeLoanEmi + carLoanEmi + personalLoanEmi + businessLoanEmi;

    // Metric 1: Debt-to-Income (DTI) Ratio Drag
    const dti = (totalEmis / monthlyIncome) * 100;
    if (dti > 45) { 
      score -= 25; 
      recs.push("CRITICAL LIABILITY DRAG: Total EMIs consume over 45% of stable cash inflows. Prioritize structured principal repayment."); 
    } else if (dti > 25) { 
      score -= 10; 
      recs.push("MODERATE CASHFLOW RESTRICTION: Debt obligations are capping your maximum SIP compounding velocity."); 
    }

    // Metric 2: Emergency Shielding Safety Buffer
    const totalMonthlyOutflow = overheads + totalEmis;
    const cashReserve = parseFloat(formData.emergencyCashReserve) || 0;
    const runwayMonths = totalMonthlyOutflow > 0 ? cashReserve / totalMonthlyOutflow : 0;
    if (runwayMonths < 3) { 
      score -= 15; 
      recs.push("RISK CORRIDOR OPEN: Emergency reserves cover less than 3 months of operating overheads. Accumulate liquid reserves immediately."); 
    } else if (runwayMonths >= 6) { 
      recs.push("EXCELLENT LIQUIDITY: Contingency insulation provides a stable runway exceeding 6 months."); 
    }

    // Metric 3: Toxic Intermediary Leak Check
    if (formData.portfolioManagementStyle.includes("regular mutual funds")) {
      score -= 15;
      recs.push("REDUNDANT COMMISSION LEAKAGE: Sub-optimal commission structures detected via regular plans. Convert to direct paths to save up to 1.5% annually.");
    }

    // Metric 4: Risk Mitigation Transfer
    const healthIns = parseFloat(formData.healthInsuranceCoverage) || 0;
    const termIns = parseFloat(formData.termInsuranceSumAssured) || 0;
    if (healthIns === 0) { 
      score -= 10; 
      recs.push("CAPITAL THREAT ALERT: Zero independent medical indemnity coverage leaves investment portfolios vulnerable to medical liquidation."); 
    }
    if (termIns < (monthlyIncome * 12 * 10)) { 
      score -= 15; 
      recs.push("SURVIVOR UNDER-INSURANCE: Life protection tier is below the institutional benchmark of 10x net annual earnings."); 
    }

    const calculatedScore = Math.max(10, Math.min(100, score));
    let statusLabel = "Needs Urgent Optimization";
    if (calculatedScore >= 85) statusLabel = "Institutional Excellence Core";
    else if (calculatedScore >= 65) statusLabel = "Stable Monitored Framework";
    else if (calculatedScore >= 45) statusLabel = "Elevated Exposure Vulnerability";

    // Macro Horizon Forecasting
    const timeline = parseInt(formData.goalTimelineYears) || 10;
    const targetBase = parseFloat(formData.estimatedCorpusTodayValue) || 5000000;
    
    // Future value adjusted for standard 6% baseline systemic inflation
    const targetWealth = Math.round(targetBase * Math.pow(1 + 0.06, timeline));
    
    const monthlyReturnRate = 0.12 / 12; // 12% Expected CAGR Anchor
    const totalMonths = timeline * 12;
    const estimatedSipNeeded = Math.round(
      targetWealth / (((Math.pow(1 + monthlyReturnRate, totalMonths) - 1) / monthlyReturnRate) * (1 + monthlyReturnRate))
    );

    if (recs.length === 0) recs.push("Portfolio parameters align cleanly with macro guidelines. Maintain quarterly rebalancing checkups.");

    const fullPayload = {
      ...formData,
      age,
      intendedRetirementAge: parseInt(formData.intendedRetirementAge) || 60,
      spouseAge: formData.spouseAge ? parseInt(formData.spouseAge) : undefined,
      fixedMonthlyIncome: monthlyIncome,
      variableAnnualInflow: parseFloat(formData.variableAnnualInflow) || 0,
      rentalPassiveInflow: parseFloat(formData.rentalPassiveInflow) || 0,
      businessNetProfit: parseFloat(formData.businessNetProfit) || 0,
      monthlyLivingOverheads: overheads,
      homeLoanEmi, carLoanEmi, personalLoanEmi, businessLoanEmi,
      totalOutstandingLoans: parseFloat(formData.totalOutstandingLoans) || 0,
      weightedInterestRate: parseFloat(formData.weightedInterestRate) || 0,
      assetEquityValue: parseFloat(formData.assetEquityValue) || 0,
      assetDebtValue: parseFloat(formData.assetDebtValue) || 0,
      assetProvidentValue: parseFloat(formData.assetProvidentValue) || 0,
      assetRealEstateValue: parseFloat(formData.assetRealEstateValue) || 0,
      assetGoldValue: parseFloat(formData.assetGoldValue) || 0,
      assetAlternativeValue: parseFloat(formData.assetAlternativeValue) || 0,
      emergencyCashReserve: cashReserve,
      healthInsuranceCoverage: healthIns,
      termInsuranceSumAssured: termIns,
      traditionalPolicyPremiums: parseFloat(formData.traditionalPolicyPremiums) || 0,
      goalTimelineYears: timeline,
      estimatedCorpusTodayValue: targetBase,
      healthScore: calculatedScore,
      statusLabel,
      targetWealthNeeded: targetWealth,
      estimatedMonthlySipNeeded: estimatedSipNeeded,
      recommendations: recs.slice(0, 4)
    };

    fetch("/api/audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fullPayload),
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) console.log("🟢 SERVER ARCHIVE: Comprehensive telemetry packet initialized:", data.leadId);
    })
    .catch(err => console.error("🔴 TRANSACTION EXCEPTION:", err));

    setResults({
      healthScore: calculatedScore, 
      statusLabel, 
      targetWealthNeeded: targetWealth, 
      estimatedMonthlySipNeeded: estimatedSipNeeded, 
      recommendations: recs.slice(0, 4)
    });
    setCurrentStep(6);
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Macro Wealth Diagnostic Matrix</h1>
          <p className="text-xs text-slate-500 mt-1">Institutional-grade portfolio assessment for HNI wealth allocation.</p>
        </div>

        {currentStep <= totalSteps && (
          <div className="mb-6 bg-white border border-slate-300 p-4 rounded-md shadow-xs flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Audit Profile Progress</span>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className={`h-1.5 w-10 sm:w-16 rounded-full transition-all duration-300 ${s <= currentStep ? "bg-blue-600" : "bg-slate-200"}`} />
              ))}
            </div>
            <span className="text-[11px] font-black text-blue-600">PHASE 0{currentStep} / 05</span>
          </div>
        )}

        <div className="bg-white border border-slate-300 rounded-md shadow-xs p-6 sm:p-8">
          
          {/* STEP 1: IDENTITY, COMPLIANCE & DEMOGRAPHICS */}
          {currentStep === 1 && (
            <div className="space-y-6 text-xs animate-in fade-in duration-300">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2 uppercase tracking-wide">01. Identity, Compliance & Household Anchors</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="sm:col-span-2 md:col-span-1">
                  <label htmlFor="fullName" className="block font-medium text-slate-700 mb-1">Full Legal Name *</label>
                  <input id="fullName" type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="mobile" className="block font-medium text-slate-700 mb-1">Mobile Core Coordinate *</label>
                  <input id="mobile" type="tel" name="mobile" value={formData.mobile} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="10-digit number" />
                </div>
                <div>
                  <label htmlFor="email" className="block font-medium text-slate-700 mb-1">Secure Email Address</label>
                  <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="client@domain.com" />
                </div>
                <div>
                  <label htmlFor="age" className="block font-medium text-slate-700 mb-1">Current Age *</label>
                  <input id="age" type="number" name="age" value={formData.age} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" />
                </div>
                <div>
                  <label htmlFor="intendedRetirementAge" className="block font-medium text-slate-700 mb-1">Intended Retirement Age</label>
                  <input id="intendedRetirementAge" type="number" name="intendedRetirementAge" value={formData.intendedRetirementAge} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" />
                </div>
                <div>
                  <label htmlFor="residentialStatus" className="block font-medium text-slate-700 mb-1">Residential Status Compliance</label>
                  <select id="residentialStatus" title="Residential Status Compliance" name="residentialStatus" value={formData.residentialStatus} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option>Resident Indian</option>
                    <option>NRI (Non-Resident Indian)</option>
                    <option>PIO / OCI Cardholder</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="city" className="block font-medium text-slate-700 mb-1">City Node *</label>
                  <input id="city" type="text" name="city" value={formData.city} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="Mumbai" />
                </div>
                <div>
                  <label htmlFor="country" className="block font-medium text-slate-700 mb-1">Country Node</label>
                  <input id="country" type="text" name="country" value={formData.country} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" />
                </div>
                <div>
                  <label htmlFor="maritalStatus" className="block font-medium text-slate-700 mb-1">Marital Status</label>
                  <select id="maritalStatus" title="Marital Status" name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option>Single</option>
                    <option>Married</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="childrenCount" className="block font-medium text-slate-700 mb-1">Number of Children</label>
                  <select id="childrenCount" title="Number of Children" name="childrenCount" value={formData.childrenCount} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option>0</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3+</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="dependentParents" className="block font-medium text-slate-700 mb-1">Dependent Parents Size</label>
                  <select id="dependentParents" title="Dependent Parents Size" name="dependentParents" value={formData.dependentParents} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option>0</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3+</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: CASHFLOW STRUCTURING (INFLOWS & OVERHEADS) */}
          {currentStep === 2 && (
            <div className="space-y-6 text-xs animate-in fade-in duration-300">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2 uppercase tracking-wide">02. Household Cashflow Allocation Model</h2>
              
              <div className="space-y-4">
                <h3 className="font-bold text-blue-800 tracking-wider text-[10px] uppercase">A. Inflow Channels</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="professionType" className="block font-medium text-slate-700 mb-1">Primary Profession Archetype</label>
                    <select id="professionType" title="Primary Profession Archetype" name="professionType" value={formData.professionType} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                      <option>Salaried (Corporate)</option>
                      <option>Salaried (Government)</option>
                      <option>Business Owner / Entrepreneur</option>
                      <option>Independent Professional</option>
                      <option>Retired</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="fixedMonthlyIncome" className="block font-medium text-slate-700 mb-1">Fixed Net Monthly In-Hand (₹) *</label>
                    <input id="fixedMonthlyIncome" type="number" name="fixedMonthlyIncome" value={formData.fixedMonthlyIncome} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                  </div>
                  <div>
                    <label htmlFor="variableAnnualInflow" className="block font-medium text-slate-700 mb-1">Variable Annual Bonus/Incentives (₹)</label>
                    <input id="variableAnnualInflow" type="number" name="variableAnnualInflow" value={formData.variableAnnualInflow} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                  </div>
                  <div>
                    <label htmlFor="rentalPassiveInflow" className="block font-medium text-slate-700 mb-1">Monthly Rental / Passive Inflow (₹)</label>
                    <input id="rentalPassiveInflow" type="number" name="rentalPassiveInflow" value={formData.rentalPassiveInflow} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                  </div>
                  <div>
                    <label htmlFor="businessNetProfit" className="block font-medium text-slate-700 mb-1">Annual Business Dividends/Profit (₹)</label>
                    <input id="businessNetProfit" type="number" name="businessNetProfit" value={formData.businessNetProfit} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                  </div>
                </div>

                <h3 className="font-bold text-amber-800 tracking-wider text-[10px] uppercase border-t border-slate-200 pt-4">B. Outflow Burdens & EMIs</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="monthlyLivingOverheads" className="block font-medium text-slate-700 mb-1">Monthly Living Overheads *</label>
                    <input id="monthlyLivingOverheads" type="number" name="monthlyLivingOverheads" value={formData.monthlyLivingOverheads} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="Excluding debt" />
                  </div>
                  <div>
                    <label htmlFor="homeLoanEmi" className="block font-medium text-slate-700 mb-1">Home Loan Monthly EMI (₹)</label>
                    <input id="homeLoanEmi" type="number" name="homeLoanEmi" value={formData.homeLoanEmi} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                  </div>
                  <div>
                    <label htmlFor="carLoanEmi" className="block font-medium text-slate-700 mb-1">Vehicle/Car Monthly EMI (₹)</label>
                    <input id="carLoanEmi" type="number" name="carLoanEmi" value={formData.carLoanEmi} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                  </div>
                  <div>
                    <label htmlFor="personalLoanEmi" className="block font-medium text-slate-700 mb-1">Personal/Education Monthly EMI (₹)</label>
                    <input id="personalLoanEmi" type="number" name="personalLoanEmi" value={formData.personalLoanEmi} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                  </div>
                  <div>
                    <label htmlFor="totalOutstandingLoans" className="block font-medium text-slate-700 mb-1">Outstanding Loans Balance (₹)</label>
                    <input id="totalOutstandingLoans" type="number" name="totalOutstandingLoans" value={formData.totalOutstandingLoans} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="Total principal" />
                  </div>
                  <div>
                    <label htmlFor="weightedInterestRate" className="block font-medium text-slate-700 mb-1">Weighted Interest Rate on Debt (%)</label>
                    <input id="weightedInterestRate" type="number" name="weightedInterestRate" value={formData.weightedInterestRate} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="e.g. 9.5" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: EXISTING PORTFOLIO ASSET ALLOCATION INVENTORY */}
          {currentStep === 3 && (
            <div className="space-y-6 text-xs animate-in fade-in duration-300">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2 uppercase tracking-wide">03. Current Portfolio Asset Ledger</h2>
              <p className="text-[11px] text-slate-500">Provide broad market estimates of current capital holdings to check diversification alignment.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="assetEquityValue" className="block font-medium text-slate-700 mb-1">Equity Mutual Funds & Stocks (₹)</label>
                  <input id="assetEquityValue" type="number" name="assetEquityValue" value={formData.assetEquityValue} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                </div>
                <div>
                  <label htmlFor="assetDebtValue" className="block font-medium text-slate-700 mb-1">Fixed Deposits & Debt Funds (₹)</label>
                  <input id="assetDebtValue" type="number" name="assetDebtValue" value={formData.assetDebtValue} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                </div>
                <div>
                  <label htmlFor="assetProvidentValue" className="block font-medium text-slate-700 mb-1">Provident Funds (EPF, PPF, NPS) (₹)</label>
                  <input id="assetProvidentValue" type="number" name="assetProvidentValue" value={formData.assetProvidentValue} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                </div>
                <div>
                  <label htmlFor="assetRealEstateValue" className="block font-medium text-slate-700 mb-1">Commercial / Secondary Real Estate (₹)</label>
                  <input id="assetRealEstateValue" type="number" name="assetRealEstateValue" value={formData.assetRealEstateValue} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="Exclude primary home" />
                </div>
                <div>
                  <label htmlFor="assetGoldValue" className="block font-medium text-slate-700 mb-1">Physical Gold & SGB Holdings (₹)</label>
                  <input id="assetGoldValue" type="number" name="assetGoldValue" value={formData.assetGoldValue} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                </div>
                <div>
                  <label htmlFor="assetAlternativeValue" className="block font-medium text-slate-700 mb-1">Alternative Assets / Crypto (₹)</label>
                  <input id="assetAlternativeValue" type="number" name="assetAlternativeValue" value={formData.assetAlternativeValue} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                </div>
                <div className="sm:col-span-2 md:col-span-3 border-t border-slate-200 pt-4">
                  <label htmlFor="portfolioManagementStyle" className="block font-medium text-slate-700 mb-2">Primary Portfolio Management Vehicle Style</label>
                  <select id="portfolioManagementStyle" title="Primary Portfolio Management Vehicle Style" name="portfolioManagementStyle" value={formData.portfolioManagementStyle} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option value="Self-Managed">Self-Managed (Direct stocks/mutual funds)</option>
                    <option value="Managed by Bank RM">Managed by Banking Relationship Manager</option>
                    <option value="regular mutual funds via broker">Traditional Regular Mutual Fund Plans via Local Agent/Broker</option>
                    <option value="Independent Advisor">Managed via Fee-Only Independent Registered Advisor</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: RISK MITIGATION & VOLATILITY PSYCHOLOGY */}
          {currentStep === 4 && (
            <div className="space-y-6 text-xs animate-in fade-in duration-300">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2 uppercase tracking-wide">04. Contingency Insulation & Market Psychology</h2>
              
              <div className="space-y-4">
                <h3 className="font-bold text-emerald-800 tracking-wider text-[10px] uppercase">A. Protection Layer Assets</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="emergencyCashReserve" className="block font-medium text-slate-700 mb-1">Emergency Cash Reserve Buffer (₹)</label>
                    <input id="emergencyCashReserve" type="number" name="emergencyCashReserve" value={formData.emergencyCashReserve} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="Savings/Liquid funds" />
                  </div>
                  <div>
                    <label htmlFor="healthInsuranceCoverage" className="block font-medium text-slate-700 mb-1">Health Insurance Cover Value (₹)</label>
                    <input id="healthInsuranceCoverage" type="number" name="healthInsuranceCoverage" value={formData.healthInsuranceCoverage} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="Exclude company policy" />
                  </div>
                  <div>
                    <label htmlFor="termInsuranceSumAssured" className="block font-medium text-slate-700 mb-1">Pure Term Life Insurance Benefit (₹)</label>
                    <input id="termInsuranceSumAssured" type="number" name="termInsuranceSumAssured" value={formData.termInsuranceSumAssured} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="Total death assurance" />
                  </div>
                  <div className="sm:col-span-2 md:col-span-1">
                    <label htmlFor="traditionalPolicyPremiums" className="block font-medium text-slate-700 mb-1">Traditional Endowment/ULIP Premium (₹/yr)</label>
                    <input id="traditionalPolicyPremiums" type="number" name="traditionalPolicyPremiums" value={formData.traditionalPolicyPremiums} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="0" />
                  </div>
                </div>

                <h3 className="font-bold text-purple-800 tracking-wider text-[10px] uppercase border-t border-slate-200 pt-4">B. Volatility & Risk Appetite Behavioral Metrics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="investmentHorizon" className="block font-medium text-slate-700 mb-1">Target Core Capital Investment Horizon</label>
                    <select id="investmentHorizon" title="Target Core Capital Investment Horizon" name="investmentHorizon" value={formData.investmentHorizon} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                      <option>Under 3 Years</option>
                      <option>3 to 5 Years</option>
                      <option>5 to 7 Years</option>
                      <option>7 to 10 Years</option>
                      <option>10+ Years</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="drawdownPsychology" className="block font-medium text-slate-700 mb-1">Reaction to sudden 20% equity correction</label>
                    <select id="drawdownPsychology" title="Reaction to sudden 20% equity correction" name="drawdownPsychology" value={formData.drawdownPsychology} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                      <option value="Panic liquidate">Panic entirely, liquidate holdings to cash to stop loss</option>
                      <option value="Balanced Remainder">Do nothing, anxious but remain fully invested</option>
                      <option value="Aggressive buyer">View as systemic discount clearance, increase active SIP sizes</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: MILESTONE HORIZONS, TAX REGIMES & WILL COMPLIANCE */}
          {currentStep === 5 && (
            <div className="space-y-6 text-xs animate-in fade-in duration-300">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-2 uppercase tracking-wide">05. Macro Objectives, Tax Slates & Succession Framework</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="primaryGoal" className="block font-medium text-slate-700 mb-1">Primary Wealth Trajectory Goal</label>
                  <select id="primaryGoal" title="Primary Wealth Trajectory Goal" name="primaryGoal" value={formData.primaryGoal} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option value="Retirement Planning">Retirement / FIRE Planning</option>
                    <option value="Child Education">Child Higher Education Fund</option>
                    <option value="Wealth Creation">Long-Term Wealth Compounding (Alpha Focus)</option>
                    <option value="Estate Guarding">Generational Transfer Structuring</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="goalTimelineYears" className="block font-medium text-slate-700 mb-1">Target Timeline Core (Years) *</label>
                  <input id="goalTimelineYears" type="number" name="goalTimelineYears" value={formData.goalTimelineYears} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="e.g. 15" />
                </div>
                <div>
                  <label htmlFor="estimatedCorpusTodayValue" className="block font-medium text-slate-700 mb-1">Estimated Corpus in Today's Values (₹) *</label>
                  <input id="estimatedCorpusTodayValue" type="number" name="estimatedCorpusTodayValue" value={formData.estimatedCorpusTodayValue} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 outline-none text-slate-900" placeholder="Current cost anchor" />
                </div>
                <div>
                  <label htmlFor="incomeTaxSlabRate" className="block font-medium text-slate-700 mb-1">Current Personal Income Tax Slab</label>
                  <select id="incomeTaxSlabRate" title="Current Personal Income Tax Slab" name="incomeTaxSlabRate" value={formData.incomeTaxSlabRate} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option>10% Slab</option>
                    <option>20% Slab</option>
                    <option>30% Slab</option>
                    <option>Peak Surcharge Tiers (&gt; ₹50L+ Income)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="preferredTaxRegime" className="block font-medium text-slate-700 mb-1">Preferred Active Fiscal Regime</label>
                  <select id="preferredTaxRegime" title="Preferred Active Fiscal Regime" name="preferredTaxRegime" value={formData.preferredTaxRegime} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option>New Simplified Tax Regime</option>
                    <option>Old Tax Regime (Claiming 80C/80D/Home Loan)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="estateWillStatus" className="block font-medium text-slate-700 mb-1">Succession Estate Legal Will Status</label>
                  <select id="estateWillStatus" title="Succession Estate Legal Will Status" name="estateWillStatus" value={formData.estateWillStatus} onChange={handleChange} className="w-full text-xs border border-slate-300 rounded-md p-2 bg-white outline-none text-slate-900">
                    <option>Yes, Legally Formalized</option>
                    <option>No, Asset Transfer Unlocked</option>
                    <option>Requires Review / Setup Advisory</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: COMPLEX REPORT SHEET VIEW */}
          {currentStep === 6 && results && (
            <div className="animate-in zoom-in-95 text-xs duration-500">
              <div className="text-center bg-slate-50 border border-slate-200 rounded-md p-6 mb-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Diagnostic Capital Efficiency Rating</span>
                <div className="text-5xl font-black text-blue-600 my-2">{results.healthScore}<span className="text-lg font-normal text-slate-400">/100</span></div>
                <div className="inline-block bg-blue-600 text-white text-[11px] font-bold px-4 py-1 rounded-full shadow-xs">{results.statusLabel}</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="border border-slate-200 rounded-md p-4 bg-white shadow-xs">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Inflation-Indexed Goal Target Future Corpus</span>
                  <span className="text-lg font-black text-slate-900 mt-1 block">₹{results.targetWealthNeeded.toLocaleString("en-IN")}</span>
                </div>
                <div className="border border-blue-200 rounded-md p-4 bg-blue-50/40 border-l-4 border-l-blue-600 shadow-xs">
                  <span className="text-[10px] font-bold uppercase text-blue-600 block">Recommended Strategy Monthly Mutual Fund SIP</span>
                  <span className="text-lg font-black text-blue-700 mt-1 block">₹{results.estimatedMonthlySipNeeded.toLocaleString("en-IN")} <span className="text-xs font-normal text-slate-400">/ mo</span></span>
                </div>
              </div>

              <div className="border border-slate-200 rounded-md p-4 bg-slate-50 mb-6">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-tight mb-3">Key Strategic Allocation Directives</h3>
                <ul className="space-y-2">
                  {results.recommendations.map((rec, idx) => (
                    <li key={idx} className="text-slate-700 flex items-start gap-2 leading-relaxed">
                      <span className="text-blue-500 font-bold mt-0.5">▪</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => {
                  const msg = `Hello Satish, I have processed my comprehensive macro wealth audit. Health Score: ${results.healthScore}/100. Target Milestone Corpus: ₹${results.targetWealthNeeded.toLocaleString("en-IN")}. Requesting institutional portfolio review session.`;
                  window.open(`https://wa.me/919011090101?text=${encodeURIComponent(msg)}`, "_blank");
                }}
                className="w-full text-center bg-slate-900 text-white text-xs font-bold uppercase tracking-wider py-3 rounded-md hover:bg-blue-600 transition-colors shadow-sm block cursor-pointer"
              >
                Submit Detailed Audit Logs & Establish Connection Framework
              </button>
            </div>
          )}

          {/* CONTROLS PANEL */}
          {currentStep <= totalSteps && (
            <div className="flex justify-between items-center border-t border-slate-200 pt-4 mt-6">
              <button type="button" onClick={() => currentStep > 1 && setCurrentStep(currentStep - 1)} disabled={currentStep === 1} className="px-4 py-2 text-xs font-semibold uppercase border border-slate-300 rounded-md text-slate-500 hover:bg-slate-50 transition-colors disabled:opacity-30">
                &larr; Return
              </button>
              <button type="button" onClick={handleNext} className="px-5 py-2 text-xs font-bold uppercase bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors shadow-xs">
                {currentStep === totalSteps ? "Compile Macro Diagnostic" : "Advance Step \u2192"}
              </button>
            </div>
          )}

        </div>
      </div>
    </main>
  );
}