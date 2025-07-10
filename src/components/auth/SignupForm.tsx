"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/store/authStore";
import { signupSchema, SignupFormData } from "@/lib/validations";

const COUNTRIES = [
  { label: "Pakistan", value: "PK" },
  { label: "India", value: "IN" },
  { label: "USA", value: "US" },
  { label: "UK", value: "GB" },
  { label: "UAE", value: "AE" },
];

interface SignupFormProps {
  onSuccess: () => void;
}

export default function SignupForm({ onSuccess }: SignupFormProps) {
  const { isLoading, error, clearError } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      clearError();
      // For now, just simulate successful registration
      // In real implementation, this would create account with all fields
      console.log("Registration:", data);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      reset();
      onSuccess();
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Email Field */}
      <div className="space-y-3">
        <Label htmlFor="email" className="text-base font-medium text-gray-900">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="Type Here"
          {...register("email")}
          className={`h-14 px-4 text-base border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 focus:ring-0 transition-colors ${
            errors.email ? "border-red-500" : ""
          }`}
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      {/* Country Field */}
      <div className="space-y-3">
        <Label
          htmlFor="country"
          className="text-base font-medium text-gray-900"
        >
          Country
        </Label>
        <select
          id="country"
          {...register("country", { required: "Country is required" })}
          className={`h-14 px-4 text-base border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 focus:ring-0 transition-colors w-full ${
            errors.country ? "border-red-500" : ""
          }`}
        >
          <option value="">Select country</option>
          {COUNTRIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        {errors.country && (
          <p className="text-sm text-red-500">{errors.country.message}</p>
        )}
      </div>

      {/* Privacy Policy Text */}
      <div className="py-4">
        <p className="text-sm text-gray-500 leading-relaxed">
          Your personal data will be used to support your experience throughout
          this website, to manage access to your account, and for other purposes
          described in our{" "}
          <a href="#" className="text-purple-600 hover:underline">
            privacy policy
          </a>
          .
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive" className="bg-red-50 border-red-200">
          <AlertDescription className="text-red-700">{error}</AlertDescription>
        </Alert>
      )}

      {/* Register Button */}
      <Button
        type="submit"
        className="w-full h-14 bg-gradient-to-r from-[#928DFF] to-[#8757E2] hover:from-[#8278F0] hover:to-[#7A4FD9] text-white font-medium text-base rounded-lg shadow-sm transition-all duration-200"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Registering...
          </>
        ) : (
          "Register"
        )}
      </Button>
    </form>
  );
}
