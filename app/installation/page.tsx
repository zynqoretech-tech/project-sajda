"use client";

import { useLanguage } from "@/lib/language-context";

export default function InstallationPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const steps = [
    {
      id: 1,
      title: isArabic ? "التحضير" : "Preparation",
      description: isArabic
        ? "تحضير الأرضية والتأكد من نظافتها وجفافها وتسويتها بشكل صحيح"
        : "Prepare the floor by ensuring it is clean, dry, and properly leveled",
    },
    {
      id: 2,
      title: isArabic ? "القياس والتخطيط" : "Measurement & Planning",
      description: isArabic
        ? "قياس المساحة بدقة والتخطيط للتثبيت بشكل فعال"
        : "Measure the area accurately and plan the installation efficiently",
    },
    {
      id: 3,
      title: isArabic ? "التثبيت" : "Installation",
      description: isArabic
        ? "تثبيت الأرضيات باستخدام المواد واللصقات المناسبة"
        : "Install the flooring using appropriate materials and adhesives",
    },
    {
      id: 4,
      title: isArabic ? "الانتهاء" : "Finishing",
      description: isArabic
        ? "الانتهاء من التثبيت والتأكد من جودة العمل"
        : "Complete the installation and ensure quality workmanship",
    },
  ];

  const careItems = [
    {
      id: 1,
      title: isArabic ? "التنظيف اليومي" : "Daily Cleaning",
      description: isArabic
        ? "نظف الأرضية يوميًا بمكنسة ناعمة أو مكنسة كهربائية"
        : "Clean the floor daily with a soft broom or vacuum",
    },
    {
      id: 2,
      title: isArabic ? "التنظيف الأسبوعي" : "Weekly Cleaning",
      description: isArabic
        ? "استخدم ممسحة رطبة مع منظفات معتمدة"
        : "Use a damp mop with approved cleaning products",
    },
    {
      id: 3,
      title: isArabic ? "الحماية من الرطوبة" : "Moisture Protection",
      description: isArabic
        ? "تجنب ترطيب الأرضية بشكل زائد"
        : "Avoid excessive moisture on the floor",
    },
    {
      id: 4,
      title: isArabic ? "الصيانة الدورية" : "Regular Maintenance",
      description: isArabic
        ? "قم بصيانة دورية للحفاظ على الأرضية"
        : "Perform regular maintenance to preserve the floor",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Installation Section */}
        <div className="mb-20">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {isArabic ? "التركيب" : "Installation"}
          </h1>
          <p className="text-gray-600 mb-12 max-w-2xl">
            {isArabic
              ? "اتبع خطوات التركيب الصحيحة لضمان الحصول على أفضل النتائج"
              : "Follow proper installation steps to ensure the best results"}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div
                key={step.id}
                className="bg-gradient-to-br from-[#0077b6] to-[#005a8b] text-white rounded-lg p-8"
              >
                <div className="text-3xl font-bold mb-4">{step.id}</div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-blue-100 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Care Section */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {isArabic ? "العناية والصيانة" : "Care & Maintenance"}
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl">
            {isArabic
              ? "للحفاظ على أرضيتك لسنوات طويلة، اتبع هذه الإرشادات"
              : "To maintain your floor for years to come, follow these guidelines"}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {careItems.map((item) => (
              <div
                key={item.id}
                className="border-l-4 border-[#0077b6] pl-6 py-4"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
