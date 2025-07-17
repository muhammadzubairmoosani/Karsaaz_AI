"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/store/authStore";
import Sidebar from "@/components/layout/Sidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import DashboardStats from "@/components/layout/DashboardStats";
import OrderHistory from "@/components/layout/OrderHistory";
import SubscriptionsTable from "@/components/layout/SubscriptionsTable";
import { Subscription } from "@/lib/api";
import { X } from "lucide-react";

export default function DashboardLayout() {
  const [activeTab, setActiveTab] = useState("subscriptions");
  const [selectedSubscription, setSelectedSubscription] =
    useState<Subscription | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const openModal = (subscription: Subscription) => {
    console.log(
      "Opening modal for subscription:",
      subscription.subscription_id
    );
    setSelectedSubscription(subscription);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    console.log("Closing modal...");
    setIsModalOpen(false);
    setSelectedSubscription(null);
  };

  // Helper function to format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  // Helper function to get subscription status
  const getSubscriptionStatus = (subscription: Subscription): string => {
    if (!subscription.is_active) return "Inactive";

    const expireDate = new Date(subscription.expire_date);
    const today = new Date();

    if (expireDate < today) return "Expired";
    return "Active";
  };

  const renderContent = () => {
    switch (activeTab) {
      case "orders":
        return <OrderHistory />;
      case "subscriptions":
        return <SubscriptionsTable onOpenModal={openModal} />;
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
        return <SubscriptionsTable />;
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

      {/* Subscription Details Modal */}
      {isModalOpen && selectedSubscription && (
        <div
          key={`modal-${selectedSubscription.subscription_id}`}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99999] p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-3xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">
                Subscription Details
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                type="button"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    Basic Information
                  </h4>

                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Subscription ID
                      </label>
                      <p className="text-base text-gray-900 font-semibold">
                        {selectedSubscription.subscription_id}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Plan Name
                      </label>
                      <p className="text-base text-gray-900 font-semibold">
                        {selectedSubscription.subscription_name}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Description
                      </label>
                      <p className="text-base text-gray-900">
                        {selectedSubscription.subscription_description}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Amount
                      </label>
                      <p className="text-base text-gray-900 font-semibold">
                        $ {selectedSubscription.amount}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dates & Status */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    Dates & Status
                  </h4>

                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Start Date
                      </label>
                      <p className="text-base text-gray-900">
                        {formatDate(selectedSubscription.start_date)}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Expire Date
                      </label>
                      <p className="text-base text-gray-900">
                        {formatDate(selectedSubscription.expire_date)}
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Status
                      </label>
                      <div className="mt-1">
                        {getSubscriptionStatus(selectedSubscription) ===
                        "Active" ? (
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                            Active
                          </span>
                        ) : getSubscriptionStatus(selectedSubscription) ===
                          "Inactive" ? (
                          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                            Inactive
                          </span>
                        ) : (
                          <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                            Expired
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        Payment Accepted
                      </label>
                      <p className="text-base text-gray-900">
                        {selectedSubscription.payment_accepted ? (
                          <span className="text-green-600 font-semibold">
                            Yes
                          </span>
                        ) : (
                          <span className="text-red-600 font-semibold">No</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 p-6 border-t border-gray-100">
              <button
                onClick={closeModal}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                type="button"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
