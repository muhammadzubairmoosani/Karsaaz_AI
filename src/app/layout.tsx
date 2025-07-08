import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import ClientHeader from "@/components/layout/ClientHeader";

const dmSans = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Karsaaz.AI - AI-Powered Business Solutions",
  description:
    "Transform your business with cutting-edge AI technology. Get AI-powered reports, analytics, and insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={dmSans.className}>
        <ClientHeader />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
