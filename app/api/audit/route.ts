import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import AuditLog from "@/models/AuditLog";

export async function POST(request: Request) {
  try {
    // 1. Establish database connection link
    await connectDB();

    // 2. Parse incoming JSON payload from the user's browser
    const body = await request.json();

    // 3. Compile and save the structured log to MongoDB Atlas
    const newLead = new AuditLog(body);
    await newLead.save();

    // 4. Dispatch absolute success status back to the client UI framework
    return NextResponse.json(
      { success: true, message: "Lead database registration successful.", leadId: newLead._id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("🔴 DATABASE INJECTION EXCEPTION FAILURE:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Infrastructure Error" },
      { status: 500 }
    );
  }
}