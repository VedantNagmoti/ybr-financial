import { NextResponse } from "next/server";
import mongoose from "mongoose";
import ContactLog from "@/models/ContactLog";

const MONGODB_URI = process.env.MONGODB_URI || "";

async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("🟢 SYSTEM LOG: Contact Database Tunnel Secure.");
  } catch (err) {
    console.error("🔴 DATABASE INJECTION EXCEPTION FAILURE:", err);
    throw new Error("Database connection failed");
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const payload = await request.json();
    
    const { clientName, contactNumber, preferredTime, portfolioContext } = payload;
    
    if (!clientName || !contactNumber) {
      return NextResponse.json({ error: "Missing required validation parameters." }, { status: 400 });
    }

    const newContactLead = await ContactLog.create({
      clientName,
      contactNumber,
      preferredTime,
      portfolioContext
    });

    return NextResponse.json({ 
      success: true, 
      leadId: newContactLead._id,
      message: "Callback telemetry successfully committed to cluster." 
    }, { status: 201 });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Internal Engine Error" }, { status: 500 });
  }
}