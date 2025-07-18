"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/store/authStore";
import AuthDrawer from "@/components/auth/AuthDrawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthDrawerOpen, setIsAuthDrawerOpen] = useState(false);
  const { user, isAuthenticated, logout, initializeAuth } = useAuth();

  // Debug logging for auth state changes
  useEffect(() => {
    console.log("🔍 Header auth state changed:", {
      isAuthenticated,
      user,
      isAuthDrawerOpen,
    });
  }, [isAuthenticated, user, isAuthDrawerOpen]);

  // Initialize auth on component mount
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Features", href: "#features" },
    { name: "Contact", href: "#contact" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ];

  // Smooth scroll function
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const yOffset = -80; // Adjust this value as needed
      const y =
        targetElement.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }

    // Close mobile menu if open
    setIsMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {/* <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-0 top-10 sticky z-50"> */}
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-0 top-10 sticky z-50">
        {/* <div className=" bg-white/20 border-white px-6 py-4 bg-gradient-to-br from-white/25 to-purple-300/10 rounded-2xl shadow-[0px_0px_20px_0px_rgba(220,204,246,1.00)] shadow-[0px_2px_20px_0px_rgba(188,192,204,0.25)]  outline-[1.50px] outline-offset-[-0.75px] outline-white/60 backdrop-blur-md"> */}
        <div className="px-6 py-4 bg-gradient-to-br from-white/25 to-purple-300/10 rounded-2xl shadow-[0px_0px_20px_0px_rgba(220,204,246,1.00),0px_2px_20px_0px_rgba(188,192,204,0.25)] outline-[1.50px] outline-offset-[-0.75px] outline-white/60 backdrop-blur-md">
          <div className="flex items-center justify-between h-10 lg:h-14">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/logo.png"
                alt="Karsaaz.AI Logo"
                width={120}
                height={40}
                className="h-10 lg:h-13 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            {/* <nav className="hidden md:flex items-center space-x-8"> */}
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200 cursor-pointer"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Account Section */}
            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="bg-gradient-to-br from-[#a084fa] to-[#7c47ff] hover:from-[#7c47ff] hover:to-[#a084fa] text-white  rounded-3xl  text-sm font-bold shadow-sm transition-all duration-200"
                    >
                      <User className="h-4 w-4" />
                      <span className="font-medium">
                        {`${user.first_name ?? ""} ${
                          user.last_name ?? ""
                        }`.trim()}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    {/* <DropdownMenuItem>
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem> */}
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sign Out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={() => setIsAuthDrawerOpen(true)}
                  className="bg-gradient-to-br from-[#a084fa] to-[#7c47ff] hover:from-[#7c47ff] hover:to-[#a084fa] text-white  rounded-3xl  text-sm font-bold shadow-sm transition-all duration-200"
                >
                  Account
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 border-t">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                    className="block px-3 py-2 text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200 cursor-pointer"
                  >
                    {item.name}
                  </a>
                ))}
                <div className="pt-3 border-t border-gray-200">
                  {isAuthenticated && user ? (
                    <div className="space-y-2">
                      <div className="px-3 py-2 text-sm text-gray-600">
                        Welcome,{" "}
                        {`${user.first_name ?? ""} ${
                          user.last_name ?? ""
                        }`.trim()}
                      </div>

                      <Button
                        onClick={handleLogout}
                        variant="outline"
                        className="w-full"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                      </Button>
                    </div>
                  ) : (
                    <Button
                      onClick={() => {
                        setIsAuthDrawerOpen(true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-2 font-medium"
                    >
                      Account
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Auth Drawer */}
      <AuthDrawer open={isAuthDrawerOpen} onOpenChange={setIsAuthDrawerOpen} />
    </>
  );
};

export default Header;
