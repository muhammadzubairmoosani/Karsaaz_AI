"use client";

import React from "react";
import BillingInvoicesTable from "@/components/layout/BillingInvoicesTable";

export default function BillingPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Billing & Invoices
          </h1>
          <p className="text-gray-600 mt-2">
            View and manage your billing history and invoices
          </p>
        </div>

        <BillingInvoicesTable />
      </div>
    </div>
  );
}
