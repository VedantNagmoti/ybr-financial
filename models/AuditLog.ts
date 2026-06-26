import mongoose, { Schema, Document } from "mongoose";

export interface IAuditLog extends Document {
  // Module 01: Identity & Compliance
  fullName: string;
  mobile: string;
  email?: string;
  age: number;
  intendedRetirementAge: number;
  residentialStatus: string;
  city: string;
  country: string;
  maritalStatus: string;
  childrenCount: string;
  spouseAge?: number;
  dependentParents: string;

  // Module 02: Inflow Matrix
  professionType: string;
  fixedMonthlyIncome: number;
  variableAnnualInflow: number;
  rentalPassiveInflow: number;
  businessNetProfit: number;

  // Module 03: Outflow Matrix
  monthlyLivingOverheads: number;
  homeLoanEmi: number;
  carLoanEmi: number;
  personalLoanEmi: number;
  businessLoanEmi: number;
  totalOutstandingLoans: number;
  weightedInterestRate: number;

  // Module 04: Existing Asset Allocation
  assetEquityValue: number;
  assetDebtValue: number;
  assetProvidentValue: number;
  assetRealEstateValue: number;
  assetGoldValue: number;
  assetAlternativeValue: number;
  portfolioManagementStyle: string;

  // Module 05: Contingency Shielding
  emergencyCashReserve: number;
  healthInsuranceCoverage: number;
  termInsuranceSumAssured: number;
  traditionalPolicyPremiums: number;

  // Module 06: Behavioral Risk Profile
  investmentHorizon: string;
  drawdownPsychology: string;
  wealthPhilosophy: string;

  // Module 07: Milestone Calibration
  primaryGoal: string;
  goalTimelineYears: number;
  estimatedCorpusTodayValue: number;

  // Module 08: Taxation & Legal
  incomeTaxSlabRate: string;
  preferredTaxRegime: string;
  estateWillStatus: string;

  // Diagnostic Outputs
  healthScore: number;
  statusLabel: string;
  targetWealthNeeded: number;
  estimatedMonthlySipNeeded: number;
  recommendations: string[];
  leadStatus: string;
}

const AuditLogSchema: Schema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    age: { type: Number, required: true },
    intendedRetirementAge: { type: Number, required: true },
    residentialStatus: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    maritalStatus: { type: String, required: true },
    childrenCount: { type: String, required: true },
    spouseAge: { type: Number },
    dependentParents: { type: String, required: true },

    professionType: { type: String, required: true },
    fixedMonthlyIncome: { type: Number, default: 0 },
    variableAnnualInflow: { type: Number, default: 0 },
    rentalPassiveInflow: { type: Number, default: 0 },
    businessNetProfit: { type: Number, default: 0 },

    monthlyLivingOverheads: { type: Number, default: 0 },
    homeLoanEmi: { type: Number, default: 0 },
    carLoanEmi: { type: Number, default: 0 },
    personalLoanEmi: { type: Number, default: 0 },
    businessLoanEmi: { type: Number, default: 0 },
    totalOutstandingLoans: { type: Number, default: 0 },
    weightedInterestRate: { type: Number, default: 0 },

    assetEquityValue: { type: Number, default: 0 },
    assetDebtValue: { type: Number, default: 0 },
    assetProvidentValue: { type: Number, default: 0 },
    assetRealEstateValue: { type: Number, default: 0 },
    assetGoldValue: { type: Number, default: 0 },
    assetAlternativeValue: { type: Number, default: 0 },
    portfolioManagementStyle: { type: String, required: true },

    emergencyCashReserve: { type: Number, default: 0 },
    healthInsuranceCoverage: { type: Number, default: 0 },
    termInsuranceSumAssured: { type: Number, default: 0 },
    traditionalPolicyPremiums: { type: Number, default: 0 },

    investmentHorizon: { type: String, required: true },
    drawdownPsychology: { type: String, required: true },
    wealthPhilosophy: { type: String, required: true },

    primaryGoal: { type: String, required: true },
    goalTimelineYears: { type: Number, required: true },
    estimatedCorpusTodayValue: { type: Number, required: true },

    incomeTaxSlabRate: { type: String, required: true },
    preferredTaxRegime: { type: String, required: true },
    estateWillStatus: { type: String, required: true },

    healthScore: { type: Number, required: true },
    statusLabel: { type: String, required: true },
    targetWealthNeeded: { type: Number, required: true },
    estimatedMonthlySipNeeded: { type: Number, required: true },
    recommendations: { type: [String], default: [] },
    leadStatus: { type: String, default: "Pending Callback" }
  },
  { timestamps: true }
);

export default mongoose.models.AuditLog || mongoose.model<IAuditLog>("AuditLog", AuditLogSchema);