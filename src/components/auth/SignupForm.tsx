"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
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
  const { signup, isLoading, error, clearError } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      clearError();
      await signup(data);
      reset();
      onSuccess();
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* First Name Field */}
      <div className="space-y-3">
        <Label
          htmlFor="first_name"
          className="text-base font-medium text-gray-900"
        >
          First Name
        </Label>
        <Input
          id="first_name"
          type="text"
          placeholder="Enter your first name"
          {...register("first_name")}
          className={`h-14 px-4 text-base border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 focus:ring-0 transition-colors ${
            errors.first_name ? "border-red-500" : ""
          }`}
        />
        {errors.first_name && (
          <p className="text-sm text-red-500">{errors.first_name.message}</p>
        )}
      </div>

      {/* Last Name Field */}
      <div className="space-y-3">
        <Label
          htmlFor="last_name"
          className="text-base font-medium text-gray-900"
        >
          Last Name
        </Label>
        <Input
          id="last_name"
          type="text"
          placeholder="Enter your last name"
          {...register("last_name")}
          className={`h-14 px-4 text-base border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 focus:ring-0 transition-colors ${
            errors.last_name ? "border-red-500" : ""
          }`}
        />
        {errors.last_name && (
          <p className="text-sm text-red-500">{errors.last_name.message}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="space-y-3">
        <Label htmlFor="email" className="text-base font-medium text-gray-900">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email address"
          {...register("email")}
          className={`h-14 px-4 text-base border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 focus:ring-0 transition-colors ${
            errors.email ? "border-red-500" : ""
          }`}
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      {/* Phone Number Field */}
      <div className="space-y-3">
        <Label
          htmlFor="phone_number"
          className="text-base font-medium text-gray-900"
        >
          Phone Number <span className="text-gray-500 text-sm">(Optional)</span>
        </Label>
        <Input
          id="phone_number"
          type="tel"
          placeholder="Enter your phone number (optional)"
          {...register("phone_number")}
          className={`h-14 px-4 text-base border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 focus:ring-0 transition-colors ${
            errors.phone_number ? "border-red-500" : ""
          }`}
        />
        {errors.phone_number && (
          <p className="text-sm text-red-500">{errors.phone_number.message}</p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-3">
        <Label
          htmlFor="password"
          className="text-base font-medium text-gray-900"
        >
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Create a strong password"
          {...register("password")}
          className={`h-14 px-4 text-base border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 focus:ring-0 transition-colors ${
            errors.password ? "border-red-500" : ""
          }`}
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      {/* Confirm Password Field */}
      <div className="space-y-3">
        <Label
          htmlFor="confirmPassword"
          className="text-base font-medium text-gray-900"
        >
          Confirm Password
        </Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          {...register("confirmPassword")}
          className={`h-14 px-4 text-base border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:border-purple-600 focus:ring-0 transition-colors ${
            errors.confirmPassword ? "border-red-500" : ""
          }`}
        />
        {errors.confirmPassword && (
          <p className="text-sm text-red-500">
            {errors.confirmPassword.message}
          </p>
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
          {...register("country")}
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

      {/* Terms and Conditions */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="acceptTerms"
            checked={!!watch("acceptTerms")}
            onCheckedChange={(checked) => setValue("acceptTerms", !!checked)}
            className="w-4 h-4"
          />
          <Label htmlFor="acceptTerms" className="text-sm text-gray-600">
            I agree to the{" "}
            <a href="/terms" className="text-purple-600 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a
              href="/privacy-policy"
              className="text-purple-600 hover:underline"
            >
              Privacy Policy
            </a>
          </Label>
        </div>
        {errors.acceptTerms && (
          <p className="text-sm text-red-500">{errors.acceptTerms.message}</p>
        )}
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
