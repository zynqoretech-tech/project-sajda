"use client";

import { ArrowRight, ArrowLeft, Ruler, Hammer, Briefcase } from "lucide-react";
import { Content, Language } from "@/lib/content";

interface RolesSectionProps {
  content: Content["roles"];
  language: Language;
}

export function RolesSection({ content, language }: RolesSectionProps) {
  const Arrow = language === "ar" ? ArrowLeft : ArrowRight;
  const roles = [
    { title: content.architect, icon: Ruler, color: "bg-[#0077b6]" },
    { title: content.installer, icon: Hammer, color: "bg-[#00a8e8]" },
    { title: content.manager, icon: Briefcase, color: "bg-[#005f92]" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roles.map((role, index) => (
            <a
              key={index}
              href="#"
              className="group relative overflow-hidden bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 flex flex-col items-center text-center"
            >
              <div
                className={`w-16 h-16 rounded-full ${role.color} text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <role.icon className="w-8 h-8" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {role.title}
              </h3>

              <p className="text-[#0077b6] font-medium flex items-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                {content.cta}
                <Arrow className="w-4 h-4 ml-2 rtl:mr-2 rtl:ml-0" />
              </p>

              <div className={`absolute top-0 left-0 w-full h-1 ${role.color}`} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
