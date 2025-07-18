"use client";
import React from "react";
import Image from "next/image";

const DownloadAppSection = () => {
  return (
    <section className="pb-20 pt-20 lg:pt-56">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative ">
          <div className="relative  rounded-[30px] min-h-[300px] lg:min-h-[393px]">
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
                  <h2 className="text-white text-3xl font-semibold  leading-10 mb-8">
                    Download Your AI. Do it Your Way
                  </h2>

                  <p className="text-white text-lg font-normal  leading-loose mb-12">
                    Chat, create, convert, and analyze — all in one powerful AI
                    app. Karsaaz AI supports multiple languages offering smart
                    tools for health, legal, business, and more. It&apos;s
                    voice-enabled, scam-protected, and locally built for your
                    everyday needs.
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
  );
};

export default DownloadAppSection;
