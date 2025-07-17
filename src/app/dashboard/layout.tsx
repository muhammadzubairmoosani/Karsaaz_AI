"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/authStore";
import Sidebar from "@/components/layout/Sidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import DashboardStats from "@/components/layout/DashboardStats";
import OrderHistory from "@/components/layout/OrderHistory";

export default function DashboardLayout() {
  const [activeTab, setActiveTab] = useState("orders");
  const { isAuthenticated, isLoading, initializeAuth } = useAuth();
  const router = useRouter();

  // Initialize auth and check authentication
  useEffect(() => {
    const checkAuth = async () => {
      await initializeAuth();
    };
    checkAuth();
  }, [initializeAuth]);

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      console.log("🔒 Dashboard: User not authenticated, redirecting to home");
      router.push("/");
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Don't render dashboard if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "orders":
        return <OrderHistory />;
      case "subscriptions":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Subscriptions
            </h2>
            <p className="text-gray-600">
              Subscription management coming soon...
            </p>
          </div>
        );
      case "payment-method":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Payment Method
            </h2>
            <p className="text-gray-600">
              Payment method management coming soon...
            </p>
          </div>
        );
      case "account-details":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Account Details
            </h2>
            <p className="text-gray-600">
              Account details management coming soon...
            </p>
          </div>
        );
      case "billing-invoices":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Billing and Invoices
            </h2>
            <p className="text-gray-600">
              Billing and invoices management coming soon...
            </p>
          </div>
        );
      default:
        return <OrderHistory />;
    }
  };

  return (
    <div className="p-2 lg:p-8 flex flex-col gap-4 min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      {/* Header */}
      <DashboardHeader />

      <div className="flex gap-2 lg:gap-4">
        {/* Sidebar */}
        <Sidebar activeKey={activeTab} onNavigate={setActiveTab} />

        {/* Main Content */}
        <main className="flex-1  overflow-auto">
          <div className="flex flex-col gap-4">
            {/* Stats Section - Only show for orders tab */}
            {activeTab === "orders" && <DashboardStats />}

            {/* Content Section */}
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
