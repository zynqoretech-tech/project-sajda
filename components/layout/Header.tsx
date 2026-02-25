"use client";

import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/language-context";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, currentContent } = useLanguage();
  const content = currentContent.header;

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const mainNavItems = [
    { label: content.products, path: "/products" },
    { label: content.segments, path: "/sectors" },
    { label: content.inspiration, path: "/inspiration" },
    { label: content.sustainability, path: "/sustainability" },
    { label: content.installation, path: "/installation" },
    { label: content.downloads, path: "/downloads" },
    { label: content.finder, path: "/finder" },
  ];

  const topNavItems = [
    { label: content.about, path: "/about" },
    { label: content.contact, path: "/contact" },
    { label: content.visualizer, path: "#" },
  ];

  const isActive = (path: string) => {
    if (path === "#" || path === "/") return pathname === path;
    return pathname.startsWith(path);
  };

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Top Utility Bar */}
      <div className="bg-gray-50 border-b border-gray-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-end space-x-6 rtl:space-x-reverse text-xs font-medium text-gray-600">
          {topNavItems.map((item) => (
            <Link
              key={item.label}
              href={item.path}
              className={`hover:text-[#0077b6] transition-colors ${
                isActive(item.path) ? "text-[#0077b6] font-bold" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={toggleLanguage}
            className="flex items-center hover:text-[#0077b6] transition-colors ml-4 rtl:mr-4"
          >
            <Globe className="w-3 h-3 mr-1 rtl:ml-1" />
            {language === "en" ? "العربية" : "English"}
          </button>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center">
            <img
              src="/efco-logo.jpeg"
              alt="Egyptian Fibers Company - EFCO"
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8 rtl:space-x-reverse">
            {mainNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.path}
                className={`text-sm font-medium transition-colors py-2 border-b-2 ${
                  isActive(item.path)
                    ? "text-[#0077b6] border-[#0077b6]"
                    : "text-gray-700 border-transparent hover:text-[#0077b6] hover:border-[#0077b6]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={toggleLanguage}
              className="p-2 text-gray-600 hover:text-[#0077b6] mr-2 rtl:ml-2"
            >
              <span className="font-bold text-xs">
                {language === "en" ? "AR" : "EN"}
              </span>
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-[#0077b6] hover:bg-gray-100"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[...mainNavItems, ...topNavItems].map((item) => (
              <Link
                key={item.label}
                href={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium hover:text-[#0077b6] hover:bg-gray-50 ${
                  isActive(item.path)
                    ? "text-[#0077b6] bg-gray-50"
                    : "text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
