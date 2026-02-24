"use client";

import { ArrowRight, ArrowLeft } from "lucide-react";
import { Content, Language } from "@/lib/content";

interface ProductsGridProps {
  content: Content["products"];
  language: Language;
}

export function ProductsGrid({ content, language }: ProductsGridProps) {
  const Arrow = language === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          {content.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.items.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-64"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <div className="flex items-center text-white/0 group-hover:text-white/100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <span className="text-sm font-medium">View products</span>
                  <Arrow className="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
