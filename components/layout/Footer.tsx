"use client";

import {
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  MapPin,
  Phone,
  Globe,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { currentContent } = useLanguage();
  const content = currentContent.footer;

  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <img
              src="/efco-logo.jpeg"
              alt="Egyptian Fibers Company - EFCO"
              className="h-16 w-auto object-contain mb-6"
            />
            <div className="space-y-4 text-gray-600 text-sm">
              <p className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 rtl:ml-3 flex-shrink-0 text-gray-400" />
                {content.address}
              </p>
              <p className="flex items-center">
                <Phone className="w-5 h-5 mr-3 rtl:ml-3 flex-shrink-0 text-gray-400" />
                {content.phone}
              </p>
              <a
                href="#"
                className="flex items-center text-[#0077b6] hover:underline"
              >
                <Globe className="w-5 h-5 mr-3 rtl:ml-3 flex-shrink-0" />
                {content.sales}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  Segments
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  {"Inspiration & References"}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  Downloads
                </a>
              </li>
            </ul>
          </div>

          {/* Forbo Websites */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">
              Forbo Websites
            </h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  Forbo Group
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  Forbo Flooring Systems
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  Forbo Movement Systems
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0077b6] transition-colors">
                  All Countries
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Tagline */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Follow Us</h4>
            <div className="flex space-x-4 rtl:space-x-reverse mb-8">
              <a
                href="#"
                className="p-2 bg-gray-100 rounded-full hover:bg-[#0077b6] hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-100 rounded-full hover:bg-[#0077b6] hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-100 rounded-full hover:bg-[#0077b6] hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-100 rounded-full hover:bg-[#0077b6] hover:text-white transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">
              {content.tagline}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>
            {"© "}{new Date().getFullYear()}{" Egyptian Fibers Company (EFCO) - Member of Oriental Weavers Group. All rights reserved."}
          </p>
          <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-900">
              Terms of Service
            </a>
            <a href="#" className="hover:text-gray-900">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
