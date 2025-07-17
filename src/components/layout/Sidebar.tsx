"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/store/authStore";
import {
  // FiCreditCard,
  FiRepeat,
  FiSettings,
  FiUser,
  FiFileText,
  FiLogOut,
  FiMenu,
} from "react-icons/fi";
import { useRouter } from "next/navigation";

const navItems = [
  // { label: "Orders", icon: <FiCreditCard />, key: "orders" },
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
  activeKey = "subscriptions",
  onNavigate,
}: {
  activeKey?: string;
  onNavigate?: (key: string) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Auto-collapse on small screens, expand on large screens
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 1024) {
        // Tailwind's 'lg' breakpoint
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    }
    handleResize(); // Set initial state
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <aside
      className={`flex flex-col transition-all duration-300 px-0 lg:px-4 border-r border-[#919EFF33] min-h-[calc(100vh-32px)] h-auto ${
        collapsed ? "w-[60px]" : "w-[280px]"
      }`}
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
                className={`flex items-center w-full p-2 rounded-xl transition-all duration-200 gap-4 ${
                  activeKey === item.key
                    ? "bg-gradient-to-r from-fuchsia-600 to-indigo-500 text-white shadow-md"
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
                className={`flex items-center w-full p-2 rounded-xl transition-all duration-200 gap-4 ${
                  activeKey === item.key
                    ? "bg-gradient-to-l from-[#DC0AAE] to-[#565BE8] text-white shadow-md"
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
      <div className="mb-8">
        <button
          className={`flex items-center w-full p-2 rounded-xl transition-all duration-200 gap-4 text-[#7c47ff] hover:bg-[#f3eaff] hover:text-[#7c47f`}
          onClick={handleLogout}
        >
          <span
            className={`text-2xl p-2 rounded-full flex items-center justify-center bg-[#ede6fa] text-[#7c47ff] `}
          >
            <FiLogOut style={{ transform: "scaleX(-1)" }} />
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
