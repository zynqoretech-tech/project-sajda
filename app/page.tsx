"use client";

import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProductsGrid } from "@/components/sections/ProductsGrid";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { RolesSection } from "@/components/sections/RolesSection";
import { useLanguage } from "@/lib/language-context";

export default function HomePage() {
  const { language, currentContent } = useLanguage();

  return (
    <main>
      <Hero content={currentContent.hero} language={language} />
      <AboutSection content={currentContent.about} />
      <ProductsGrid content={currentContent.products} language={language} />
      <FeaturesSection content={currentContent.features} language={language} />
      <RolesSection content={currentContent.roles} language={language} />
    </main>
  );
}
