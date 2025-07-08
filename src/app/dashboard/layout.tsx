"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import DashboardPage from "./page";

export default function DashboardLayout() {
  const [activeTab, setActiveTab] = useState("orders");

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f2e6ff] to-white">
      <Sidebar activeKey={activeTab} onNavigate={setActiveTab} />
      <main className="flex-1 p-8 overflow-auto">
        <DashboardPage activeTab={activeTab} />
      </main>
    </div>
  );
}
