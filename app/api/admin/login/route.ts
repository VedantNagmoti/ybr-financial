import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    const systemUsername = process.env.ADMIN_USERNAME;
    const systemPassword = process.env.ADMIN_PASSWORD;

    // Validate inputs against the isolated system environment variables
    if (username === systemUsername && password === systemPassword) {
      const response = NextResponse.json({ 
        success: true, 
        message: "Administrative authentication loop verified." 
      });
      
      // Inject an HTTP-Only session token strictly inaccessible to browser client scripts
      response.cookies.set("ybr_admin_session", "session_active_clearance_granted", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 12, // Automatic expiration window set to 12 hours
      });

      return response;
    }

    return NextResponse.json(
      { success: false, error: "Invalid administrative authentication signature." }, 
      { status: 401 }
    );
  } catch (error: any) {
    console.error("🔴 SECURITY SUBSYSTEM FAILURE:", error);
    return NextResponse.json(
      { success: false, error: "Internal security handshake fault." }, 
      { status: 500 }
    );
  }
}