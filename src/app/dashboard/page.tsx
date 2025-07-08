"use client";

import React from "react";
import SubscriptionsTable from "@/components/layout/SubscriptionsTable";
import OrdersTable from "@/components/layout/OrdersTable";

export default function DashboardPage({
  activeTab = "orders",
}: {
  activeTab?: string;
}) {
  return (
    <div className="w-full max-w-5xl mx-auto">
      {activeTab === "orders" ? <OrdersTable /> : <SubscriptionsTable />}
    </div>
  );
}
