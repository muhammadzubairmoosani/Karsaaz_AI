import React from "react";
import Image from "next/image";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-b from-[#e7a6ff] to-[#bca7f7]">
      {/* Left Side */}
      <div className="w-full md:w-[60%] flex flex-col justify-evenly items-center px-6 py-12 pb-0 md:py-12 ">
        <div className="max-w-xl text-center">
          <h2 className="text-xl md:text-4xl text-start font-semibold text-white mb-3 leading-tight">
            Join the league of 5000+ users
            <br />
            that trust our products
          </h2>
          <div className="flex justify-center md:justify-start">
            <Image
              src="/large-logo.png"
              alt="KarsaazAI Logo"
              width={300}
              height={60}
            />
          </div>
        </div>
        <div className=" w-full bg-transparent rounded-2xl mb-8 hidden md:flex items-center justify-center "></div>
      </div>
      {/* Right Side - Checkout Form */}
      <div className="w-full md:w-[40%] flex justify-center items-center px-6 py-12 pt-0 md:pt-12">
        <form className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <h3 className="text-2xl font-bold text-gray-700 mb-2">
            Customer Detail
          </h3>
          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
              defaultValue="yasir@gmail.com"
              disabled
            />
          </div>
          {/* Name */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-600 mb-1">First Name</label>
              <input
                type="text"
                className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
                defaultValue="Yasir"
                disabled
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-600 mb-1">Last Name</label>
              <input
                type="text"
                className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
                defaultValue="Farooq"
                disabled
              />
            </div>
          </div>
          {/* Phone */}
          <div>
            <label className="block text-gray-600 mb-1">Phone (Optional)</label>
            <input
              type="tel"
              className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
              defaultValue="03169999999"
            />
          </div>
          {/* Choose Method */}
          <div>
            <label className="block text-gray-600 mb-1">Choose Method</label>
            <select className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-700">
              <option>Card</option>
            </select>
          </div>
          {/* Card Details (Stripe Elements Placeholder) */}
          <div>
            <label className="block text-gray-600 mb-1">Card details</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                className="flex-1 bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
                placeholder="6784 5678 1234 435"
                disabled
              />
              {/* <Image src="/visa.png" alt="Visa" width={32} height={20} />
              <Image
                src="/mastercard.png"
                alt="Mastercard"
                width={32}
                height={20}
              />
              <Image src="/amex.png" alt="Amex" width={32} height={20} />
              <Image
                src="/discover.png"
                alt="Discover"
                width={32}
                height={20}
              /> */}
            </div>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                className="w-1/2 bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
                placeholder="01 / 2025"
                disabled
              />
              <input
                type="text"
                className="w-1/2 bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
                placeholder="CVC"
                disabled
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">
              By providing your card information, you allow us to charge your
              card for future payments in accordance with their terms.
            </p>
          </div>
          {/* Billing Address */}
          <div>
            <label className="block text-gray-600 mb-1">Billing address</label>
            <select className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-700 mb-2">
              <option>United States of America</option>
            </select>
            <input
              type="text"
              className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
              placeholder="74700"
            />
          </div>
          {/* Discount Code */}
          <div>
            <label className="block text-gray-600 mb-1">
              Discount code (if any){" "}
              <span className="text-xs text-gray-400">cancel</span>
            </label>
            <input
              type="text"
              className="w-full bg-gray-200 rounded-lg px-4 py-3 text-gray-700"
              defaultValue="NEWMEMBER"
            />
          </div>
          {/* Order Summary */}
          <div className="bg-gray-100 rounded-lg p-4">
            <h4 className="font-bold text-gray-700 mb-2">Order Summary</h4>
            <div className="flex justify-between text-gray-700 mb-1">
              <span>Monthly Premium Plan</span>
              <span>$90</span>
            </div>
            <div className="flex justify-between text-gray-700 mb-1">
              <span>Discount</span>
              <span className="text-green-600">-$24</span>
            </div>
            <div className="flex justify-between text-gray-900 font-bold text-lg">
              <span>Total Amount</span>
              <span>$66</span>
            </div>
          </div>
          {/* Privacy Policy & Terms */}
          <div className="flex items-center gap-2">
            <input type="checkbox" id="agree" className="w-5 h-5" />
            <label htmlFor="agree" className="text-gray-600 text-sm">
              I agree to the Privacy policy and Terms of service
            </label>
          </div>
          {/* Place Order Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#a259e6] to-[#7c47ff] text-white font-semibold py-4 px-6 rounded-xl text-lg shadow-md hover:from-[#7c47ff] hover:to-[#a259e6] transition-all duration-200"
          >
            Place Order Now
          </button>
          {/* Security Badges */}
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-green-700 text-sm">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              256-Bit Bank Level Security
            </div>
            <div className="flex items-center gap-2 text-green-700 text-sm">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              100% Secure Payments
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
