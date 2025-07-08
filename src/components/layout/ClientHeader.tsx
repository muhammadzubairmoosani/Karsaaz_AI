"use client";
import Header from "@/components/layout/Header";
import { usePathname } from "next/navigation";

export default function ClientHeader() {
  const pathname = usePathname();
  return pathname === "/" ? <Header /> : null;
}
