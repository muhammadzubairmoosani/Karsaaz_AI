"use client";

import React from "react";

export default function DashboardPage() {
  return (
    <div className="w-full">
      {/* This page is now handled by the layout component */}
      <div className="text-center py-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome to your Karsaaz AI dashboard
        </p>
      </div>
    </div>
  );
}
