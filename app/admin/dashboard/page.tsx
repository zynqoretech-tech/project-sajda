"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
  Package,
  Users,
  FileText,
  Download,
  TrendingUp,
  Calendar,
  Eye,
  ShoppingCart,
} from "lucide-react";

export default function AdminDashboard() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    products: 0,
    pages: 0,
    users: 0,
    downloads: 0,
  });
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/admin/login");
        return;
      }

      const isAdmin =
        user.user_metadata?.is_admin || user.user_metadata?.role === "admin";
      if (!isAdmin) {
        router.push("/admin/login");
        return;
      }

      fetchStats();
    };

    checkAuth();
  }, []);

  const fetchStats = async () => {
    try {
      const [products, pages, users, downloads] = await Promise.all([
        supabase.from("products").select("id", { count: "exact" }),
        supabase.from("pages").select("id", { count: "exact" }),
        supabase.from("admin_users").select("id", { count: "exact" }),
        supabase.from("downloads").select("id", { count: "exact" }),
      ]);

      setStats({
        products: products.count || 0,
        pages: pages.count || 0,
        users: users.count || 0,
        downloads: downloads.count || 0,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  const content = {
    en: {
      welcome: "Welcome to Admin Dashboard",
      overview: "Dashboard Overview",
      totalProducts: "Total Products",
      totalPages: "Total Pages",
      totalUsers: "Total Users",
      totalDownloads: "Total Downloads",
      recentActivity: "Recent Activity",
      statistics: "Statistics",
      noData: "No data available",
      views: "Views",
      thisMonth: "This Month",
      manageProducts: "Manage Products",
      managePages: "Manage Pages",
      manageUsers: "Manage Users",
      manageDownloads: "Manage Downloads",
    },
    ar: {
      welcome: "مرحبا بك في لوحة التحكم",
      overview: "نظرة عامة",
      totalProducts: "إجمالي المنتجات",
      totalPages: "إجمالي الصفحات",
      totalUsers: "إجمالي المستخدمين",
      totalDownloads: "إجمالي التنزيلات",
      recentActivity: "النشاط الأخير",
      statistics: "الإحصائيات",
      noData: "لا توجد بيانات",
      views: "المشاهدات",
      thisMonth: "هذا الشهر",
      manageProducts: "إدارة المنتجات",
      managePages: "إدارة الصفحات",
      manageUsers: "إدارة المستخدمين",
      manageDownloads: "إدارة التنزيلات",
    },
  };

  const t = content[language];

  const statCards = [
    {
      icon: Package,
      label: t.totalProducts,
      value: stats.products,
      color: "bg-blue-50 text-blue-600",
      link: "/admin/products",
    },
    {
      icon: FileText,
      label: t.totalPages,
      value: stats.pages,
      color: "bg-green-50 text-green-600",
      link: "/admin/pages",
    },
    {
      icon: Users,
      label: t.totalUsers,
      value: stats.users,
      color: "bg-purple-50 text-purple-600",
      link: "/admin/users",
    },
    {
      icon: Download,
      label: t.totalDownloads,
      value: stats.downloads,
      color: "bg-orange-50 text-orange-600",
      link: "/admin/downloads",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0077b6]"></div>
      </div>
    );
  }

  return (
    <div className={`space-y-8 ${language === "ar" ? "rtl" : "ltr"}`}>
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{t.welcome}</h1>
        <p className="text-gray-600 mt-2">{t.overview}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <a
              key={index}
              href={card.link}
              className={`${card.color} p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer border border-gray-200`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{card.label}</p>
                  <p className="text-3xl font-bold mt-2">{card.value}</p>
                </div>
                <Icon className="w-12 h-12 opacity-20" />
              </div>
            </a>
          );
        })}
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Placeholder */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">{t.statistics}</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
                {t.thisMonth}
              </button>
            </div>
          </div>
          <div className="h-80 bg-gray-50 rounded flex items-center justify-center">
            <div className="text-center text-gray-400">
              <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>{t.noData}</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">{t.recentActivity}</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Eye className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{t.views}</p>
                <p className="text-xs text-gray-500">{t.thisMonth}</p>
              </div>
              <span className="text-lg font-bold text-gray-900">1.2K</span>
            </div>

            <div className="flex items-center gap-3 pb-4 border-b">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{t.totalDownloads}</p>
                <p className="text-xs text-gray-500">{t.thisMonth}</p>
              </div>
              <span className="text-lg font-bold text-gray-900">340</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{t.totalUsers}</p>
                <p className="text-xs text-gray-500">{t.thisMonth}</p>
              </div>
              <span className="text-lg font-bold text-gray-900">28</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
