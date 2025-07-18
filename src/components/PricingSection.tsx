"use client";
import React, { useState, useEffect } from "react";
import { authAPI, Subscription } from "@/lib/api";
import axios from "axios";
import { useAuth } from "@/store/authStore";

// Price ID Constants
const PRICE_IDS = {
  // Free Trial
  FREE_TRIAL: "price_1Rl7rkFbQiY6rDWWHoIEGPqL",
  // Primary Plan
  PRIMARY: {
    MONTHLY: "price_1RiBgAFbQiY6rDWWsWOPIq5y",
    ANNUAL: "price_1RiBijFbQiY6rDWWvBzNG4T9",
  },
  // Pro Plan
  PRO: {
    MONTHLY: "price_1RiW9ZFbQiY6rDWWW9kwuVlN",
    ANNUAL: "price_1RiWAvFbQiY6rDWWNh9QGd0l",
  },
  // Enterprise Plan
  ENTERPRISE: {
    MONTHLY: "price_1RiWCqFbQiY6rDWWOJgwbAnB",
    ANNUAL: "price_1RiWCqFbQiY6rDWWvpHIUkdu",
  },
} as const;

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [processingPriceId, setProcessingPriceId] = useState<string | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [userSubscriptions, setUserSubscriptions] = useState<Subscription[]>(
    []
  );
  const { user, isAuthenticated } = useAuth();

  // Fetch user subscriptions when logged in
  useEffect(() => {
    const fetchUserSubscriptions = async () => {
      if (isAuthenticated && user) {
        try {
          const response = await authAPI.getUserSubscriptions();
          setUserSubscriptions(response ? [response] : []);
        } catch (error) {
          console.error("Failed to fetch user subscriptions:", error);
        }
      }
    };
    fetchUserSubscriptions();
  }, [isAuthenticated, user]);

  // Check if user is already subscribed to a specific price ID
  const isAlreadySubscribed = (priceId: string): boolean => {
    return userSubscriptions.some(
      (sub) => sub.stripe_subscription_id === priceId
    );
  };

  const handleCheckout = async (price_id: string) => {
    if (!isAuthenticated || !user) {
      // Optionally, trigger auth drawer in parent or show a message
      return;
    }
    setIsLoading(true);
    setProcessingPriceId(price_id);
    try {
      const response = await authAPI.createCheckoutSession(price_id);
      const { checkout_url } = response;
      if (checkout_url) {
        window.location.href = checkout_url;
      } else {
        alert("Unexpected response from server. Please try again.");
      }
    } catch (error: unknown) {
      let message = "Failed to create checkout session";
      if (axios.isAxiosError(error)) {
        if (error.response?.data) {
          if (typeof error.response.data === "string") {
            message = error.response.data;
          } else if (typeof error.response.data === "object") {
            const errorData = error.response.data as Record<string, unknown>;
            if (errorData.detail) {
              if (typeof errorData.detail === "string") {
                message = errorData.detail;
              } else if (Array.isArray(errorData.detail)) {
                const detailItem = errorData.detail[0] as Record<
                  string,
                  unknown
                >;
                message = (detailItem?.msg as string) || message;
              }
            } else if (errorData.error) {
              message = errorData.error as string;
            }
          }
        }
      } else if (error instanceof Error) {
        message = error.message;
      }
      alert("Error: " + message);
    } finally {
      setProcessingPriceId(null);
      setIsLoading(false);
    }
  };

  return (
    <section
      id="pricing"
      className="py-20 bg-gradient-to-br from-purple-50 to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className=" text-indigo-950 text-4xl font-medium font-['Poppins'] leading-[62px]">
            AFFORDABLE PRICING PLAN
          </h2>
          <p className="text-slate-500 text-lg font-normal font-['Poppins'] leading-loose max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipiscing elit dolor posuere
            vel venenatis eu sit massa volutpat.
          </p>
          {/* Toggle Switch */}
          <div className="flex items-center justify-center space-x-4 mt-12">
            <span
              className={`text-slate-500 text-2xl font-normal leading-loose ${
                !isAnnual ? "font-semibold" : ""
              }`}
            >
              Monthly
            </span>
            <div className="relative inline-flex items-center">
              <input
                type="checkbox"
                className="sr-only"
                checked={isAnnual}
                onChange={(e) => setIsAnnual(e.target.checked)}
              />
              <div
                className={`w-15 h-8 rounded-full shadow-inner cursor-pointer transition-colors duration-300 bg-[#8E60E4]`}
                onClick={() => setIsAnnual(!isAnnual)}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full shadow transform transition-transform duration-300 ease-in-out mt-1 ${
                    isAnnual ? "translate-x-8" : "translate-x-1"
                  }`}
                ></div>
              </div>
            </div>
            <span
              className={`text-slate-500 text-2xl font-normal leading-loose ${
                isAnnual ? "font-semibold" : ""
              }`}
            >
              Annually 20% OFF
            </span>
          </div>
        </div>
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mx-auto">
          {/* Free Plan */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 relative flex items-center justify-center mr-4">
                <div className="w-16 h-16 left-0 top-0 absolute bg-violet-100 rounded-2xl " />
                <img
                  src="/rounded.png"
                  alt="Primary Plan Icon"
                  className="w-9 object-contain absolute"
                />
              </div>
              <div>
                <p className="text-slate-500 text-lg font-medium  leading-tight">
                  For big companies
                </p>
                <h3 className="text-indigo-950 text-2xl font-bold  leading-9">
                  Free Trail
                </h3>
              </div>
            </div>
            <p className="text-slate-500 text-base font-normal font-['DM_Sans'] leading-normal">
              Essential AI for startups, freelancers, and small businesses to
              decide smartly.
            </p>
            <div className="mb-6">
              <span className="text-indigo-950 text-5xl font-bold  leading-[66px]">
                Free Trail
              </span>
            </div>
            <div className="bg-purple-100 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-800 text-lg font-medium font-['Poppins'] leading-tight">
                  Token Available:
                </span>
                <span className="text-violet-500 text-4xl font-medium font-['Poppins'] leading-tight0">
                  530K
                </span>
              </div>
            </div>
            <div className="mb-8">
              <h4 className="text-indigo-950 text-lg font-bold  leading-tight mb-4">
                What&apos;s included
              </h4>
              <ul className="space-y-3">
                {/* ... (all feature list items for Free Plan) ... */}
                {/* Copy from main page */}
              </ul>
            </div>
            <button
              className="w-full px-7 py-5 bg-gradient-to-r from-purple-400 to-violet-500 rounded-[43.40px] shadow-[0px_1.4100046157836914px_2.397007703781128px_0px_rgba(68,68,68,0.02),0px_6.2040205001831055px_4.963216304779053px_0px_rgba(68,68,68,0.04),0px_15.228050231933594px_9.898232460021973px_0px_rgba(68,68,68,0.05),0px_29.328096389770508px_19.401662826538086px_0px_rgba(68,68,68,0.06),0px_49.35015869140625px_35.673118591308594px_0px_rgba(68,68,68,0.08),0px_76.14025115966797px_60.912200927734375px_0px_rgba(68,68,68,0.10)] inline-flex justify-center items-center gap-1 text-white text-sm font-bold leading-none disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => handleCheckout(PRICE_IDS.FREE_TRIAL)}
              disabled={isLoading || isAlreadySubscribed(PRICE_IDS.FREE_TRIAL)}
            >
              {processingPriceId === PRICE_IDS.FREE_TRIAL
                ? "Processing..."
                : isAlreadySubscribed(PRICE_IDS.FREE_TRIAL)
                ? "Already Subscribed"
                : "7 Days Free Trail"}
            </button>
            <span className="text-slate-500 text-xs font-normal leading-tight">
              All the prices are exclusive of taxes
            </span>
          </div>
          {/* Primary Plan */}
          {/* ... (copy Primary, Pro, and Enterprise plan cards from main page, unchanged) ... */}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
