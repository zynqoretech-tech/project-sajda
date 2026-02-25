"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function FinderPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [selectedFilters, setSelectedFilters] = useState({
    type: "",
    color: "",
    usage: "",
    price: "",
  });

  const productTypes = isArabic
    ? [
        "السجاد",
        "المشمع",
        "بلاط الفينيل",
        "أرضيات المداخل",
        "السجاد الشرقي",
      ]
    : ["Carpets", "Linoleum", "Vinyl Tiles", "Entrance Flooring", "Oriental Carpets"];

  const colors = isArabic
    ? ["أحمر", "أزرق", "بني", "رمادي", "أبيض", "أسود"]
    : ["Red", "Blue", "Brown", "Gray", "White", "Black"];

  const usages = isArabic
    ? ["منزلي", "تجاري", "فندقي", "صحي", "رياضي"]
    : ["Residential", "Commercial", "Hospitality", "Healthcare", "Sports"];

  const priceRanges = isArabic
    ? [
        "أقل من 500 جنيه",
        "500 - 1000 جنيه",
        "1000 - 2000 جنيه",
        "أكثر من 2000 جنيه",
      ]
    : [
        "Under $50",
        "$50 - $100",
        "$100 - $200",
        "Over $200",
      ];

  const FilterSection = ({
    title,
    options,
    filterKey,
  }: {
    title: string;
    options: string[];
    filterKey: "type" | "color" | "usage" | "price";
  }) => (
    <div className="mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {options.map((option) => (
          <label key={option} className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-[#0077b6] rounded focus:ring-2 focus:ring-[#0077b6]"
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedFilters((prev) => ({
                    ...prev,
                    [filterKey]: option,
                  }));
                } else {
                  setSelectedFilters((prev) => ({
                    ...prev,
                    [filterKey]: "",
                  }));
                }
              }}
              checked={selectedFilters[filterKey] === option}
            />
            <span className="ml-3 rtl:mr-3 text-gray-700">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            {isArabic ? "الباحث عن المنتجات" : "Product Finder"}
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            {isArabic
              ? "ابحث عن المنتج المثالي باستخدام معاييرنا"
              : "Find the perfect product using our criteria"}
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400 rtl:left-auto rtl:right-4" />
            <input
              type="text"
              placeholder={
                isArabic
                  ? "ابحث عن منتج..."
                  : "Search for a product..."
              }
              className="w-full pl-12 rtl:pl-4 rtl:pr-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6] focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 rounded-lg sticky top-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isArabic ? "المرشحات" : "Filters"}
              </h2>

              <FilterSection
                title={isArabic ? "نوع المنتج" : "Product Type"}
                options={productTypes}
                filterKey="type"
              />

              <FilterSection
                title={isArabic ? "اللون" : "Color"}
                options={colors}
                filterKey="color"
              />

              <FilterSection
                title={isArabic ? "الاستخدام" : "Usage"}
                options={usages}
                filterKey="usage"
              />

              <FilterSection
                title={isArabic ? "نطاق السعر" : "Price Range"}
                options={priceRanges}
                filterKey="price"
              />
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {isArabic ? "النتائج" : "Results"}
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                {isArabic
                  ? "عرض 12 نتيجة"
                  : "Showing 12 results"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                <div
                  key={item}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="h-48 bg-gray-200"></div>
                  <div className="p-4">
                    <h4 className="font-bold text-gray-900 mb-2">
                      {isArabic ? `المنتج ${item}` : `Product ${item}`}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4">
                      {isArabic
                        ? "وصف قصير للمنتج"
                        : "Brief product description"}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#0077b6]">
                        {isArabic ? "500 - 1500 جنيه" : "$50 - $150"}
                      </span>
                      <button className="bg-[#0077b6] text-white px-4 py-2 rounded hover:bg-[#005a8b] transition-colors text-sm">
                        {isArabic ? "عرض التفاصيل" : "View Details"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
