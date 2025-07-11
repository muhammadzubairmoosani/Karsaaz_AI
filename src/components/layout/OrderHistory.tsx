"use client";

import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import Image from "next/image";

// Mock data for orders
const mockOrders = [
  {
    id: "1234098765",
    date: "2025-12-02",
    planName: "Lorem Ipsum",
    totalPrice: "$1200",
  },
  // ...repeat for 8 rows
  {
    id: "1234098765",
    date: "2025-12-02",
    planName: "Lorem Ipsum",
    totalPrice: "$1200",
  },
  {
    id: "1234098765",
    date: "2025-12-02",
    planName: "Lorem Ipsum",
    totalPrice: "$1200",
  },
  {
    id: "1234098765",
    date: "2025-12-02",
    planName: "Lorem Ipsum",
    totalPrice: "$1200",
  },
  {
    id: "1234098765",
    date: "2025-12-02",
    planName: "Lorem Ipsum",
    totalPrice: "$1200",
  },
  {
    id: "1234098765",
    date: "2025-12-02",
    planName: "Lorem Ipsum",
    totalPrice: "$1200",
  },
  {
    id: "1234098765",
    date: "2025-12-02",
    planName: "Lorem Ipsum",
    totalPrice: "$1200",
  },
  {
    id: "1234098765",
    date: "2025-12-02",
    planName: "Lorem Ipsum",
    totalPrice: "$1200",
  },
];

export default function OrderHistory() {
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const itemsPerPage = 8;
  const totalItems = 256000; // Mock total

  // Filter and sort orders
  const filteredOrders = mockOrders.filter(
    (order) =>
      order.id.includes(search) ||
      order.planName.toLowerCase().includes(search.toLowerCase())
  );
  const sortedOrders = [...filteredOrders].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return sortOrder === "newest"
      ? dateB.getTime() - dateA.getTime()
      : dateA.getTime() - dateB.getTime();
  });

  // Pagination
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const handleSortChange = (order: "newest" | "oldest") => {
    setSortOrder(order);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Orders</h2>
          <a
            href="#"
            className="text-[#1cc8ee] text-sm font-semibold hover:underline"
          >
            Order History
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
      <div className="relative overflow-x-auto mt-2 rounded-2xl">
        {/* Watermark */}
        {/* <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 select-none z-0"> */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none  select-none z-0">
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
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Plan Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Total Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          {/* <tbody className="bg-white divide-y divide-gray-100"> */}
          <tbody className=" divide-y divide-gray-100">
            {sortedOrders.map((order, idx) => (
              <tr key={idx} className="hover:bg-[#f7f5fd] transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                  {order.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-base text-gray-500">
                  {new Date(order.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-base text-gray-700">
                  {order.planName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-base font-semibold text-gray-700">
                  {order.totalPrice}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-base">
                  <button className="bg-gradient-to-br from-[#a084fa] to-[#7c47ff] hover:from-[#7c47ff] hover:to-[#a084fa] text-white px-6 py-2 rounded-xl text-base font-bold shadow-sm transition-all duration-200">
                    View
                  </button>
                </td>
              </tr>
            ))}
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
          {[1, 2, 3, 4].map((page) => (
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
          <span className="px-2 text-gray-400">...</span>
          <button
            onClick={() => handlePageChange(40)}
            className="px-3 py-2 text-base rounded-xl border border-gray-200 bg-white hover:bg-[#f7f5fd] text-gray-700"
          >
            40
          </button>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === 40}
            className="px-3 py-2 text-base rounded-xl border border-gray-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#f7f5fd]"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
