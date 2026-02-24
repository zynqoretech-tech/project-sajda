"use client";

import { Play } from "lucide-react";
import { Content } from "@/lib/content";

interface AboutSectionProps {
  content: Content["about"];
}

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <span className="text-[#0077b6] font-semibold tracking-wider uppercase text-sm mb-2 block">
              {content.title}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-relaxed">
              {content.description}
            </h2>
            <a
              href="#"
              className="inline-flex items-center text-[#0077b6] font-semibold hover:text-[#005f92] transition-colors"
            >
              {content.cta}
            </a>
          </div>

          {/* Video Placeholder */}
          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden group cursor-pointer shadow-lg">
            <img
              src="/images/product-herringbone-factory.jpeg"
              alt="EFCO carpet production facility"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                <Play
                  className="w-6 h-6 text-[#0077b6] ml-1"
                  fill="currentColor"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
