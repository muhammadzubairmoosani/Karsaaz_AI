"use client";
import React, { useState, useEffect } from "react";
import { Loader2, Edit } from "lucide-react";
import { FiSearch } from "react-icons/fi";
import Image from "next/image";
import { authAPI, PaymentMethodAPIResponse } from "@/lib/api";

// Remove interface PaymentMethod and type PaymentMethodStatus

export default function PaymentMethodTable() {
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [paymentMethods, setPaymentMethods] = useState<
    PaymentMethodAPIResponse["payment_methods"]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const itemsPerPage = 8;

  // Fetch payment methods from API
  useEffect(() => {
    const fetchPaymentMethods = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await authAPI.getPaymentMethods();
        setPaymentMethods(response.payment_methods);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch payment methods"
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchPaymentMethods();
  }, []);

  // Transform API data to table format
  const transformedPaymentMethods = paymentMethods.map((pm) => ({
    id: pm.id,
    cardNumber: `********${pm.card.last4}`,
    channel: pm.card.brand.toUpperCase(),
    expires: `${pm.card.exp_month
      .toString()
      .padStart(2, "0")}/${pm.card.exp_year.toString().slice(-2)}`,
    status: "Active", // You can add logic for expired if needed
    originalData: pm,
  }));

  // Filter and sort payment methods
  const filteredPaymentMethods = transformedPaymentMethods.filter(
    (pm) =>
      pm.cardNumber.toLowerCase().includes(search.toLowerCase()) ||
      pm.channel.toLowerCase().includes(search.toLowerCase()) ||
      pm.id.includes(search)
  );

  const sortedPaymentMethods = [...filteredPaymentMethods].sort((a, b) => {
    const dateA = new Date(a.originalData.created * 1000);
    const dateB = new Date(b.originalData.created * 1000);
    return sortOrder === "newest"
      ? dateB.getTime() - dateA.getTime()
      : dateA.getTime() - dateB.getTime();
  });

  // Pagination
  const totalItems = sortedPaymentMethods.length;
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  const paginatedPaymentMethods = sortedPaymentMethods.slice(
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

  // Show loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-600" />
            <p className="text-gray-600">Loading payment methods...</p>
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
          <p className="text-red-600 mb-4">Error loading payment methods</p>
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
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Payment Methods
          </h2>
          <p className="text-gray-600 text-sm">Manage your payment methods</p>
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
              placeholder="Search payment methods..."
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
                Card Number
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Channel
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Expires
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Edit
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {paginatedPaymentMethods.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-24 text-center text-gray-500"
                >
                  No payment methods found
                </td>
              </tr>
            ) : (
              paginatedPaymentMethods.map((pm, idx) => (
                <tr key={idx} className="hover:bg-[#f7f5fd] transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    {pm.cardNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base text-gray-700">
                    <span className="font-semibold text-blue-800">
                      {pm.channel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base text-gray-500">
                    {pm.expires}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base">
                    {pm.status === "Default" ? (
                      <button className="bg-purple-500 text-white px-3 py-1 rounded text-sm font-semibold">
                        Default
                      </button>
                    ) : pm.status === "Active" ? (
                      <button className="bg-green-500 text-white px-3 py-1 rounded text-sm font-semibold">
                        Active
                      </button>
                    ) : (
                      <button className="bg-red-500 text-white px-3 py-1 rounded text-sm font-semibold">
                        Expired
                      </button>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base">
                    <button className="border border-[#7c47ff] text-[#7c47ff] bg-white p-2 rounded hover:bg-[#f7f5fd] transition-all duration-200">
                      <Edit className="w-4 h-4" />
                    </button>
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
    </div>
  );
}
