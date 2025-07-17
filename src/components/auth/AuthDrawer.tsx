"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { X } from "lucide-react";
import Image from "next/image";
import { useAuth } from "@/store/authStore";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import ForgotPasswordForm from "./ForgotPasswordForm";

interface AuthDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AuthDrawer({ open, onOpenChange }: AuthDrawerProps) {
  const [activeTab, setActiveTab] = useState("login");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const { error } = useAuth();

  const handleSuccess = () => {
    console.log("🎯 AuthDrawer handleSuccess called - closing drawer");
    onOpenChange(false);
    setActiveTab("login");
    setShowForgotPassword(false);
  };

  const handleForgotPassword = () => {
    setShowForgotPassword(true);
  };

  const handleBackToLogin = () => {
    setShowForgotPassword(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="w-full sm:max-w-lg overflow-y-auto bg-white p-0"
        onEscapeKeyDown={(e) => {
          // Prevent closing on escape when there's an error
          if (error) {
            e.preventDefault();
          }
        }}
        onPointerDownOutside={(e) => {
          // Prevent closing on outside click when there's an error
          if (error) {
            e.preventDefault();
          }
        }}
      >
        {/* Header */}
        <SheetHeader className="p-6 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center">
              <Image
                src="/logo.png"
                alt="Karsaaz AI"
                width={140}
                height={40}
                className="object-contain"
              />
            </SheetTitle>
            <button
              onClick={() => onOpenChange(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </SheetHeader>

        <div className="p-6">
          {showForgotPassword ? (
            <ForgotPasswordForm
              onSuccess={handleSuccess}
              onBackToLogin={handleBackToLogin}
            />
          ) : (
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              {/* Custom Tab Navigation */}
              <div className="flex mb-8 bg-gray-50 p-1 rounded-lg">
                <button
                  onClick={() => setActiveTab("login")}
                  className={`flex-1 px-6 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                    activeTab === "login"
                      ? "bg-white text-purple-600 shadow-sm border border-purple-200"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={() => setActiveTab("signup")}
                  className={`flex-1 px-6 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                    activeTab === "signup"
                      ? "bg-white text-purple-600 shadow-sm border border-purple-200"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Register
                </button>
              </div>

              <TabsContent value="login" className="space-y-4 mt-0">
                <LoginForm
                  onSuccess={handleSuccess}
                  onForgotPassword={handleForgotPassword}
                />
              </TabsContent>

              <TabsContent value="signup" className="space-y-4 mt-0">
                <SignupForm onSuccess={handleSuccess} />
              </TabsContent>
            </Tabs>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
