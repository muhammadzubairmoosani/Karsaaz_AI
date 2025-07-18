"use client";

import React, { useState } from "react";
import { useAuth } from "@/store/authStore";
import { User, Mail, Phone, MapPin, Calendar, Shield, X } from "lucide-react";
import { authAPI } from "@/lib/api";

export default function AccountDetails() {
  const { user, logout, updateUser } = useAuth();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editForm, setEditForm] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
  });

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const handleEditProfile = () => {
    setEditForm({
      first_name: user?.first_name || "",
      last_name: user?.last_name || "",
    });
    setShowEditModal(true);
  };

  const handleUpdateProfile = async () => {
    if (!editForm.first_name.trim() || !editForm.last_name.trim()) {
      alert("First name and last name are required");
      return;
    }

    try {
      setIsUpdating(true);
      await updateUser(editForm);
      setShowEditModal(false);
    } catch (error) {
      console.error("Failed to update profile:", error);
      alert(
        error instanceof Error ? error.message : "Failed to update profile"
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const confirmDeleteAccount = async () => {
    if (!user?.email) {
      alert("User email not found");
      return;
    }

    try {
      setIsDeleting(true);
      setShowDeleteModal(false);

      await authAPI.deleteAccount(user.email);

      alert("Account deleted successfully");

      // Logout and redirect to home
      await logout();
      window.location.href = "/";
    } catch (error) {
      console.error("Failed to delete account:", error);
      alert(
        error instanceof Error ? error.message : "Failed to delete account"
      );
    } finally {
      setIsDeleting(false);
    }
  };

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
          <button
            onClick={handleEditProfile}
            className="bg-gradient-to-br from-[#a084fa] to-[#7c47ff] hover:from-[#7c47ff] hover:to-[#a084fa] text-white px-6 py-3 rounded-xl font-semibold shadow-sm transition-all duration-200"
          >
            Edit Profile
          </button>
          <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            Change Password
          </button>
          <button
            onClick={handleDeleteAccount}
            disabled={isDeleting}
            className="border border-red-300 text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDeleting ? "Deleting..." : "Delete Account"}
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99999]">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 relative">
            {/* Close button */}
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal content */}
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-purple-600" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Edit Profile
              </h3>
              <p className="text-gray-600 mb-6">
                Update your personal information
              </p>

              <div className="space-y-4 text-left">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={editForm.first_name}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        first_name: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={editForm.last_name}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        last_name: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateProfile}
                  disabled={isUpdating}
                  className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUpdating ? "Updating..." : "Update Profile"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99999]">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 relative">
            {/* Close button */}
            <button
              onClick={() => setShowDeleteModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal content */}
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Delete Account
              </h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete your account? This action cannot
                be undone and will permanently remove all your data.
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDeleteAccount}
                  disabled={isDeleting}
                  className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? "Deleting..." : "Delete Account"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
