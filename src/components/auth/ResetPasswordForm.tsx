"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, ArrowLeft, CheckCircle, Eye, EyeOff } from "lucide-react";
import { authAPI } from "@/lib/api";
import {
  resetPasswordSchema,
  otpSchema,
  ResetPasswordFormData,
  OtpFormData,
} from "@/lib/validations";

interface ResetPasswordFormProps {
  email: string;
  onSuccess: () => void;
  onBackToLogin: () => void;
}

type Step = "otp" | "password" | "success";

export default function ResetPasswordForm({
  email,
  onSuccess,
  onBackToLogin,
}: ResetPasswordFormProps) {
  const [currentStep, setCurrentStep] = useState<Step>("otp");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const {
    register: registerOTP,
    handleSubmit: handleSubmitOTP,
    formState: { errors: otpErrors },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
  });

  const clearError = () => setError(null);

  // OTP Verification
  const handleOTPSubmit = async (data: { otp: string }) => {
    try {
      setIsLoading(true);
      clearError();

      console.log("🔐 Verifying OTP for email:", email);
      console.log("📱 OTP code:", data.otp);

      await authAPI.verifyOTP(email, data.otp);

      console.log("✅ OTP verified successfully");
      setCurrentStep("password");
    } catch (error) {
      console.error("❌ OTP verification failed:", error);
      setError(error instanceof Error ? error.message : "Failed to verify OTP");
    } finally {
      setIsLoading(false);
    }
  };

  // Reset Password
  const handlePasswordSubmit = async (data: ResetPasswordFormData) => {
    try {
      setIsLoading(true);
      clearError();

      console.log("🔐 Resetting password for email:", email);
      console.log("🔑 New password:", data.password);

      await authAPI.resetPassword(email, data.password);

      console.log("✅ Password reset successfully");
      setCurrentStep("success");
      reset();
    } catch (error) {
      console.error("❌ Password reset failed:", error);
      setError(
        error instanceof Error ? error.message : "Failed to reset password"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // OTP Step
  if (currentStep === "otp") {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-gray-900">Verify OTP</h3>
          <p className="text-gray-600 text-sm">
            Enter the verification code sent to {email}
          </p>
        </div>

        <form onSubmit={handleSubmitOTP(handleOTPSubmit)} className="space-y-6">
          {/* OTP Field */}
          <div className="space-y-2">
            <Label htmlFor="otp" className="text-sm font-medium text-gray-700">
              Verification Code
            </Label>
            <Input
              id="otp"
              type="text"
              placeholder="Enter 4-digit code"
              maxLength={4}
              {...registerOTP("otp")}
              className={`h-12 px-4 border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 transition-colors ${
                otpErrors.otp ? "border-red-500" : ""
              }`}
            />
            {otpErrors.otp && (
              <p className="text-sm text-red-500">{otpErrors.otp.message}</p>
            )}
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive" className="bg-red-50 border-red-200">
              <AlertDescription className="text-red-700">
                {error}
              </AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg shadow-sm transition-all duration-200"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify Code"
            )}
          </Button>
        </form>

        {/* Back to Login */}
        <Button
          onClick={onBackToLogin}
          variant="ghost"
          className="w-full h-12 text-gray-600 hover:text-purple-600"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Sign In
        </Button>
      </div>
    );
  }

  // Password Reset Step
  if (currentStep === "password") {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold text-gray-900">
            Set New Password
          </h3>
          <p className="text-gray-600 text-sm">
            Create a strong password for your account
          </p>
        </div>

        <form
          onSubmit={handleSubmit(handlePasswordSubmit)}
          className="space-y-6"
        >
          {/* Password Field */}
          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-sm font-medium text-gray-700"
            >
              New Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                {...register("password")}
                className={`h-12 px-4 pr-12 border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 transition-colors ${
                  errors.password ? "border-red-500" : ""
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div className="space-y-2">
            <Label
              htmlFor="confirmPassword"
              className="text-sm font-medium text-gray-700"
            >
              Confirm New Password
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm new password"
                {...register("confirmPassword")}
                className={`h-12 px-4 pr-12 border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 transition-colors ${
                  errors.confirmPassword ? "border-red-500" : ""
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive" className="bg-red-50 border-red-200">
              <AlertDescription className="text-red-700">
                {error}
              </AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg shadow-sm transition-all duration-200"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating Password...
              </>
            ) : (
              "Update Password"
            )}
          </Button>
        </form>

        {/* Back to OTP */}
        <Button
          onClick={() => setCurrentStep("otp")}
          variant="ghost"
          className="w-full h-12 text-gray-600 hover:text-purple-600"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to OTP
        </Button>
      </div>
    );
  }

  // Success Step
  return (
    <div className="text-center space-y-6">
      <div className="flex justify-center">
        <CheckCircle className="h-16 w-16 text-green-500" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-900">
          Password Updated Successfully
        </h3>
        <p className="text-gray-600 mt-2">
          Your password has been reset. You can now sign in with your new
          password.
        </p>
      </div>
      <div className="space-y-3">
        <Button
          onClick={onBackToLogin}
          className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg"
        >
          Sign In
        </Button>
        <Button
          onClick={onSuccess}
          variant="outline"
          className="w-full h-12 border-gray-200 hover:bg-gray-50"
        >
          Close
        </Button>
      </div>
    </div>
  );
}
