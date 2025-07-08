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
import Image from "next/image";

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
      className={`flex flex-col h-full transition-all duration-300 bg-gradient-to-b from-[#6C47FF] to-[#f2e6ff] ${
        collapsed ? "w-[60px]" : "w-[250px]"
      } min-h-screen`}
      style={{ fontFamily: "Inter, Roboto, sans-serif" }}
    >
      {/* Hamburger for mobile/collapse */}
      <div className="flex items-center justify-between p-4">
        <button
          className="md:hidden text-white text-2xl focus:outline-none"
          onClick={() => setCollapsed((c) => !c)}
        >
          <FiMenu />
        </button>
        {!collapsed && (
          <Image
            src="/logo.png"
            alt="Karsaaz AI Logo"
            width={120}
            height={40}
            className="object-contain h-10 w-auto"
            priority
          />
        )}
      </div>
      <nav className="flex-1">
        <ul className="mt-4">
          {navItems.map((item) => (
            <li key={item.key}>
              <button
                className={`flex items-center w-full px-4 py-3 my-1 rounded-lg transition-all duration-200 ${
                  activeKey === item.key
                    ? "bg-white bg-opacity-30 text-[#6C47FF] font-bold shadow"
                    : "text-white hover:bg-white hover:bg-opacity-20 hover:text-[#6C47FF]"
                }`}
                onClick={() => onNavigate?.(item.key)}
              >
                <span className="text-xl mr-3">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-8 px-4 text-xs text-white/80 tracking-wide uppercase">
          {!collapsed && "Account Pages"}
        </div>
        <ul className="mt-2">
          {accountPages.map((item) => (
            <li key={item.key}>
              <button
                className={`flex items-center w-full px-4 py-3 my-1 rounded-lg transition-all duration-200 ${
                  activeKey === item.key
                    ? "bg-white bg-opacity-30 text-[#6C47FF] font-bold shadow"
                    : "text-white hover:bg-white hover:bg-opacity-20 hover:text-[#6C47FF]"
                }`}
                onClick={() => onNavigate?.(item.key)}
              >
                <span className="text-xl mr-3">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto mb-6 px-4">
        <button
          className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200 text-white hover:bg-white hover:bg-opacity-20 hover:text-[#6C47FF]`}
        >
          <span className="text-xl mr-3">
            <FiLogOut />
          </span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
