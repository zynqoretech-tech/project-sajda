"use client";

import { Download } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function DownloadsPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const downloads = [
    {
      id: 1,
      title: isArabic ? "كتالوج المنتجات 2025" : "Product Catalog 2025",
      description: isArabic
        ? "دليل شامل لجميع منتجاتنا وخصائصها"
        : "Comprehensive guide of all our products and features",
      category: isArabic ? "الكتالوجات" : "Catalogs",
      fileSize: "12 MB",
      format: "PDF",
    },
    {
      id: 2,
      title: isArabic ? "دليل التركيب" : "Installation Guide",
      description: isArabic
        ? "تعليمات تفصيلية لتركيب الأرضيات"
        : "Detailed instructions for flooring installation",
      category: isArabic ? "الأدلة" : "Guides",
      fileSize: "5 MB",
      format: "PDF",
    },
    {
      id: 3,
      title: isArabic ? "دليل الألوان" : "Color Guide",
      description: isArabic
        ? "عرض شامل لجميع الألوان المتاحة"
        : "Comprehensive view of all available colors",
      category: isArabic ? "المراجع" : "References",
      fileSize: "8 MB",
      format: "PDF",
    },
    {
      id: 4,
      title: isArabic ? "مواصفات المنتجات" : "Product Specifications",
      description: isArabic
        ? "مواصفات تقنية مفصلة لكل منتج"
        : "Detailed technical specifications for each product",
      category: isArabic ? "المواصفات" : "Specifications",
      fileSize: "15 MB",
      format: "PDF",
    },
    {
      id: 5,
      title: isArabic ? "تقرير الاستدامة 2024" : "Sustainability Report 2024",
      description: isArabic
        ? "تقرير شامل عن التزامنا بالاستدامة"
        : "Comprehensive report on our sustainability commitment",
      category: isArabic ? "التقارير" : "Reports",
      fileSize: "10 MB",
      format: "PDF",
    },
    {
      id: 6,
      title: isArabic ? "قوائم الأسعار" : "Price Lists",
      description: isArabic
        ? "أسعار حالية وشروط خاصة"
        : "Current prices and special terms",
      category: isArabic ? "الأسعار" : "Pricing",
      fileSize: "3 MB",
      format: "PDF",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            {isArabic ? "التنزيلات" : "Downloads"}
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            {isArabic
              ? "حمّل جميع الأدلة والكتالوجات والمراجع الخاصة بمنتجاتنا"
              : "Download all guides, catalogs, and references for our products"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {downloads.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="inline-block bg-[#0077b6] text-white px-3 py-1 rounded-full text-sm font-medium">
                  {item.category}
                </span>
                <span className="text-gray-500 text-sm">{item.format}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4 flex-grow">
                {item.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-500">{item.fileSize}</span>
                <button className="flex items-center gap-2 bg-[#0077b6] text-white px-4 py-2 rounded hover:bg-[#005a8b] transition-colors">
                  <Download className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {isArabic ? "تحميل" : "Download"}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
