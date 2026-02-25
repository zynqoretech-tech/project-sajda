"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  X,
  BarChart3,
  Package,
  FileText,
  Users,
  Download,
  Settings,
  LogOut,
  Home,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  const content = {
    en: {
      dashboard: "Dashboard",
      products: "Products",
      pages: "Pages",
      users: "Users",
      admins: "Admin Users",
      downloads: "Downloads",
      settings: "Settings",
      analytics: "Analytics",
      logout: "Logout",
      language: "العربية",
      goToWebsite: "Go to Website",
    },
    ar: {
      dashboard: "لوحة التحكم",
      products: "المنتجات",
      pages: "الصفحات",
      users: "المستخدمون",
      admins: "مستخدمو الإدارة",
      downloads: "التنزيلات",
      settings: "الإعدادات",
      analytics: "التحليلات",
      logout: "تسجيل الخروج",
      language: "English",
      goToWebsite: "العودة إلى الموقع",
    },
  };

  const t = content[language];

  const menuItems = [
    { icon: BarChart3, label: t.dashboard, path: "/admin/dashboard" },
    { icon: Package, label: t.products, path: "/admin/products" },
    { icon: FileText, label: t.pages, path: "/admin/pages" },
    { icon: Users, label: t.admins, path: "/admin/admins" },
    { icon: Users, label: t.users, path: "/admin/users" },
    { icon: Download, label: t.downloads, path: "/admin/downloads" },
    { icon: Settings, label: t.settings, path: "/admin/settings" },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const isActive = (path: string) => pathname === path;

  return (
    <div className={`flex h-screen bg-gray-100 ${language === "ar" ? "rtl" : "ltr"}`}>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative w-64 h-screen bg-[#005f92] text-white transform transition-transform duration-300 z-50 lg:z-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-[#0077b6]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0077b6] rounded-lg flex items-center justify-center font-bold text-lg">
              S
            </div>
            <div>
              <h1 className="font-bold text-lg">Sajda</h1>
              <p className="text-xs text-blue-200">Admin</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  active
                    ? "bg-[#0077b6] text-white"
                    : "text-blue-100 hover:bg-[#0077b6] hover:bg-opacity-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-[#0077b6] space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2 text-blue-100 hover:bg-[#0077b6] hover:bg-opacity-50 rounded-lg transition-colors text-sm"
          >
            <Home className="w-4 h-4" />
            <span>{t.goToWebsite}</span>
          </Link>
          <button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="w-full text-left px-4 py-2 text-blue-100 hover:bg-[#0077b6] hover:bg-opacity-50 rounded-lg transition-colors text-sm"
          >
            {t.language}
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-red-300 hover:bg-red-600 hover:bg-opacity-20 rounded-lg transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-gray-600 hover:text-gray-900"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="flex-1" />
          <div className="text-sm text-gray-600">
            Admin Panel | {language === "en" ? "English" : "العربية"}
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
