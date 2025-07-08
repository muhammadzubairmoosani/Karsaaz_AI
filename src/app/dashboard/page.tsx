"use client";

import React, { useState } from "react";

const mockOrders = [
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
  { id: "1234", date: "12/2/2025", plan: "Lorem ipsum", price: 200 },
];

const pageSizes = [8, 16, 32];

export default function OrdersTable() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const total = mockOrders.length;
  const totalPages = Math.ceil(total / pageSize);
  const paginated = mockOrders.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="overflow-x-auto rounded-2xl shadow bg-white">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-[#f7f3ff] text-gray-700">
              <th className="text-left px-6 py-4 font-semibold">Order ID</th>
              <th className="text-center px-6 py-4 font-semibold">Date</th>
              <th className="text-left px-6 py-4 font-semibold">Plan Name</th>
              <th className="text-right px-6 py-4 font-semibold">
                Total Price
              </th>
              <th className="text-center px-6 py-4 font-semibold">
                <span className="inline-flex items-center gap-1">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                    <path
                      d="M12 17v.01M12 7v6"
                      stroke="#6C47FF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="#6C47FF"
                      strokeWidth="2"
                    />
                  </svg>
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((order, idx) => (
              <tr
                key={idx}
                className="transition-colors duration-150 hover:bg-[#f2e6ff] border-b last:border-b-0"
              >
                <td className="px-6 py-4 text-left">{order.id}</td>
                <td className="px-6 py-4 text-center">{order.date}</td>
                <td className="px-6 py-4 text-left font-semibold">
                  {order.plan}
                </td>
                <td className="px-6 py-4 text-right font-medium">
                  $ {order.price}
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="bg-[#6C47FF] text-white px-5 py-2 rounded-lg font-medium shadow-sm hover:shadow-lg hover:bg-[#7d5fff] transition-all duration-150">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-4 px-2">
        <div className="flex items-center gap-2">
          <span className="text-gray-600">Pages</span>
          <select
            className="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#6C47FF]"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
          >
            {pageSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <span>
            {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, total)} of{" "}
            {total}
          </span>
          <button
            className="p-1 rounded disabled:opacity-40 hover:bg-[#f2e6ff]"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            aria-label="Previous page"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path
                d="M15 19l-7-7 7-7"
                stroke="#6C47FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className="p-1 rounded disabled:opacity-40 hover:bg-[#f2e6ff]"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            aria-label="Next page"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path
                d="M9 5l7 7-7 7"
                stroke="#6C47FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
