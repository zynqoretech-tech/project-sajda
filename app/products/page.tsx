"use client";

import { useState } from "react";
import { Filter, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function ProductsPage() {
  const { language, currentContent: content } = useLanguage();
  const isArabic = language === "ar";
  const [activeCategory, setActiveCategory] = useState<string>(isArabic ? "الكل" : "All");
  const Arrow = language === "ar" ? ArrowLeft : ArrowRight;

  const categoriesEn = [
    "All",
    "Linoleum",
    "Vinyl",
    "LVT",
    "Carpet Tiles",
    "Entrance",
  ];

  const categoriesAr = [
    "الكل",
    "المشمع",
    "الفينيل",
    "بلاط الفينيل الفاخر",
    "بلاط السجاد",
    "أرضيات المداخل",
  ];

  const categories = isArabic ? categoriesAr : categoriesEn;

  const products = [
    ...content.products.items,
    {
      title: isArabic ? "سجاد بملمس محبب" : "Ribbed Texture Carpet",
      image: "/images/product-ribbed-texture.jpeg",
      category: isArabic ? "بلاط السجاد" : "Carpet Tiles",
      description: isArabic
        ? "حل أرضيات عالي الأداء مناسب للتطبيقات التجارية والسكنية"
        : "High-performance flooring solution suitable for commercial and residential applications",
    },
    {
      title: isArabic ? "نمط متعرج" : "Herringbone Pattern",
      image: "/images/product-herringbone-closeup.jpeg",
      category: isArabic ? "بلاط السجاد" : "Carpet Tiles",
      description: isArabic
        ? "حل أرضيات عالي الأداء مناسب للتطبيقات التجارية والسكنية"
        : "High-performance flooring solution suitable for commercial and residential applications",
    },
    {
      title: isArabic ? "حدود مفتاح يوناني" : "Greek Key Border",
      image: "/images/product-carpet-greek-key.jpeg",
      category: isArabic ? "بلاط السجاد" : "Carpet Tiles",
      description: isArabic
        ? "حل أرضيات عالي الأداء مناسب للتطبيقات التجارية والسكنية"
        : "High-performance flooring solution suitable for commercial and residential applications",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-[#005f92] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">{content.products.title}</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            {isArabic
              ? "اكتشف نطاقنا الشامل من حلول الأرضيات عالية الجودة المصممة لكل بيئة"
              : "Discover our comprehensive range of high-quality flooring solutions designed for every environment."}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 rtl:space-x-reverse overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            <Filter className="w-5 h-5 text-gray-500 mr-2 rtl:ml-2 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  activeCategory === category
                    ? "bg-[#0077b6] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-500">
            {isArabic ? `عرض ${products.length} نتائج` : `Showing ${products.length} results`}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.backgroundColor = "#e5e7eb";
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0077b6] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center text-[#0077b6] font-medium">
                  <span>{isArabic ? "عرض التفاصيل" : "View details"}</span>
                  <Arrow className="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0 transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
