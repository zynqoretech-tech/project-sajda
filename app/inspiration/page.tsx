"use client";

import { useLanguage } from "@/lib/language-context";

export default function InspirationPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const inspirations = [
    {
      id: 1,
      title: isArabic ? "ألوان عصرية" : "Modern Colors",
      category: isArabic ? "الألوان" : "Colors",
      image: "/images/inspiration-modern.jpeg",
      description: isArabic
        ? "استكشف أحدث الألوان والتصاميم العصرية"
        : "Discover the latest modern colors and designs",
    },
    {
      id: 2,
      title: isArabic ? "تصاميم كلاسيكية" : "Classic Designs",
      category: isArabic ? "الأنماط" : "Patterns",
      image: "/images/inspiration-classic.jpeg",
      description: isArabic
        ? "تصاميم كلاسيكية خالدة وأنيقة"
        : "Timeless and elegant classic designs",
    },
    {
      id: 3,
      title: isArabic ? "أنماط طبيعية" : "Natural Patterns",
      category: isArabic ? "الطبيعة" : "Nature",
      image: "/images/inspiration-natural.jpeg",
      description: isArabic
        ? "استوحي من جمال الطبيعة"
        : "Get inspired by the beauty of nature",
    },
    {
      id: 4,
      title: isArabic ? "التصاميم الهندسية" : "Geometric Designs",
      category: isArabic ? "الأشكال الهندسية" : "Geometry",
      image: "/images/inspiration-geometric.jpeg",
      description: isArabic
        ? "أشكال هندسية جريئة وعصرية"
        : "Bold and contemporary geometric shapes",
    },
    {
      id: 5,
      title: isArabic ? "الملمس والعمق" : "Texture & Depth",
      category: isArabic ? "الملمس" : "Texture",
      image: "/images/inspiration-texture.jpeg",
      description: isArabic
        ? "أضف عمق وملمس إلى مساحتك"
        : "Add depth and texture to your space",
    },
    {
      id: 6,
      title: isArabic ? "التصاميم الحديثة" : "Contemporary",
      category: isArabic ? "المعاصر" : "Modern",
      image: "/images/inspiration-contemporary.jpeg",
      description: isArabic
        ? "أحدث الاتجاهات المعاصرة"
        : "The latest contemporary trends",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            {isArabic ? "الإلهام والمراجع" : "Inspiration & References"}
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            {isArabic
              ? "ابحث عن الإلهام لتصميم مساحتك من خلال مجموعة من الألوان والتصاميم والأنماط"
              : "Find inspiration for your space design through our collection of colors, designs, and patterns"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {inspirations.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="relative h-64 bg-gray-200 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.backgroundColor = "#e5e7eb";
                  }}
                />
              </div>
              <div className="p-6 bg-white">
                <p className="text-sm text-[#0077b6] font-medium mb-2">
                  {item.category}
                </p>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
