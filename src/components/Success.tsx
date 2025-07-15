"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const Success = () => {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Get session ID from URL if needed for tracking
    const sessionId = searchParams.get("session_id");

    if (sessionId) {
      console.log("Checkout session ID:", sessionId);
      // You can send this to your backend for tracking if needed
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#667eea] to-[#764ba2] p-4">
      <div className="bg-white rounded-[20px] p-10 max-w-[600px] w-full shadow-2xl text-center">
        <div className="w-20 h-20 bg-[#10b981] rounded-full flex items-center justify-center mx-auto mb-8 text-4xl text-white">
          ✓
        </div>

        <h1 className="text-[#1f2937] mb-5 text-4xl font-bold">
          Welcome to KarsaazAI!
        </h1>
        <p className="text-[#6b7280] text-xl mb-8">
          Your 7-day free trial has started successfully
        </p>

        <div className="bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl p-6 mb-6 text-left">
          <h3 className="text-[#1f2937] mb-4 text-xl font-semibold">
            🎉 What Just Happened?
          </h3>
          <p className="text-[#4b5563] leading-relaxed mb-2">
            ✅ Your account has been created
          </p>
          <p className="text-[#4b5563] leading-relaxed mb-2">
            ✅ A $1 authorization hold has been placed on your card
          </p>
          <p className="text-[#4b5563] leading-relaxed mb-2">
            ✅ Your 7-day free trial is now active
          </p>
          <p className="text-[#4b5563] leading-relaxed mb-2">
            ✅ You have full access to all free tier features
          </p>
        </div>

        <div className="bg-[#fef3c7] border-l-4 border-[#f59e0b] p-4 mb-6 rounded-r-lg">
          <strong className="text-[#92400e]">Important:</strong> The $1 hold is
          NOT a charge - it&apos;s just a temporary authorization to verify your
          card. This hold will be automatically released after 7 days and you
          won&apos;t be charged anything.
        </div>

        <div className="flex justify-between mb-8 flex-wrap">
          <div className="flex-1 min-w-[150px] text-center p-5 m-2 bg-[#f9fafb] rounded-lg border-2 border-[#e5e7eb]">
            <div className="bg-[#3b82f6] text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
              1
            </div>
            <h4 className="text-[#1f2937] mb-2 font-semibold">Today</h4>
            <p className="text-[#6b7280] text-sm">
              $1 hold placed, trial starts
            </p>
          </div>
          <div className="flex-1 min-w-[150px] text-center p-5 m-2 bg-[#f9fafb] rounded-lg border-2 border-[#e5e7eb]">
            <div className="bg-[#3b82f6] text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
              2
            </div>
            <h4 className="text-[#1f2937] mb-2 font-semibold">7 Days</h4>
            <p className="text-[#6b7280] text-sm">Hold released, no charges</p>
          </div>
          <div className="flex-1 min-w-[150px] text-center p-5 m-2 bg-[#f9fafb] rounded-lg border-2 border-[#e5e7eb]">
            <div className="bg-[#3b82f6] text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
              3
            </div>
            <h4 className="text-[#1f2937] mb-2 font-semibold">After Trial</h4>
            <p className="text-[#6b7280] text-sm">Upgrade manually if needed</p>
          </div>
        </div>

        <div className="bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl p-6 mb-8 text-left">
          <h3 className="text-[#1f2937] mb-4 text-xl font-semibold">
            📧 What&apos;s Next?
          </h3>
          <p className="text-[#4b5563] leading-relaxed mb-2">
            • Check your email for login credentials
          </p>
          <p className="text-[#4b5563] leading-relaxed mb-2">
            • Explore the dashboard and features
          </p>
          <p className="text-[#4b5563] leading-relaxed mb-2">
            • The $1 hold will be released automatically in 7 days
          </p>
          <p className="text-[#4b5563] leading-relaxed mb-2">
            • No automatic billing after trial ends
          </p>
        </div>

        <div className="space-x-4">
          <Link
            href="/dashboard"
            className="bg-[#3b82f6] text-white px-8 py-4 rounded-lg text-lg font-semibold inline-block hover:bg-[#2563eb] hover:-translate-y-0.5 transition-all duration-300"
          >
            Go to Dashboard
          </Link>
          <Link
            href="/"
            className="bg-[#6b7280] text-white px-8 py-4 rounded-lg text-lg font-semibold inline-block hover:bg-[#4b5563] hover:-translate-y-0.5 transition-all duration-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
