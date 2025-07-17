"use client";

import React from "react";
import { useAuth } from "@/store/authStore";
import { User, Mail, Phone, MapPin, Calendar, Shield } from "lucide-react";

export default function AccountDetails() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
        <div className="text-center py-12">
          <p className="text-gray-600">No user information available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
      {/* Header */}
      <div className="border-b border-gray-100 pb-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          Account Details
        </h2>
        <p className="text-gray-600">
          Manage your account information and preferences
        </p>
      </div>

      {/* User Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Personal Information */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Personal Information
          </h3>

          <div className="space-y-4">
            {/* Full Name */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
              <div className="flex-shrink-0">
                <User className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">Full Name</p>
                <p className="text-base font-semibold text-gray-900">
                  {user.first_name} {user.last_name}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
              <div className="flex-shrink-0">
                <Mail className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">
                  Email Address
                </p>
                <p className="text-base font-semibold text-gray-900">
                  {user.email}
                </p>
              </div>
            </div>

            {/* Phone Number */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
              <div className="flex-shrink-0">
                <Phone className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">
                  Phone Number
                </p>
                <p className="text-base font-semibold text-gray-900">
                  {user.phone_number || "Not provided"}
                </p>
              </div>
            </div>

            {/* Country */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
              <div className="flex-shrink-0">
                <MapPin className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">Country</p>
                <p className="text-base font-semibold text-gray-900">
                  {user.country || "Not specified"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Status */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Account Status
          </h3>

          <div className="space-y-4">
            {/* User ID */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
              <div className="flex-shrink-0">
                <Shield className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">User ID</p>
                <p className="text-base font-semibold text-gray-900">
                  #{user.id}
                </p>
              </div>
            </div>

            {/* First Login Status */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
              <div className="flex-shrink-0">
                <Calendar className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">First Login</p>
                <p className="text-base font-semibold text-gray-900">
                  {user.is_first_login ? (
                    <span className="text-orange-600">Yes</span>
                  ) : (
                    <span className="text-green-600">No</span>
                  )}
                </p>
              </div>
            </div>

            {/* Session Status */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
              <div className="flex-shrink-0">
                <Shield className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">
                  Session Status
                </p>
                <p className="text-base font-semibold text-gray-900">
                  {user.is_session_matched ? (
                    <span className="text-green-600">Active</span>
                  ) : (
                    <span className="text-red-600">Inactive</span>
                  )}
                </p>
              </div>
            </div>

            {/* Subscription Status */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
              <div className="flex-shrink-0">
                <Shield className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">
                  Subscription Status
                </p>
                <p className="text-base font-semibold text-gray-900">
                  {user.is_subscription ? (
                    <span className="text-green-600">Active</span>
                  ) : (
                    <span className="text-gray-600">No Subscription</span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="bg-gradient-to-br from-[#a084fa] to-[#7c47ff] hover:from-[#7c47ff] hover:to-[#a084fa] text-white px-6 py-3 rounded-xl font-semibold shadow-sm transition-all duration-200">
            Edit Profile
          </button>
          <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            Change Password
          </button>
          <button className="border border-red-300 text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
