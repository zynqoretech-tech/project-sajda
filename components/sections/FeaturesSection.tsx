"use client";

import {
  ArrowRight,
  Leaf,
  Palette,
  Monitor,
  Download,
  Calendar,
} from "lucide-react";
import { Content, Language } from "@/lib/content";

interface FeaturesSectionProps {
  content: Content["features"];
  language: Language;
}

export function FeaturesSection({ content, language }: FeaturesSectionProps) {
  const features = [
    {
      title: content.sustainability,
      icon: Leaf,
      color: "bg-green-50 text-green-600",
      image: "/images/product-herringbone-factory.jpeg",
    },
    {
      title: content.euroshop,
      icon: Calendar,
      color: "bg-blue-50 text-blue-600",
      image: "/images/product-rolls-colorful.jpeg",
    },
    {
      title: content.visualizer,
      icon: Monitor,
      color: "bg-purple-50 text-purple-600",
      image: "/images/product-oriental-carpet-red.jpeg",
    },
    {
      title: content.portfolio,
      icon: Download,
      color: "bg-orange-50 text-orange-600",
      image: "/images/product-carpet-greek-key.jpeg",
    },
    {
      title: content.furniture,
      icon: Palette,
      color: "bg-pink-50 text-pink-600",
      image: "/images/product-oriental-carpet-beige.jpeg",
    },
    {
      title: content.fastFlooring,
      icon: ArrowRight,
      color: "bg-gray-50 text-gray-600",
      image: "/images/product-entrance-mat.jpeg",
    },
    {
      title: content.colourFinder,
      icon: Palette,
      color: "bg-yellow-50 text-yellow-600",
      image: "/images/product-ribbed-texture.jpeg",
    },
    {
      title: content.archIdea,
      icon: ArrowRight,
      color: "bg-indigo-50 text-indigo-600",
      image: "/images/product-herringbone-closeup.jpeg",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group flex flex-col bg-white rounded-lg border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <h3 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-[#0077b6] transition-colors">
                  {feature.title}
                </h3>
                <div className="flex justify-end">
                  <div
                    className={`p-2 rounded-full ${feature.color} group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
