"use client";

import { ArrowRight, ArrowLeft } from "lucide-react";
import { Content, Language } from "@/lib/content";

interface HeroProps {
  content: Content["hero"];
  language: Language;
}

export function Hero({ content, language }: HeroProps) {
  const Arrow = language === "ar" ? ArrowLeft : ArrowRight;
  return (
    <div className="relative w-full h-[500px] bg-[#005f92] overflow-hidden text-white">
      {/* Real Product Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/product-rolls-colorful.jpeg"
          alt="EFCO carpet rolls"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#005f92]/90 via-[#005f92]/70 to-[#005f92]/40" />

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight uppercase tracking-wide">
            {content.title}
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl">
            {content.subtitle}
          </p>
          <a
            href="#"
            className="inline-flex items-center text-white font-semibold hover:text-blue-200 transition-colors group"
          >
            <span className="border-b-2 border-white group-hover:border-blue-200 pb-1">
              {content.cta}
            </span>
            <Arrow className="ml-2 rtl:mr-2 rtl:ml-0 w-5 h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Navigation Dots (Visual Only) */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2 rtl:space-x-reverse">
        <div className="w-3 h-3 rounded-full bg-white"></div>
        <div className="w-3 h-3 rounded-full bg-white/40 hover:bg-white/60 cursor-pointer"></div>
        <div className="w-3 h-3 rounded-full bg-white/40 hover:bg-white/60 cursor-pointer"></div>
        <div className="w-3 h-3 rounded-full bg-white/40 hover:bg-white/60 cursor-pointer"></div>
      </div>
    </div>
  );
}
