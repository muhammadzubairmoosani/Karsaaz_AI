"use client";
import React, { useState, useEffect } from "react";
import { authAPI } from "@/lib/api";
import { Loader2, Download, Printer } from "lucide-react";
import { FiSearch } from "react-icons/fi";
import Image from "next/image";

// Invoice interface based on API response
interface Invoice {
  id: string;
  number: string;
  created: number;
  status: string;
  total: number;
  currency: string;
  hosted_invoice_url: string;
  invoice_pdf: string;
  lines: {
    data: Array<{
      description: string;
      amount: number;
      currency: string;
    }>;
  };
}

// Helper function to format date
const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
};

// Helper function to format currency
const formatCurrency = (amount: number, currency: string): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount / 100); // Stripe amounts are in cents
};

// Helper function to get plan name from description
const getPlanName = (description: string): string => {
  // Extract plan name from description like "1 × Primary Plan (at $30.00 / month)"
  const match = description.match(/×\s*([^(]+)/);
  return match ? match[1].trim() : description;
};

// Helper function to get status badge
const getStatusBadge = (status: string) => {
  const statusConfig = {
    paid: { bg: "bg-green-100", text: "text-green-800", label: "Paid" },
    open: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Open" },
    draft: { bg: "bg-gray-100", text: "text-gray-800", label: "Draft" },
    void: { bg: "bg-red-100", text: "text-red-800", label: "Void" },
    uncollectible: {
      bg: "bg-red-100",
      text: "text-red-800",
      label: "Uncollectible",
    },
  };

  const config =
    statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  );
};

export default function BillingInvoicesTable() {
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const itemsPerPage = 10;

  // Fetch invoices on component mount and when page changes
  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await authAPI.getCustomerInvoices(
          currentPage,
          itemsPerPage
        );
        setInvoices(response.invoices);
        setTotalPages(response.total_pages);
        setTotalCount(response.total_invoice_count);
      } catch (err) {
        console.error("Failed to fetch invoices:", err);
        setError(
          err instanceof Error ? err.message : "Failed to fetch invoices"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchInvoices();
  }, [currentPage]);

  // Reset to first page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // Transform API data to table format
  const transformedInvoices = invoices.map((invoice) => ({
    invoiceNumber: invoice.number,
    date: formatDate(invoice.created),
    planName:
      invoice.lines.data.length > 0
        ? getPlanName(invoice.lines.data[0].description)
        : "N/A",
    due: "Lorem Ipsum", // Placeholder as per the image
    amount: formatCurrency(invoice.total, invoice.currency),
    status: invoice.status,
    originalData: invoice,
  }));

  // Filter invoices
  const filteredInvoices = transformedInvoices.filter(
    (invoice) =>
      invoice.invoiceNumber.includes(search) ||
      invoice.planName.toLowerCase().includes(search.toLowerCase())
  );

  // Sort invoices
  const sortedInvoices = [...filteredInvoices].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return sortOrder === "newest"
      ? dateB.getTime() - dateA.getTime()
      : dateA.getTime() - dateB.getTime();
  });

  const handleSortChange = (order: "newest" | "oldest") => {
    setSortOrder(order);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleDownload = (invoice: Invoice) => {
    window.open(invoice.invoice_pdf, "_blank");
  };

  const handlePrint = (invoice: Invoice) => {
    window.open(invoice.hosted_invoice_url, "_blank");
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-600" />
            <p className="text-gray-600">Loading invoices...</p>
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
          <p className="text-red-600 mb-4">Error loading invoices</p>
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
            Billing and Invoices
          </h2>
          <p className="text-gray-600 text-sm">Total {totalCount} invoices</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative flex-1 md:flex-initial">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search invoices..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortOrder}
            onChange={(e) =>
              handleSortChange(e.target.value as "newest" | "oldest")
            }
            className="px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Table */}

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
            <tr className="border-b border-gray-100">
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Invoice #
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Plan Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Due
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedInvoices.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-24 text-center text-gray-500"
                >
                  No subscriptions found
                </td>
              </tr>
            ) : (
              sortedInvoices.map((invoice, index) => (
                <tr
                  key={index}
                  className="hover:bg-[#f7f5fd] transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    {invoice.invoiceNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    {invoice.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    {invoice.planName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    {invoice.due}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    {invoice.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    {getStatusBadge(invoice.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDownload(invoice.originalData)}
                        className="p-1 text-gray-600 hover:text-purple-600 transition-colors"
                        title="Download Invoice"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handlePrint(invoice.originalData)}
                        className="p-1 text-gray-600 hover:text-purple-600 transition-colors"
                        title="Print Invoice"
                      >
                        <Printer className="w-4 h-4" />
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
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
          <div className="text-sm text-gray-600">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount}{" "}
            invoices
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      currentPage === pageNum
                        ? "bg-purple-100 text-purple-600 font-medium"
                        : "border border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Show ellipsis if there are more pages */}
              {totalPages > 5 && currentPage < totalPages - 2 && (
                <span className="px-2 text-gray-400">...</span>
              )}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
