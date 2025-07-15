"use client";

import React from "react";
import Link from "next/link";
import { XCircle, ArrowLeft } from "lucide-react";

const PaymentCancel = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-lg text-center">
        {/* Icon */}
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-8 h-8 text-red-500" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Payment Cancelled
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6 leading-relaxed">
          Your payment was cancelled. No charges have been made to your account.
        </p>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
          <h3 className="text-sm font-semibold text-blue-800 mb-2">
            What happened?
          </h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Payment process was interrupted</li>
            <li>• No money was deducted from your account</li>
            <li>• You can try again anytime</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/"
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          {/* <Link
            href="/checkout"
            className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Link> */}
        </div>

        {/* Help Text */}
        <p className="text-xs text-gray-500 mt-6">
          Need help? Contact us at{" "}
          <a
            href="mailto:support@karsaaz.ai"
            className="text-blue-600 hover:underline"
          >
            support@karsaaz.ai
          </a>
        </p>
      </div>
    </div>
  );
};

export default PaymentCancel;
