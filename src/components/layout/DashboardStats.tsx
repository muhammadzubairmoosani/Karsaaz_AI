"use client";

import React from "react";
import {
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiShoppingCart,
} from "react-icons/fi";

const stats = [
  {
    title: "Total Orders",
    value: "08",
    icon: <FiShoppingCart className="w-8 h-8" />,
    iconBg: "bg-green-100 text-green-500",
    change: "+37.8% this month",
    changeType: "positive",
  },
  {
    title: "Upcoming Payment",
    value: "$300",
    icon: <FiDollarSign className="w-8 h-8" />,
    iconBg: "bg-green-100 text-green-500",
    change: "12/12/2025",
    changeType: "negative",
  },
  {
    title: "Total Paid",
    value: "$89k",
    icon: <FiDollarSign className="w-8 h-8" />,
    iconBg: "bg-pink-100 text-red-500",
    change: "+11% this week",
    changeType: "positive",
  },
  {
    title: "No of cancel",
    value: "82",
    icon: <FiTrendingDown className="w-8 h-8" />,
    iconBg: "bg-pink-100 text-red-500",
    change: "+11% this week",
    changeType: "positive",
  },
];

export default function DashboardStats() {
  return (
    <div className="flex flex-col lg:flex-row bg-white rounded-3xl px-6 py-4 gap-0 shadow-sm items-stretch">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`flex-1 flex flex-col items-center justify-center py-4 px-2 bg-white  ${
            index !== stats.length - 1 ? "lg:border-r border-gray-200" : ""
          }`}
        >
          <div
            className={`w-16 h-16 flex items-center justify-center rounded-full ${stat.iconBg} mb-2`}
          >
            {stat.icon}
          </div>
          <h3 className="text-gray-400 text-base font-semibold mb-1">
            {stat.title}
          </h3>
          <div className="text-3xl font-extrabold text-gray-900 mb-1">
            {stat.value}
          </div>
          <div className="flex items-center text-sm font-semibold">
            {stat.changeType === "positive" && (
              <FiTrendingUp className="text-green-500 mr-1" />
            )}
            {stat.changeType === "negative" && (
              <FiTrendingDown className="text-red-500 mr-1" />
            )}
            <span
              className={
                stat.changeType === "positive"
                  ? "text-green-500"
                  : stat.changeType === "negative"
                  ? "text-red-500"
                  : "text-gray-400"
              }
            >
              {stat.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
