"use client";
import React, { useState } from "react";

type SubscriptionStatus = "Active" | "Upgraded";

const statusOrder: Record<SubscriptionStatus, number> = {
  Active: 1,
  Upgraded: 2,
};

const mockSubscriptions = [
  {
    plan: "Pro Plan",
    start: "12/5/2025",
    end: "12/3/2025",
    renewal: "Auto",
    price: 50,
    status: "Active" as SubscriptionStatus,
  },
  {
    plan: "Primary Plan",
    start: "12/2/2025",
    end: "12/5/2025",
    renewal: "Stopped",
    price: 200,
    status: "Upgraded" as SubscriptionStatus,
  },
  {
    plan: "Premium Plan",
    start: "12/6/2025",
    end: "12/8/2025",
    renewal: "Auto",
    price: 120,
    status: "Active" as SubscriptionStatus,
  },
  {
    plan: "Business Plan",
    start: "12/9/2025",
    end: "12/12/2025",
    renewal: "Stopped",
    price: 300,
    status: "Upgraded" as SubscriptionStatus,
  },
  {
    plan: "Starter Plan",
    start: "12/13/2025",
    end: "12/15/2025",
    renewal: "Auto",
    price: 80,
    status: "Active" as SubscriptionStatus,
  },
  {
    plan: "Growth Plan",
    start: "12/16/2025",
    end: "12/18/2025",
    renewal: "Stopped",
    price: 180,
    status: "Upgraded" as SubscriptionStatus,
  },
  {
    plan: "Scale Plan",
    start: "12/19/2025",
    end: "12/21/2025",
    renewal: "Auto",
    price: 220,
    status: "Active" as SubscriptionStatus,
  },
  {
    plan: "Ultimate Plan",
    start: "12/22/2025",
    end: "12/24/2025",
    renewal: "Stopped",
    price: 400,
    status: "Upgraded" as SubscriptionStatus,
  },
  {
    plan: "Essential Plan",
    start: "12/25/2025",
    end: "12/27/2025",
    renewal: "Auto",
    price: 60,
    status: "Active" as SubscriptionStatus,
  },
  {
    plan: "Professional Plan",
    start: "12/28/2025",
    end: "12/30/2025",
    renewal: "Stopped",
    price: 250,
    status: "Upgraded" as SubscriptionStatus,
  },
  {
    plan: "Innovation Plan",
    start: "1/1/2026",
    end: "1/3/2026",
    renewal: "Auto",
    price: 140,
    status: "Active" as SubscriptionStatus,
  },
  {
    plan: "Vision Plan",
    start: "1/4/2026",
    end: "1/6/2026",
    renewal: "Stopped",
    price: 210,
    status: "Upgraded" as SubscriptionStatus,
  },
  {
    plan: "Success Plan",
    start: "1/7/2026",
    end: "1/9/2026",
    renewal: "Auto",
    price: 170,
    status: "Active" as SubscriptionStatus,
  },
  {
    plan: "Deluxe Plan",
    start: "1/10/2026",
    end: "1/12/2026",
    renewal: "Stopped",
    price: 320,
    status: "Upgraded" as SubscriptionStatus,
  },
  {
    plan: "Foundation Plan",
    start: "1/13/2026",
    end: "1/15/2026",
    renewal: "Auto",
    price: 90,
    status: "Active" as SubscriptionStatus,
  },
  {
    plan: "Elite Plan",
    start: "1/16/2026",
    end: "1/18/2026",
    renewal: "Stopped",
    price: 350,
    status: "Upgraded" as SubscriptionStatus,
  },
  {
    plan: "Master Plan",
    start: "1/19/2026",
    end: "1/21/2026",
    renewal: "Auto",
    price: 200,
    status: "Active" as SubscriptionStatus,
  },
];

const pageSizes = [8, 16, 32];

export default function SubscriptionsTable() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [sortAsc, setSortAsc] = useState(true);

  // Sorting logic
  const sorted = [...mockSubscriptions].sort((a, b) => {
    if (sortAsc) return statusOrder[a.status] - statusOrder[b.status];
    return statusOrder[b.status] - statusOrder[a.status];
  });

  const total = sorted.length;
  const totalPages = Math.ceil(total / pageSize);
  const paginated = sorted.slice((page - 1) * pageSize, page * pageSize);

  // Responsive card for mobile
  return (
    <div className="w-full max-w-5xl mx-auto font-inter">
      {/* Desktop/tablet table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl shadow bg-white">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-[#F9F8FF] text-[#333] border-b border-[#E3E3E3]">
              <th className="text-left px-6 py-4 font-medium text-[16px]">
                Plan Name
              </th>
              <th className="text-center px-6 py-4 font-medium text-[16px]">
                Start Date
              </th>
              <th className="text-center px-6 py-4 font-medium text-[16px]">
                End date
              </th>
              <th className="text-center px-6 py-4 font-medium text-[16px]">
                Renewal
              </th>
              <th className="text-right px-6 py-4 font-medium text-[16px]">
                Total Price
              </th>
              <th
                className="text-center px-6 py-4 font-medium text-[16px] cursor-pointer select-none"
                onClick={() => setSortAsc((v) => !v)}
              >
                <span className="inline-flex items-center gap-1">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="#6C47FF"
                      strokeWidth="2"
                    />
                    <path
                      d="M12 8v4"
                      stroke="#6C47FF"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M12 16h.01"
                      stroke="#6C47FF"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  Status
                  <span className="ml-1 text-xs">{sortAsc ? "↑" : "↓"}</span>
                </span>
              </th>
              <th className="text-right px-6 py-4 font-medium text-[16px]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((sub, idx) => (
              <tr
                key={idx}
                className="transition-colors duration-150 hover:bg-[#F9F8FF] border-b border-[#E3E3E3]"
              >
                <td className="px-6 py-4 text-left text-[14px] font-semibold">
                  {sub.plan}
                </td>
                <td className="px-6 py-4 text-center text-[14px]">
                  {sub.start}
                </td>
                <td className="px-6 py-4 text-center text-[14px]">{sub.end}</td>
                <td className="px-6 py-4 text-center text-[14px]">
                  {sub.renewal}
                </td>
                <td className="px-6 py-4 text-right text-[14px] font-medium">
                  $ {sub.price}
                </td>
                <td className="px-6 py-4 text-center">
                  {sub.status === "Active" ? (
                    <span
                      className="bg-green-500 text-white text-xs px-3 py-1 rounded"
                      style={{ borderRadius: 4 }}
                    >
                      Active
                    </span>
                  ) : (
                    <span
                      className="bg-yellow-600 text-white text-xs px-3 py-1 rounded lowercase"
                      style={{ borderRadius: 4 }}
                    >
                      upgraded
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right flex gap-2 justify-end">
                  {sub.status === "Active" && (
                    <button className="bg-[#6C47FF] text-white px-3 py-1.5 rounded-[6px] font-medium text-sm shadow-sm hover:shadow-md transition-all duration-150">
                      Upgrade
                    </button>
                  )}
                  <button className="border border-[#6C47FF] text-[#6C47FF] bg-white px-3 py-1.5 rounded-[6px] font-medium text-sm hover:shadow-md transition-all duration-150">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile card layout */}
      <div className="md:hidden space-y-4 mt-2">
        {paginated.map((sub, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow p-4 border border-[#E3E3E3] flex flex-col gap-2"
          >
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[14px]">
              <span className="font-medium text-[#333]">Plan Name</span>
              <span className="font-semibold">{sub.plan}</span>
              <span className="font-medium text-[#333]">Start Date</span>
              <span>{sub.start}</span>
              <span className="font-medium text-[#333]">End date</span>
              <span>{sub.end}</span>
              <span className="font-medium text-[#333]">Renewal</span>
              <span>{sub.renewal}</span>
              <span className="font-medium text-[#333]">Total Price</span>
              <span>${sub.price}</span>
              <span className="font-medium text-[#333]">Status</span>
              <span>
                {sub.status === "Active" ? (
                  <span
                    className="bg-green-500 text-white text-xs px-3 py-1 rounded"
                    style={{ borderRadius: 4 }}
                  >
                    Active
                  </span>
                ) : (
                  <span
                    className="bg-yellow-600 text-white text-xs px-3 py-1 rounded lowercase"
                    style={{ borderRadius: 4 }}
                  >
                    upgraded
                  </span>
                )}
              </span>
            </div>
            <div className="flex flex-col gap-2 mt-2">
              {sub.status === "Active" && (
                <button className="bg-[#6C47FF] text-white w-full px-3 py-2 rounded-[6px] font-medium text-sm shadow-sm hover:shadow-md transition-all duration-150">
                  Upgrade
                </button>
              )}
              <button className="border border-[#6C47FF] text-[#6C47FF] bg-white w-full px-3 py-2 rounded-[6px] font-medium text-sm hover:shadow-md transition-all duration-150">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Pagination Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-4 px-2">
        <div className="flex items-center gap-2">
          <span className="text-[#333] font-medium">Pages</span>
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
        <div className="flex items-center gap-2 text-[#333]">
          <span>
            {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, total)} of{" "}
            {total}
          </span>
          <button
            className="p-1 rounded disabled:opacity-40 hover:bg-[#F9F8FF]"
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
            className="p-1 rounded disabled:opacity-40 hover:bg-[#F9F8FF]"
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
