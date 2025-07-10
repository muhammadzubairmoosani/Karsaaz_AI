"use client";

import React, { useState } from "react";
import {
  FiCreditCard,
  FiRepeat,
  FiSettings,
  FiUser,
  FiFileText,
  FiLogOut,
  FiMenu,
} from "react-icons/fi";

const navItems = [
  { label: "Orders", icon: <FiCreditCard />, key: "orders" },
  { label: "Subscriptions", icon: <FiRepeat />, key: "subscriptions" },
  { label: "Payment Method", icon: <FiSettings />, key: "payment-method" },
];

const accountPages = [
  { label: "Account Details", icon: <FiUser />, key: "account-details" },
  {
    label: "Billing and invoices",
    icon: <FiFileText />,
    key: "billing-invoices",
  },
];

export default function Sidebar({
  activeKey = "orders",
  onNavigate,
}: {
  activeKey?: string;
  onNavigate?: (key: string) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      // className={`flex flex-col h-full transition-all duration-300 bg-gradient-to-br from-[#ede6fa] via-[#f3eaff] to-[#e3d6ff] shadow-xl ${
      className={`flex flex-col h-full transition-all duration-300 px-4 border-r border-[#919EFF33] ${
        collapsed ? "w-[60px]" : "w-[260px]"
      } min-h-[calc(100vh-32px)]`}
      style={{ fontFamily: "Inter, Roboto, sans-serif" }}
    >
      {/* Hamburger for mobile/collapse */}
      <div className="md:hidden flex items-center justify-between md:justify-center p-4">
        <button
          className=" text-purple-600 text-2xl focus:outline-none"
          onClick={() => setCollapsed((c) => !c)}
        >
          <FiMenu />
        </button>
      </div>
      <nav className="flex-1">
        <ul>
          {navItems.map((item) => (
            <li key={item.key} className="mb-1">
              <button
                className={`flex items-center w-full px-5 py-3 rounded-xl transition-all duration-200 gap-4 ${
                  activeKey === item.key
                    ? "bg-gradient-to-l from-[#a084fa] to-[#7c47ff] text-white shadow-md"
                    : "text-[#7c47ff] hover:bg-[#f3eaff] hover:text-[#7c47ff]"
                }`}
                onClick={() => onNavigate?.(item.key)}
              >
                <span
                  className={`text-2xl p-2 rounded-full flex items-center justify-center ${
                    activeKey === item.key
                      ? "bg-white/30 text-white"
                      : "bg-[#ede6fa] text-[#7c47ff]"
                  }`}
                >
                  {item.icon}
                </span>
                {!collapsed && (
                  <span className="text-base font-semibold font-['Poppins'] leading-tight">
                    {item.label}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-10 px-6 text-[11px] text-[#b3a6d6] tracking-widest font-bold uppercase">
          {!collapsed && "Account Pages"}
        </div>
        <ul className="mt-2">
          {accountPages.map((item) => (
            <li key={item.key} className="mb-1">
              <button
                className={`flex items-center w-full px-5 py-3 rounded-xl transition-all duration-200 gap-4 ${
                  activeKey === item.key
                    ? "bg-gradient-to-l from-[#a084fa] to-[#7c47ff] text-white shadow-md"
                    : "text-[#7c47ff] hover:bg-[#f3eaff] hover:text-[#7c47ff]"
                }`}
                onClick={() => onNavigate?.(item.key)}
              >
                <span
                  className={`text-2xl p-2 rounded-full flex items-center justify-center ${
                    activeKey === item.key
                      ? "bg-white/30 text-white"
                      : "bg-[#ede6fa] text-[#7c47ff]"
                  }`}
                >
                  {item.icon}
                </span>
                {!collapsed && (
                  <span className="text-base font-semibold font-['Poppins'] leading-tight">
                    {item.label}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto mb-8 px-6">
        <button className="flex items-center w-full px-5 py-3 rounded-xl transition-all duration-200 text-[#7c47ff] hover:bg-[#f3eaff] hover:text-[#7c47ff] gap-4 font-semibold">
          <span className="text-2xl">
            <FiLogOut />
          </span>
          {!collapsed && (
            <span className="text-base font-semibold font-['Poppins'] leading-tight">
              Logout
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
