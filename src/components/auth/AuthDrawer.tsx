"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

  const handleSuccess = () => {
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
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="space-y-4">
          <SheetTitle className="text-2xl font-bold text-center">
            {showForgotPassword ? "Reset Password" : "Welcome to Karsaaz AI"}
          </SheetTitle>
          <p className="text-gray-600 text-center">
            {showForgotPassword
              ? "Enter your email to receive a password reset link"
              : "Sign in to your account or create a new one"}
          </p>
        </SheetHeader>

        <div className="mt-8">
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
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="login" className="text-sm font-medium">
                  Sign In
                </TabsTrigger>
                <TabsTrigger value="signup" className="text-sm font-medium">
                  Sign Up
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <LoginForm
                  onSuccess={handleSuccess}
                  onForgotPassword={handleForgotPassword}
                />
              </TabsContent>

              <TabsContent value="signup" className="space-y-4">
                <SignupForm onSuccess={handleSuccess} />
              </TabsContent>
            </Tabs>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            By continuing, you agree to our{" "}
            <a href="#" className="text-purple-600 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-purple-600 hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
