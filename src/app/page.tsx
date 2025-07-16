"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Lottie from "lottie-react";
import robotAnimation from "../../public/robot.json";
import api from "@/lib/api";
import { useAuth } from "@/store/authStore";
import AuthDrawer from "@/components/auth/AuthDrawer";

export default function Home() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [processingPriceId, setProcessingPriceId] = useState<string | null>(
    null
  );
  const [isAuthDrawerOpen, setIsAuthDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();

  const handleCheckout = async (price_id: string) => {
    // Check if user is authenticated
    if (!isAuthenticated || !user) {
      // setProcessingPriceId(price_id);
      setIsAuthDrawerOpen(true);
      return;
    }
    setIsLoading(true);
    setProcessingPriceId(price_id);
    try {
      const response = await api.post("/create-checkout-session", {
        email: user?.email,
        price_id,
        country: user?.country,
      });
      const { checkout_url } = response.data;
      if (checkout_url) {
        window.location.href = checkout_url;
      } else {
        alert("Unexpected response from server. Please try again.");
      }
    } catch (error: unknown) {
      let message = "Unknown error";
      if (
        error &&
        typeof error === "object" &&
        "response" in error &&
        error.response &&
        typeof error.response === "object" &&
        "data" in error.response &&
        error.response.data &&
        typeof error.response.data === "object" &&
        "error" in (error.response.data as Record<string, unknown>) &&
        typeof (error.response.data as Record<string, unknown>)["error"] ===
          "string"
      ) {
        message = (error.response.data as Record<string, unknown>)[
          "error"
        ] as string;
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
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="bg-gradient-to-br from-purple-50 to-purple-100 pt-40 pb-20"
      >
        <section className="text-center container mx-auto px-4 sm:px-6 lg:px-8 ">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-medium mb-6 font-['Poppins']">
            <span className="bg-gradient-to-b from-[#8351E0] to-[#D3BBFF] bg-clip-text text-transparent text-6xl ">
              Empowering Your
            </span>
            <br />
            <span className="bg-gradient-to-b from-[#8351E0] to-[#D3BBFF] bg-clip-text text-transparent text-6xl ">
              Everyday with Karsaaz AI
            </span>
          </h1>

          {/* Description */}
          <div className="max-w-4xl mx-auto mb-8 text-stone-500 text-xs font-bold font-['Poppins']  leading-5">
            <p className="mb-0">
              Our goal is to provide intelligent, AI-driven insights to
              professionals, businesses, and entrepreneurs so they can expand,
              safeguard, and innovate while maintaining complete transparency
              and respect for your expectations.
            </p>
            <p className="underline">Full Trust & Transparency Statement</p>
          </div>

          {/* Responsive Video Container */}
          <div
            className="relative w-full mx-auto mb-8"
            style={{ pointerEvents: "none" }}
          >
            <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-4xl shadow-2xl">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-4xl"
                src="https://www.youtube.com/embed/jiLi3lrUDQU?autoplay=1&mute=1&loop=1&playlist=jiLi3lrUDQU&controls=0&modestbranding=1&rel=0&fs=0&disablekb=1&iv_load_policy=3&showinfo=0"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen={false}
              />
            </div>
          </div>
        </section>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Phone Mockup */}
            <div className="relative flex justify-center">
              {/* Dot Background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="/dot.svg"
                  alt="Dot Background"
                  className=" object-contain opacity-80"
                />
              </div>

              {/* iPhone Mockup */}
              <div className="relative z-10">
                <img
                  src="/iPhone.svg"
                  alt="iPhone Mockup"
                  className="  object-contain transform"
                />
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="text-left">
              <h2 className="text-neutral-900 text-4xl font-semibold font-['Poppins'] mb-8">
                ABOUT US
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-neutral-500 text-lg font-extrabold font-['Poppins'] mb-4">
                    Our Vision
                  </h3>
                  <p className="text-neutral-500 text-xs font-medium font-['Poppins'] leading-7">
                    We at Karsaaz AI think everyone should have access to
                    intelligence. Our goal is to provide responsible, secure,
                    and multilingual AI tools that empower governments,
                    businesses, doctors, lawyers, and students through a single,
                    potent platform as AI moves closer to artificial general
                    intelligence (AGI).
                  </p>
                </div>

                <div>
                  <h3 className="text-neutral-500 text-lg font-extrabold font-['Poppins'] mb-4">
                    Our Journey
                  </h3>
                  <p className="text-neutral-500 text-xs font-medium font-['Poppins'] leading-7">
                    What started out as a straightforward invention has now
                    developed into a positive force on a global scale. Karsaaz
                    AI combines state-of-the-art AI with practical usability to
                    turn routine tasks into intelligent, effective, and scalable
                    solutions. Our goal is to help you lead more intelligently,
                    save money, and save time.
                  </p>
                </div>

                <div className="pt-6 flex justify-end ">
                  <img
                    src="/explore-btn.svg"
                    alt="Explore More"
                    className="cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 md:py-16 lg:py-20 relative overflow-hidden min-h-[1046px]"
      >
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/features-bg.png"
            alt="Features Background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              FEATURES
            </h2>
            <p className="text-white text-lg max-w-4xl mx-auto opacity-90">
              Our Tools Simplify And Accelerate Workflows, Foster Creativity,
              And Enable Others
              <br />
              To Create New Products
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8  mx-auto">
            {/* Feature Card 1 */}
            <div className="group relative backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl py-10 px-14 transition-all duration-300 hover:bg-white/15 hover:backdrop-blur-2xl hover:border-white/40 hover:shadow-2xl hover:shadow-white/10">
              <div className="text-center">
                {/* Icon */}
                <div className="w-20 h-20 mx-auto mb-6 backdrop-blur-xl bg-white/5 rounded-2xl flex items-center justify-center">
                  <img
                    src="/hammer.png"
                    alt="Hammer Icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-4">
                  Shifa AI – Health & Wellness Assistant
                </h3>

                {/* Description */}
                <p className="text-white text-sm opacity-80 leading-relaxed">
                  Describe your symptoms and let Shifa AI provide personalized
                  wellness guidance. Receive mental health support, symptom
                  tips, and smart nutrition advice.
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="group relative backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl py-10 px-14 transition-all duration-300 hover:bg-white/15 hover:backdrop-blur-2xl hover:border-white/40 hover:shadow-2xl hover:shadow-white/10">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 backdrop-blur-xl bg-white/5 rounded-2xl flex items-center justify-center">
                  <img
                    src="/hammer.png"
                    alt="Hammer Icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Shifa AI – Health & Wellness Assistant
                </h3>
                <p className="text-white text-sm opacity-80 leading-relaxed">
                  Describe your symptoms and let Shifa AI provide personalized
                  wellness guidance. Receive mental health support, symptom
                  tips, and smart nutrition advice.
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="group relative backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl py-10 px-14 transition-all duration-300 hover:bg-white/15 hover:backdrop-blur-2xl hover:border-white/40 hover:shadow-2xl hover:shadow-white/10">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 backdrop-blur-xl bg-white/5 rounded-2xl flex items-center justify-center">
                  <img
                    src="/hammer.png"
                    alt="Hammer Icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Shifa AI – Health & Wellness Assistant
                </h3>
                <p className="text-white text-sm opacity-80 leading-relaxed">
                  Describe your symptoms and let Shifa AI provide personalized
                  wellness guidance. Receive mental health support, symptom
                  tips, and smart nutrition advice.
                </p>
              </div>
            </div>

            {/* Feature Card 4 */}
            <div className="group relative backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl py-10 px-14 transition-all duration-300 hover:bg-white/15 hover:backdrop-blur-2xl hover:border-white/40 hover:shadow-2xl hover:shadow-white/10">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 backdrop-blur-xl bg-white/5 rounded-2xl flex items-center justify-center">
                  <img
                    src="/hammer.png"
                    alt="Hammer Icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Shifa AI – Health & Wellness Assistant
                </h3>
                <p className="text-white text-sm opacity-80 leading-relaxed">
                  Describe your symptoms and let Shifa AI provide personalized
                  wellness guidance. Receive mental health support, symptom
                  tips, and smart nutrition advice.
                </p>
              </div>
            </div>

            {/* Feature Card 5 */}
            <div className="group relative backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl py-10 px-14 transition-all duration-300 hover:bg-white/15 hover:backdrop-blur-2xl hover:border-white/40 hover:shadow-2xl hover:shadow-white/10">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 backdrop-blur-xl bg-white/5 rounded-2xl flex items-center justify-center">
                  <img
                    src="/hammer.png"
                    alt="Hammer Icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Shifa AI – Health & Wellness Assistant
                </h3>
                <p className="text-white text-sm opacity-80 leading-relaxed">
                  Describe your symptoms and let Shifa AI provide personalized
                  wellness guidance. Receive mental health support, symptom
                  tips, and smart nutrition advice.
                </p>
              </div>
            </div>

            {/* Feature Card 6 */}
            <div className="group relative backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl py-10 px-14 transition-all duration-300 hover:bg-white/15 hover:backdrop-blur-2xl hover:border-white/40 hover:shadow-2xl hover:shadow-white/10">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 backdrop-blur-xl bg-white/5 rounded-2xl flex items-center justify-center">
                  <img
                    src="/hammer.png"
                    alt="Hammer Icon"
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  Shifa AI – Health & Wellness Assistant
                </h3>
                <p className="text-white text-sm opacity-80 leading-relaxed">
                  Describe your symptoms and let Shifa AI provide personalized
                  wellness guidance. Receive mental health support, symptom
                  tips, and smart nutrition advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Carousel Section */}
      <section className="py-20 mt-20 overflow-hidden bg-gradient-to-r from-purple-100 to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-[#8351E0] to-[#D3BBFF] bg-clip-text text-transparent">
              Our AI-Powered Services
            </span>
          </h2>
          <p className="text-gray-600 text-lg text-center max-w-3xl mx-auto">
            Comprehensive business intelligence tools powered by artificial
            intelligence
          </p>
        </div>

        {/* Infinite Scrolling Carousel */}
        <div className="relative">
          <div className="flex animate-scroll space-x-8">
            {/* First set of images */}
            <div className="flex space-x-8 shrink-0">
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/2.png"
                  alt="Smart Market Research and Intelligence"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/3.png"
                  alt="Import Analysis"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/5.png"
                  alt="URL Reputation Checker"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/6.png"
                  alt="IP Reputation Checker"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Duplicate set for infinite scroll effect */}
            <div className="flex space-x-8 shrink-0">
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/2.png"
                  alt="Smart Market Research and Intelligence"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/3.png"
                  alt="Import Analysis"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/5.png"
                  alt="URL Reputation Checker"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/6.png"
                  alt="IP Reputation Checker"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Third set for seamless loop */}
            <div className="flex space-x-8 shrink-0">
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/2.png"
                  alt="Smart Market Research and Intelligence"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/3.png"
                  alt="Import Analysis"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/5.png"
                  alt="URL Reputation Checker"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-80 h-80 flex items-center justify-center  transition-shadow duration-300">
                <img
                  src="/6.png"
                  alt="IP Reputation Checker"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Stream Section */}
      <section className="py-20 text-center container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8">
          <span className="bg-gradient-to-r from-[#8351E0] to-[#D3BBFF] bg-clip-text text-transparent">
            Karsaaz Business Stream
          </span>
        </h1>

        {/* Description */}
        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-gray-600 text-lg mb-4">
            30+ million records of buyers and sellers, including exporters and
            importers, to provide accurate insights and data-driven solutions…
          </p>
        </div>

        {/* Responsive Video Container */}
        {/* <div className="relative w-full mx-auto mb-8">
          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-4xl ">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-4xl"
              src="https://www.youtube.com/embed/okjrirJ_cOc?si=HN4fM8ZnXR63EZYG"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div> */}

        <div
          className="relative w-full mx-auto mb-8"
          style={{ pointerEvents: "none" }}
        >
          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-4xl shadow-2xl">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-4xl"
              src="https://www.youtube.com/embed/okjrirJ_cOc?si=HN4fM8ZnXR63EZYG&autoplay=1&mute=1&loop=1&playlist=okjrirJ_cOc&controls=0&modestbranding=1&rel=0&fs=0&disablekb=1&iv_load_policy=3&showinfo=0"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen={false}
            />
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20  mb-20 bg-gradient-to-r from-purple-100 to-purple-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Content */}
            <div className="text-center lg:text-left mb-8 lg:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span className="text-gray-700">
                  Helping businesses{" "}
                  <span className="text-[#8351E0]">innovate</span>
                </span>
                <br />
                <span className="text-[#8351E0]">
                  and grow with AI-driven insights
                </span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                We empower users worldwide with smart AI tools and trusted data.
              </p>
            </div>

            {/* Right Side - Statistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {/* Active Users */}
              <div className="text-left">
                <div className="flex items-start mb-4">
                  <div className="w-16 h-16 flex items-center justify-center mr-4">
                    <img
                      src="/users.png"
                      alt="Users Icon"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      150,000+
                    </h3>
                    <p className="text-gray-500">Active Users</p>
                  </div>
                </div>
              </div>

              {/* AI-Generated Reports */}
              <div className="text-left">
                <div className="flex items-start mb-4">
                  <div className="w-14 h-14 flex items-center justify-center mr-4">
                    <img
                      src="/hands.png"
                      alt="Hands Icon"
                      className="w-14 h-14 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      500,000+
                    </h3>
                    <p className="text-gray-500">AI-Generated Reports</p>
                  </div>
                </div>
              </div>

              {/* Verified Trade Records */}
              <div className="text-left">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 flex items-center justify-center mr-4">
                    <img
                      src="/click.png"
                      alt="Click Icon"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      3,000,000+
                    </h3>
                    <p className="text-gray-500">Verified Trade Records</p>
                  </div>
                </div>
              </div>

              {/* Security Checks */}
              <div className="text-left">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 flex items-center justify-center mr-4">
                    <img
                      src="/visa.png"
                      alt="Visa Icon"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">
                      1,200,000+
                    </h3>
                    <p className="text-gray-500">Security Checks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-20 bg-gradient-to-br from-purple-50 to-blue-50"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              AFFORDABLE PRICING PLAN
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
              Lorem ipsum dolor sit amet consectetur adipiscing elit dolor
              posuere vel venenatis eu sit massa volutpat.
            </p>

            {/* Toggle Switch */}
            <div className="flex items-center justify-center space-x-4 mb-12">
              <span
                className={`text-gray-600 ${!isAnnual ? "font-semibold" : ""}`}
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
                className={`text-gray-600 ${isAnnual ? "font-semibold" : ""}`}
              >
                Annually 20% OFF
              </span>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8  mx-auto">
            {/* Primary Plan */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                  <img
                    src="/rounded.png"
                    alt="Primary Plan Icon"
                    className="w-6 h-6 object-contain"
                  />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">For individuals</p>
                  <h3 className="text-2xl font-bold text-gray-800">Primary</h3>
                </div>
              </div>

              <p className="text-gray-600 mb-6">
                Essential AI for startups, freelancers, and small businesses to
                decide smartly.
              </p>

              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-800">
                  ${isAnnual ? "24" : "30"}
                </span>
                <span className="text-gray-500 ml-2">
                  /{isAnnual ? "monthly" : "monthly"}
                </span>
                <p className="text-gray-500">
                  ${isAnnual ? "288" : "360"} per Year
                </p>
              </div>

              <div className="bg-purple-100 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Token Available:</span>
                  <span className="text-2xl font-bold text-purple-600">
                    530K
                  </span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold text-gray-800 mb-4">
                  What&apos;s included
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Shifa AI, Business Plan
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Interview, Domain Checker
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Market and Import Analysis, OCR
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">QR Code, Translation</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Cookings, Dream, Agriculture
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Teacher, Academic, Upload and Ask
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Buyers and Sellers, Paraphrasing
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      Plagiarism, Muallem, Export Analysis
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      Law AI, Link and Ask, Consultants
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      Meeting Summary, Product Analysis
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      Client Proposal, Competitor Analyst
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      URL Checker, Hidden Link Validation
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      Website Reputation, Email Rep
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      Number Validation, IP Validation
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      Global Trade Procedure, Email
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-400">
                      Logistics, Global Trade Stats
                    </span>
                  </li>
                </ul>
              </div>

              <button
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-semibold py-4 px-6 rounded-full transition-colors duration-200"
                onClick={() =>
                  handleCheckout(
                    isAnnual
                      ? "price_1RiBijFbQiY6rDWWvBzNG4T9"
                      : "price_1RiBgAFbQiY6rDWWsWOPIq5y"
                  )
                }
                disabled={isLoading}
              >
                {processingPriceId ===
                (isAnnual
                  ? "price_1RiBijFbQiY6rDWWvBzNG4T9"
                  : "price_1RiBgAFbQiY6rDWWsWOPIq5y")
                  ? "Processing..."
                  : "Get started"}
              </button>
            </div>

            {/* Pro Plan - Featured */}
            <div
              className="my-6 lg:my-0 rounded-3xl p-8 shadow-xl transform scale-105 relative"
              style={{
                background: "linear-gradient(135deg, #8E60E4 0%, #B595F1 100%)",
              }}
            >
              <div className="absolute top-4 right-4">
                {/* <span className="bg-white/20 bg-opacity-20 text-white px-3 py-1 rounded-full text-sm font-semibold"> */}
                <span className="bg-white/40 text-white border-1 border px-3 py-1 rounded text-sm font-semibold">
                  Popular
                </span>
              </div>

              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                  <img
                    src="/square.png"
                    alt="Primary Plan Icon"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <p className="text-purple-100 text-sm">For startups</p>
                  <h3 className="text-2xl font-bold text-white">Pro</h3>
                </div>
              </div>

              <p className="text-purple-100 mb-6">
                Advanced AI tools for SMEs, exporters, and agencies to scale and
                grow fast.
              </p>

              <div className="mb-6">
                <span className="text-5xl font-bold text-white">
                  ${isAnnual ? "48" : "60"}
                </span>
                <span className="text-purple-100 ml-2">/monthly</span>
                <p className="text-purple-100">
                  ${isAnnual ? "576" : "720"} per Year
                </p>
              </div>

              <div className="backdrop-blur-xl bg-white/20 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-white">Token Available:</span>
                  <span className="text-2xl font-bold text-white">1.07M</span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold text-white mb-4">
                  What&apos;s included
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Shifa AI, Meeting Summary
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Business Plan, Client Proposal
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Domain Checker, URL Checker
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Market Analysis, Export Analysis
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Import Analysis, IP Validation
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Global Trade Stats, Cookings, Dreams
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      QR Code, Link and Ask, OCR
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Translation, Global Trade Procedure
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Agriculture, Teacher, Academic
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Paraphrasing, Interview, Email
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-purple-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-white">
                      Law AI, Muallem, Upload and Ask
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-purple-200">
                      Buyers and Sellers, Product Analysis
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-purple-200">
                      Competitor Analyst, Website Rep
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-purple-200">
                      Email Rep, Number Validation
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-purple-200">
                      Hidden Link Validation
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-purple-200">
                      Logistics, Consultants
                    </span>
                  </li>
                </ul>
              </div>

              <button
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-semibold py-4 px-6 rounded-full transition-colors duration-200"
                onClick={() =>
                  handleCheckout(
                    isAnnual
                      ? "price_1RiWAvFbQiY6rDWWNh9QGd0l"
                      : "price_1RiW9ZFbQiY6rDWWW9kwuVlN"
                  )
                }
                disabled={isLoading}
              >
                {processingPriceId ===
                (isAnnual
                  ? "price_1RiWAvFbQiY6rDWWNh9QGd0l"
                  : "price_1RiW9ZFbQiY6rDWWW9kwuVlN")
                  ? "Processing..."
                  : "Get started"}
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                  <img
                    src="/rectangle.png"
                    alt="Primary Plan Icon"
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">For big companies</p>
                  <h3 className="text-2xl font-bold text-gray-800">
                    Enterprise
                  </h3>
                </div>
              </div>

              <p className="text-gray-600 mb-6">
                Enterprise AI for large SMEs and agencies needing analytics and
                automation.
              </p>

              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-800">
                  ${isAnnual ? "72" : "90"}
                </span>
                <span className="text-gray-500 ml-2">/monthly</span>
                <p className="text-gray-500">
                  ${isAnnual ? "864" : "1080"} per Year
                </p>
              </div>

              <div className="bg-purple-100 rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Token Available:</span>
                  <span className="text-2xl font-bold text-purple-600">
                    2.2M
                  </span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-semibold text-gray-800 mb-4">
                  What&apos;s included
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Shifa AI, Business Plan
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Interview, Domain Checker
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Market and Import Analysis, OCR
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">QR Code, Translation</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Cookings, Dream, Agriculture
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Teacher, Academic, Upload and Ask
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Buyers and Sellers, Paraphrasing
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Plagiarism, Muallem, Export Analysis
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Law AI, Link and Ask, Consultants
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Meeting Summary, Product Analysis
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Client Proposal, Competitor Analyst
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      URL Checker, Hidden Link Validation
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Website Reputation, Email Rep
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Number Validation, IP Validation
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Global Trade Procedure, Email
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">
                      Logistics, Global Trade Stats
                    </span>
                  </li>
                </ul>
              </div>

              <button
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-semibold py-4 px-6 rounded-full transition-colors duration-200"
                onClick={() =>
                  handleCheckout(
                    isAnnual
                      ? "price_1RiWCqFbQiY6rDWWvpHIUkdu"
                      : "price_1RiWCqFbQiY6rDWWOJgwbAnB"
                  )
                }
                disabled={isLoading}
              >
                {processingPriceId ===
                (isAnnual
                  ? "price_1RiWCqFbQiY6rDWWvpHIUkdu"
                  : "price_1RiWCqFbQiY6rDWWOJgwbAnB")
                  ? "Processing..."
                  : "Get started"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Frequently asked questions
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Aenean quis est erat. Pellentesque pretium convallis ligula, vitae
              euismod nisl vehicula non. In felis leo, faucibus vel sagittis
              pharetra, varius ullamcorper quam. Suspendisse potenti.
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {/* FAQ Item 1 */}
            <FAQItem
              question="Morbi fringilla metus ac lacus dapibus."
              answer="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."
              isOpen={false}
            />

            {/* FAQ Item 2 - Expanded */}
            <FAQItem
              question="What we like to do & what we don't like to do"
              answer="Sed nec pharetra felis, in ultrices neque. Phasellus varius semper tellus, ac imperdiet erat commodo id. Aenean lobortis justo et velit ornare malesuada. Nam lacus orci, elementum eu odio ac, molestie venenatis turpis. Mauris ex ipsum, dictum gravida pretium sed, molestie nec ante. Sed ac ullamcorper nisl."
              isOpen={false}
            />

            {/* FAQ Item 3 */}
            <FAQItem
              question="Fusce fermentum tempus sapien a sagittis tellus mattis id. Cras et enim ex."
              answer="Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
              isOpen={false}
            />

            {/* FAQ Item 4 */}
            <FAQItem
              question="Nunc aliquam tempus iaculis. Ut eu imperdiet velit."
              answer="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident."
              isOpen={false}
            />

            {/* FAQ Item 5 */}
            <FAQItem
              question="Nam sit amet neque auctor, dignissim augue eu, condimentum justo."
              answer="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt."
              isOpen={false}
            />
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section
        id="contact"
        className="py-20 relative overflow-hidden min-h-[800px]"
      >
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/download2.png"
            alt="Get in Touch Background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get in touch
            </h2>
            <p className="text-white text-lg max-w-3xl mx-auto opacity-90">
              Reach out, and let&apos;s create a universe of possibilities
              together!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8">
            {/* Left Side - Contact Form */}
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Let&apos;s connect constellations
                </h3>
                <p className="text-white opacity-80">
                  Let&apos;s align our constellations! Reach out and let the
                  magic of collaboration illuminate our skies.
                </p>
              </div>

              <form className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="First Name"
                      className="w-full backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="w-full backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                  />
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200"
                  />
                </div>

                {/* Message */}
                <div>
                  <textarea
                    placeholder="Message"
                    rows={4}
                    className="w-full backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-4 py-4 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all duration-200 resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full bg-white text-purple-600 font-semibold py-4 px-6 rounded-2xl hover:bg-white/90 transition-all duration-200 transform hover:scale-105"
                  >
                    Send
                  </button>
                </div>
              </form>
            </div>

            {/* Right Side - Contact Details */}
            <div className="space-y-8 h-full">
              <div className="h-full relative">
                {/* Robot/AI Character placeholder */}
                <div className="hidden lg:flex justify-center mb-8 w-full absolute -top-25 ">
                  <Lottie animationData={robotAnimation} loop={true} />
                </div>

                {/* Contact Details Card */}
                <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8  lg:absolute right-0 bottom-0 w-full">
                  <h3 className="text-2xl font-bold text-white mb-8">
                    Contacts Details
                  </h3>

                  <div className="space-y-6">
                    {/* Phone */}
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </div>
                      <span className="text-white text-lg">
                        +44 7365 605535
                      </span>
                    </div>

                    {/* Email */}
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center">
                        <svg
                          className="w-6 h-6 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <span className="text-white text-lg">
                        info@karsaazai.com
                      </span>
                    </div>

                    {/* Address */}
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center mt-1">
                        <svg
                          className="w-6 h-6 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <div className="text-white text-lg">
                        <p>85 Great Portland Street, First Floor,</p>
                        <p>London, W1W 7LT, United Kingdom</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="pb-20 pt-20 lg:pt-56">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative ">
            <div className="relative  rounded-3xl min-h-[300px] lg:min-h-[393px]">
              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src="/download.png"
                  alt="Download Background"
                  fill
                  className="object-cover rounded-3xl"
                  priority
                />
              </div>

              <div className="relative z-10 py-16 px-8 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Left Side - Content */}
                  <div className="text-left">
                    <h2 className="text-2xl md:text-3xl  font-bold text-white mb-8">
                      Download Your AI. Do it Your Way
                    </h2>

                    <p className="text-white text-lg md:text-xl leading-relaxed mb-12 opacity-90">
                      Chat, create, convert, and analyze — all in one powerful
                      AI app. Karsaaz AI supports multiple languages offering
                      smart tools for health, legal, business, and more.
                      It&apos;s voice-enabled, scam-protected, and locally built
                      for your everyday needs.
                    </p>

                    {/* Download Buttons */}
                    <div className="flex  md:justify-start justify-around gap-4">
                      <a
                        href="#"
                        className="inline-block hover:scale-105 transition-transform duration-200"
                      >
                        <img
                          src="/google-play.png"
                          alt="Get it on Google Play"
                          className="h-16 w-auto"
                        />
                      </a>
                      <a
                        href="#"
                        className="inline-block hover:scale-105 transition-transform duration-200"
                      >
                        <img
                          src="/apple-store.png"
                          alt="Download on the App Store"
                          className="h-16 w-auto"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Right Side - Spacer for mobile */}
                  <div className="hidden lg:block"></div>
                </div>
              </div>
            </div>

            {/* Phone Image - Contained within container */}
            <div className="absolute right-0 bottom-1.5 z-20 hidden lg:block">
              <img
                src="/download1.png"
                alt="Hand holding phone with Karsaaz AI app"
                className="w-64 sm:w-80 md:w-96 lg:w-[450px] xl:w-[450px] object-contain hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer"
                style={{ transformOrigin: "bottom right" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Follow Us Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/profile.php?id=61571546952359"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-200"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/karsaazai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center hover:from-purple-700 hover:to-pink-600 transition-all duration-200"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  {/* YouTube */}
                  <a
                    href="https://www.youtube.com/@Karsaazai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors duration-200"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <hr className="mt-8 border-gray-300" />
          </div>

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <Image
                  src="/logo.png"
                  alt="Karsaaz AI Logo"
                  width={150}
                  height={50}
                  className="h-12 w-auto"
                />
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Karsaaz AI is an all-in-one AI-powered platform offering smart
                solutions across business productivity, cybersecurity,
                healthcare, legal support, trade intelligence, education, and
                content creation — delivering secure and innovative services to
                meet global user needs.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">
                Quick Links
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/terms"
                    className="text-gray-600 hover:text-purple-600 transition-colors duration-200"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-gray-600 hover:text-purple-600 transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/refund-policy"
                    className="text-gray-600 hover:text-purple-600 transition-colors duration-200"
                  >
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/subscription-billing-policy"
                    className="text-gray-600 hover:text-purple-600 transition-colors duration-200"
                  >
                    Subscription & Billing Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookie-policy"
                    className="text-gray-600 hover:text-purple-600 transition-colors duration-200"
                  >
                    Cookies Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/disclaimer-policy"
                    className="text-gray-600 hover:text-purple-600 transition-colors duration-200"
                  >
                    Disclaimer Policy
                  </Link>
                </li>

                <li>
                  <Link
                    href="/blogs"
                    className="text-gray-600 hover:text-purple-600 transition-colors duration-200"
                  >
                    Blogs
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">
                Contact Us
              </h3>
              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start space-x-3">
                  <svg
                    className="w-5 h-5 text-gray-500 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="text-gray-600 text-sm">
                    85 Great Portland Street, First Floor, London, W1W 7LT,
                    United Kingdom
                  </p>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-3">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <p className="text-gray-600 text-sm">
                    +44 7365 605535 (Available on WhatsApp, Mon-Fri 9am-6pm, UK
                    Time)
                  </p>
                </div>

                {/* Email */}
                <div className="flex items-center space-x-3">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-gray-600 text-sm">info@karsaazai.com</p>
                </div>

                {/* Certification Badges */}
                <div className="flex items-center space-x-6 mt-8">
                  <div className="flex flex-col items-center text-center">
                    <img
                      src="/pci-dss-compliant-logo-vector.svg"
                      alt="PCI DSS Compliant"
                      className="w-32 object-contain"
                    />
                    <p className="text-xs text-gray-500 text-cente max-w-56">
                      All payments are securely processed via Stripe, a PCI-DSS
                      Level 1 Compliant gateway
                    </p>
                  </div>

                  <div className="flex flex-col items-center">
                    <img
                      src="/ico.png"
                      alt="ICO"
                      className="w-32 object-contain mb-2"
                    />
                    <p className="text-xs text-gray-500 text-center">
                      ICO Registered : ZB891350
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-300 pt-8">
            <div className="text-center">
              <p className="text-gray-500 text-sm">
                © 2024 Karsaaz AI. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <AuthDrawer
        open={isAuthDrawerOpen}
        onOpenChange={(open) => {
          setIsAuthDrawerOpen(open);
          if (!open) {
            setProcessingPriceId(null);
          }
        }}
      />
    </>
  );
}

// FAQ Item Component
function FAQItem({
  question,
  answer,
  isOpen: initialOpen,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
}) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  return (
    <div
      className={`border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300 ${
        isOpen ? "bg-purple-50" : "bg-white"
      }`}
    >
      <button
        className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-gray-900 pr-8">
          {question}
        </span>
        <div
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300 ${
            isOpen
              ? "bg-purple-600 text-white rotate-45"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </div>
      </button>

      {isOpen && answer && (
        <div className="px-6 pb-6">
          <p className="text-gray-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}
