"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const executeSecurityHandshake = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (result.success) {
        // Redirect and trigger layout refresh to force middleware token re-evaluation
        router.push("/admin");
        router.refresh();
      } else {
        setError(result.error || "Clearance matrix verification rejected.");
      }
    } catch (err) {
      setError("Subsystem connectivity failure. Check local terminal execution loops.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white border border-slate-300 rounded-md shadow-sm p-6 sm:p-8">
        
        {/* Module Guard Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-slate-100 text-blue-600 mb-3 border border-slate-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Security Gateway Terminal</h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">Clearance verification required for YBR institutional records.</p>
        </div>

        {/* Action Form Matrix */}
        <form onSubmit={executeSecurityHandshake} className="space-y-4 text-xs">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 font-bold p-3 rounded-md flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Administrative User ID</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. satish_shirode"
              className="w-full text-sm border border-slate-300 rounded-md p-3 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-900 shadow-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Cryptographic Key / Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full text-sm border border-slate-300 rounded-md p-3 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-900 shadow-sm"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full text-center bg-slate-900 text-white text-sm font-semibold uppercase tracking-wider py-3.5 rounded-md hover:bg-blue-600 transition-colors shadow-sm block disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Decrypting Matrix Keys..." : "Verify Clearance Signature"}
            </button>
          </div>
        </form>

      </div>
    </main>
  );
}