"use client";
import React, { useState, useEffect } from "react";
import { authAPI, Subscription } from "@/lib/api";
import { Loader2, X } from "lucide-react";
import { FiSearch } from "react-icons/fi";
import Image from "next/image";

type SubscriptionStatus = "Active" | "Inactive" | "Expired";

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
const getSubscriptionStatus = (
  subscription: Subscription
): SubscriptionStatus => {
  if (!subscription.is_active) return "Inactive";

  const expireDate = new Date(subscription.expire_date);
  const today = new Date();

  if (expireDate < today) return "Expired";
  return "Active";
};

export default function SubscriptionsTable() {
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSubscription, setSelectedSubscription] =
    useState<Subscription | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const itemsPerPage = 8;

  // Fetch subscriptions on component mount
  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await authAPI.getSubscriptions();
        setSubscriptions(response.subscription_list);
      } catch (err) {
        console.error("Failed to fetch subscriptions:", err);
        setError(
          err instanceof Error ? err.message : "Failed to fetch subscriptions"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchSubscriptions();
  }, []);

  // Transform API data to table format
  const transformedSubscriptions = subscriptions.map((sub) => ({
    orderId: sub.subscription_id?.toString() || "N/A",
    planName: sub.subscription_name,
    startDate: sub.start_date,
    endDate: sub.expire_date,
    totalPrice: sub.amount,
    status: getSubscriptionStatus(sub),
    originalData: sub,
  }));

  // Filter and sort subscriptions
  const filteredSubscriptions = transformedSubscriptions.filter(
    (sub) =>
      sub.orderId.includes(search) ||
      sub.planName.toLowerCase().includes(search.toLowerCase())
  );

  const sortedSubscriptions = [...filteredSubscriptions].sort((a, b) => {
    const dateA = new Date(a.startDate);
    const dateB = new Date(b.startDate);
    return sortOrder === "newest"
      ? dateB.getTime() - dateA.getTime()
      : dateA.getTime() - dateB.getTime();
  });

  // Pagination
  const totalItems = sortedSubscriptions.length;
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  const paginatedSubscriptions = sortedSubscriptions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSortChange = (order: "newest" | "oldest") => {
    setSortOrder(order);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const openModal = (subscription: Subscription) => {
    setSelectedSubscription(subscription);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSubscription(null);
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-600" />
            <p className="text-gray-600">Loading subscriptions...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
        <div className="text-center py-12">
          <p className="text-red-600 mb-4">Error loading subscriptions</p>
          <p className="text-gray-600 text-sm mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-gradient-to-br from-[#a084fa] to-[#7c47ff] hover:from-[#7c47ff] hover:to-[#a084fa] text-white px-6 py-2 rounded-xl text-base font-bold shadow-sm transition-all duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-3xl shadow-sm border border-gray-100 p-6 ${
        isModalOpen ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Subscriptions
          </h2>
          <a
            href="#"
            className="text-[#1cc8ee] text-sm font-semibold hover:underline"
          >
            Subscription History
          </a>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative w-full max-w-xs">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <FiSearch className="w-5 h-5" />
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#7c47ff] text-sm w-full"
            />
          </div>
          {/* Sort Dropdown */}
          <div>
            <select
              value={sortOrder}
              onChange={(e) =>
                handleSortChange(e.target.value as "newest" | "oldest")
              }
              className="ml-2 border border-gray-200 rounded-xl px-4 py-2 text-sm font-semibold text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#7c47ff] bg-white"
            >
              <option value="newest">Sort by : Newest</option>
              <option value="oldest">Sort by : Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table with watermark */}
      <div className="relative overflow-x-auto mt-2 rounded-2xl min-h-[400px]">
        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <Image
            src="/logo.svg"
            alt="Watermark"
            width={400}
            height={400}
            className="w-2/3 max-w-lg"
          />
        </div>
        <table className="w-full relative z-10">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Plan Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Start Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                End Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Total Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedSubscriptions.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-24 text-center text-gray-500"
                >
                  No subscriptions found
                </td>
              </tr>
            ) : (
              paginatedSubscriptions.map((sub, idx) => (
                <tr key={idx} className="hover:bg-[#f7f5fd] transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    {sub.orderId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base text-gray-700">
                    {sub.planName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base text-gray-500">
                    {formatDate(sub.startDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base text-gray-500">
                    {formatDate(sub.endDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    $ {sub.totalPrice}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base">
                    {sub.status === "Active" ? (
                      <button className="bg-green-500 text-white px-3 py-1 rounded text-sm font-semibold">
                        Active
                      </button>
                    ) : sub.status === "Inactive" ? (
                      <button className="bg-gray-500 text-white px-3 py-1 rounded text-sm font-semibold">
                        Inactive
                      </button>
                    ) : (
                      <button className="bg-red-500 text-white px-3 py-1 rounded text-sm font-semibold">
                        Expired
                      </button>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base">
                    <div className="flex gap-2">
                      {sub.status === "Active" && (
                        <button className="bg-gradient-to-br from-[#a084fa] to-[#7c47ff] hover:from-[#7c47ff] hover:to-[#a084fa] text-white px-3 py-1 rounded text-sm font-semibold shadow-sm transition-all duration-200">
                          Upgrade
                        </button>
                      )}
                      <button
                        onClick={() => openModal(sub.originalData)}
                        className="border border-[#7c47ff] text-[#7c47ff] bg-white px-3 py-1 rounded text-sm font-semibold hover:bg-[#f7f5fd] transition-all duration-200"
                      >
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col md:flex-row items-center justify-between px-2 py-4 mt-2">
        <div className="text-sm text-gray-400 mb-2 md:mb-0">
          Showing data {startItem} to {endItem} of {totalItems.toLocaleString()}{" "}
          entries
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 text-base rounded-xl border border-gray-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#f7f5fd]"
          >
            &lt;
          </button>
          {/* Page numbers */}
          {Array.from(
            { length: Math.min(4, Math.ceil(totalItems / itemsPerPage)) },
            (_, i) => i + 1
          ).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-3 py-2 text-base rounded-xl border border-gray-200 bg-white font-bold transition-all duration-200 ${
                currentPage === page
                  ? "bg-gradient-to-br from-[#a084fa] to-[#7c47ff] text-white border-none"
                  : "hover:bg-[#f7f5fd] text-gray-700"
              }`}
            >
              {page}
            </button>
          ))}
          {Math.ceil(totalItems / itemsPerPage) > 4 && (
            <>
              <span className="px-2 text-gray-400">...</span>
              <button
                onClick={() =>
                  handlePageChange(Math.ceil(totalItems / itemsPerPage))
                }
                className="px-3 py-2 text-base rounded-xl border border-gray-200 bg-white hover:bg-[#f7f5fd] text-gray-700"
              >
                {Math.ceil(totalItems / itemsPerPage)}
              </button>
            </>
          )}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= Math.ceil(totalItems / itemsPerPage)}
            className="px-3 py-2 text-base rounded-xl border border-gray-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#f7f5fd]"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Subscription Details Modal */}
      {isModalOpen && selectedSubscription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h3 className="text-xl font-bold text-gray-900">
                Subscription Details
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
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

                {/* Storage & Balance */}
                <div className="space-y-4 md:col-span-2">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    Storage & Balance
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Allocated Space
                        </label>
                        <p className="text-base text-gray-900">
                          {selectedSubscription.allocated_space} MB
                        </p>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Consumed Space
                        </label>
                        <p className="text-base text-gray-900">
                          {selectedSubscription.consumed_space} MB
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Allocated Balance
                        </label>
                        <p className="text-base text-gray-900">
                          $ {selectedSubscription.allocated_balance}
                        </p>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Consumed Balance
                        </label>
                        <p className="text-base text-gray-900">
                          $ {selectedSubscription.consumed_balance}
                        </p>
                      </div>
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
