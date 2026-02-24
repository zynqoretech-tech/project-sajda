"use client";

import { Leaf, Recycle, Wind, Droplets } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function SustainabilityPage() {
  const { currentContent: content } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative h-[400px] bg-[#2d6a4f] text-white flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/images/product-ribbed-texture.jpeg"
            alt="EFCO sustainable carpet texture"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {content.header.sustainability}
          </h1>
          <p className="text-xl text-green-100">
            Creating better environments starts with sustainable choices.
          </p>
        </div>
      </div>

      {/* Mission */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Our Commitment to the Planet
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          {"At Forbo Flooring Systems, sustainability is not just a buzzword\u2014it\u2019s at the core of everything we do. From sourcing renewable raw materials to using 100% green electricity in our production facilities, we are dedicated to reducing our environmental footprint while delivering high-quality flooring solutions."}
        </p>
      </div>

      {/* Initiatives Grid */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Leaf,
                title: "Raw Materials",
                desc: "We prioritize natural, renewable, and recycled raw materials in our products.",
              },
              {
                icon: Recycle,
                title: "Circular Economy",
                desc: "Our Back to the Floor program collects installation waste for recycling.",
              },
              {
                icon: Wind,
                title: "Green Energy",
                desc: "Our manufacturing sites run on 100% renewable electricity.",
              },
              {
                icon: Droplets,
                title: "Water Efficiency",
                desc: "Closed-loop cooling systems minimize water consumption in production.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-green-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between bg-[#005f92] rounded-2xl p-12 text-white">
          <div className="mb-8 md:mb-0 md:mr-8">
            <h2 className="text-3xl font-bold mb-4">
              Certified Sustainability
            </h2>
            <p className="text-blue-100 max-w-xl">
              Our products meet the highest international environmental
              standards and contribute to LEED, BREEAM, and WELL building
              certifications.
            </p>
          </div>
          <div className="flex space-x-6 rtl:space-x-reverse">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center font-bold text-xs">
              LEED
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center font-bold text-xs">
              BREEAM
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center font-bold text-xs">
              ISO 14001
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
