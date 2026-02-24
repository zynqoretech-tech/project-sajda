"use client";

import { Users, Award, History, Globe } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function AboutPage() {
  const { currentContent: content } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative py-20 bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="/images/product-rolls-colorful.jpeg"
            alt="EFCO carpet rolls production"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {content.about.title}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {content.about.description}
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: History, label: "Years Experience", value: "150+" },
              { icon: Globe, label: "Countries", value: "35+" },
              { icon: Users, label: "Employees", value: "3,000+" },
              { icon: Award, label: "Awards", value: "50+" },
            ].map((stat, index) => (
              <div key={index} className="p-6 bg-white rounded-lg shadow-sm">
                <stat.icon className="w-8 h-8 text-[#0077b6] mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {"Our History & Heritage"}
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Since our founding, Forbo Flooring Systems has been at the
                forefront of the flooring industry. What started as a small
                linoleum factory has grown into a global leader in commercial
                floor coverings.
              </p>
              <p>
                We control the entire supply chain, from raw material sourcing
                to the final product installation support. This vertical
                integration ensures the highest quality standards and allows us
                to innovate rapidly in response to market needs.
              </p>
              <p>
                Our commitment to design and functionality has made us the
                preferred partner for architects and designers worldwide.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/product-herringbone-factory.jpeg"
              alt="EFCO factory production"
              className="rounded-lg shadow-md w-full h-64 object-cover mt-8"
            />
            <img
              src="/images/product-oriental-carpet-beige.jpeg"
              alt="EFCO oriental carpet"
              className="rounded-lg shadow-md w-full h-64 object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-[#005f92] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Sustainability",
                desc: "Committed to creating a better environment through eco-friendly manufacturing.",
              },
              {
                title: "Innovation",
                desc: "Constantly pushing boundaries in design and functionality.",
              },
              {
                title: "Quality",
                desc: "Uncompromising standards in every square meter we produce.",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white/10 p-8 rounded-lg backdrop-blur-sm border border-white/20"
              >
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-blue-100">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
