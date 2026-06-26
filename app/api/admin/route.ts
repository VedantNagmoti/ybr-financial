import { NextResponse } from "next/server";
import mongoose from "mongoose";
import AuditLog from "@/models/AuditLog";
import ContactLog from "@/models/ContactLog";

const MONGODB_URI = process.env.MONGODB_URI || "";

async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  try {
    await mongoose.connect(MONGODB_URI);
  } catch (err) {
    console.error("🔴 ADMIN API RECONNAISSANCE TUNNEL FAILURE:", err);
    throw new Error("Database connection failed");
  }
}

export async function GET() {
  try {
    await connectDB();

    // Pull records from both data pipelines simultaneously
    const portfolioAudits = await AuditLog.find({}).sort({ createdAt: -1 }).lean();
    const contactCallbacks = await ContactLog.find({}).sort({ createdAt: -1 }).lean();

    // Map portfolio audits to match a common dashboard matrix row interface
    const normalizedAudits = portfolioAudits.map((item: any) => ({
      _id: item._id,
      name: item.fullName || "Anonymous Client",
      type: "Deep Portfolio Audit",
      context: item.primaryGoalPriority || "General Consulting",
      contact: item.mobileNumber,
      // CRITICAL FIX: Pulling from leadStatus for AuditLogs
      status: item.leadStatus || "Pending", 
      createdAt: item.createdAt,
      rawData: item,
      isAudit: true
    }));

    // Map contact requests to match the exact same row layout framework
    const normalizedContacts = contactCallbacks.map((item: any) => ({
      _id: item._id,
      name: item.clientName,
      type: "Quick Callback Request",
      context: item.portfolioContext,
      contact: item.contactNumber,
      // ContactLogs use the standard 'status' field
      status: item.status || "Pending",
      createdAt: item.createdAt,
      rawData: item,
      isAudit: false
    }));

    // Merge both arrays and sort chronologically by newest incoming transaction stamp
    const unifiedMasterLedger = [...normalizedAudits, ...normalizedContacts].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return NextResponse.json({ success: true, ledger: unifiedMasterLedger }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Internal API Fetch Failure" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    await connectDB();
    const { id, currentStatus, isAudit } = await request.json();

    if (!id || !currentStatus) {
      return NextResponse.json({ error: "Missing required tracking parameters." }, { status: 400 });
    }

    // Determine target cycle map state toggle
    const nextStatusMap: { [key: string]: "Pending" | "Processed" | "Archived" | "Contacted" } = {
      Pending: isAudit ? "Processed" : "Contacted",
      Processed: "Archived",
      Contacted: "Archived",
      Archived: "Pending"
    };

    const targetStatus = nextStatusMap[currentStatus] || "Pending";
    let updatedRecord;

    if (isAudit) {
      // CRITICAL FIX: Mutating the 'leadStatus' field specifically for AuditLogs
      updatedRecord = await AuditLog.findByIdAndUpdate(
        id,
        { leadStatus: targetStatus },
        { returnDocument: "after" }
      );
    } else {
      // Mutating the 'status' field for ContactLogs
      updatedRecord = await ContactLog.findByIdAndUpdate(
        id,
        { status: targetStatus },
        { returnDocument: "after" } 
      );
    }

    return NextResponse.json({ success: true, updatedStatus: targetStatus }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Internal Status Mutation Exception" }, { status: 500 });
  }
}