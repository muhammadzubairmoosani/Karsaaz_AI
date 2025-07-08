"use client";
import React, { useState } from "react";

const mockOrders = [
  { id: "1234", date: "12/2/2025", plan: "Pro Plan", price: 200 },
  { id: "1235", date: "12/3/2025", plan: "Basic Plan", price: 100 },
  { id: "1236", date: "12/4/2025", plan: "Premium Plan", price: 300 },
  { id: "1237", date: "12/5/2025", plan: "Enterprise Plan", price: 500 },
  { id: "1238", date: "12/6/2025", plan: "Starter Plan", price: 50 },
  { id: "1239", date: "12/7/2025", plan: "Business Plan", price: 250 },
  { id: "1240", date: "12/8/2025", plan: "Advanced Plan", price: 400 },
  { id: "1241", date: "12/9/2025", plan: "Professional Plan", price: 350 },
  { id: "1242", date: "12/10/2025", plan: "Standard Plan", price: 150 },
  { id: "1243", date: "12/11/2025", plan: "Deluxe Plan", price: 450 },
  { id: "1244", date: "12/12/2025", plan: "Ultimate Plan", price: 600 },
  { id: "1245", date: "12/13/2025", plan: "Essential Plan", price: 75 },
  { id: "1246", date: "12/14/2025", plan: "Growth Plan", price: 180 },
  { id: "1247", date: "12/15/2025", plan: "Scale Plan", price: 320 },
  { id: "1248", date: "12/16/2025", plan: "Master Plan", price: 550 },
  { id: "1249", date: "12/17/2025", plan: "Elite Plan", price: 700 },
  { id: "1250", date: "12/18/2025", plan: "Foundation Plan", price: 90 },
  { id: "1251", date: "12/19/2025", plan: "Innovation Plan", price: 280 },
  { id: "1252", date: "12/20/2025", plan: "Vision Plan", price: 380 },
  { id: "1253", date: "12/21/2025", plan: "Success Plan", price: 420 },
];
const pageSizes = [8, 16, 32];

export default function OrdersTable() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const total = mockOrders.length;
  const totalPages = Math.ceil(total / pageSize);
  const paginated = mockOrders.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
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
