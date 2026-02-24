"use client";

import { useLanguage } from "@/lib/language-context";

export default function SectorsPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const sectors = [
    {
      id: 1,
      title: isArabic ? "القطاع السكني" : "Residential",
      description: isArabic
        ? "حلول أرضيات متميزة للمنازل والشقق السكنية"
        : "Premium flooring solutions for homes and residential apartments",
      icon: "🏠",
    },
    {
      id: 2,
      title: isArabic ? "القطاع التجاري" : "Commercial",
      description: isArabic
        ? "أرضيات متينة وعملية للمكاتب والمتاجر"
        : "Durable and practical flooring for offices and retail spaces",
      icon: "🏢",
    },
    {
      id: 3,
      title: isArabic ? "القطاع الفندقي" : "Hospitality",
      description: isArabic
        ? "أرضيات فاخرة للفنادق والمطاعم"
        : "Luxurious flooring solutions for hotels and restaurants",
      icon: "🛎️",
    },
    {
      id: 4,
      title: isArabic ? "القطاع الصحي" : "Healthcare",
      description: isArabic
        ? "أرضيات معقمة وآمنة للمستشفيات والعيادات"
        : "Hygienic and safe flooring for hospitals and clinics",
      icon: "🏥",
    },
    {
      id: 5,
      title: isArabic ? "التعليم" : "Education",
      description: isArabic
        ? "أرضيات آمنة وسهلة الصيانة للمدارس والجامعات"
        : "Safe and easy-to-maintain flooring for schools and universities",
      icon: "🎓",
    },
    {
      id: 6,
      title: isArabic ? "الرياضة والترفيه" : "Sports & Recreation",
      description: isArabic
        ? "أرضيات متخصصة للملاعب والمراكز الرياضية"
        : "Specialized flooring for sports facilities and recreation centers",
      icon: "⚽",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            {isArabic ? "القطاعات" : "Our Sectors"}
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto">
            {isArabic
              ? "نقدم حلول أرضيات متخصصة لجميع القطاعات والاستخدامات"
              : "We provide specialized flooring solutions for all sectors and applications"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector) => (
            <div
              key={sector.id}
              className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{sector.icon}</div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                {sector.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">{sector.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
