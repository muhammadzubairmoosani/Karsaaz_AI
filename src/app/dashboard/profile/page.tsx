"use client";

import React from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <div className="w-full max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Profile</h1>
          <p className="text-gray-600">
            This is a protected profile page. Only authenticated users can see
            this content.
          </p>
        </div>
      </div>
    </ProtectedRoute>
  );
}
