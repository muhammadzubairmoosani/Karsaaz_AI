import React from "react";
import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // You can add logic for activeKey and navigation here later
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#f2e6ff] to-white">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">{children}</main>
    </div>
  );
}
