"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
  Save,
  AlertCircle,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Globe,
} from "lucide-react";

export default function SettingsPage() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const [settings, setSettings] = useState({
    company_name_en: "Sajda Flooring",
    company_name_ar: "سجادة الأرضيات",
    company_email: "info@sajda.com",
    company_phone: "+966 XX XXX XXXX",
    company_address_en: "Riyadh, Saudi Arabia",
    company_address_ar: "الرياض، المملكة العربية السعودية",
    website_url: "https://sajda.com",
    support_email: "support@sajda.com",
    maintenance_mode: false,
  });

  const content = {
    en: {
      title: "Settings",
      general: "General Settings",
      company: "Company Information",
      contact: "Contact Information",
      system: "System Settings",
      save: "Save Changes",
      saving: "Saving...",
      success: "Settings saved successfully!",
      error: "Error saving settings",
      companyNameEn: "Company Name (English)",
      companyNameAr: "Company Name (Arabic)",
      companyEmail: "Company Email",
      companyPhone: "Company Phone",
      addressEn: "Address (English)",
      addressAr: "Address (Arabic)",
      websiteUrl: "Website URL",
      supportEmail: "Support Email",
      maintenanceMode: "Maintenance Mode",
      maintenanceModeDesc: "Disable website access for maintenance",
    },
    ar: {
      title: "الإعدادات",
      general: "الإعدادات العامة",
      company: "معلومات الشركة",
      contact: "معلومات الاتصال",
      system: "إعدادات النظام",
      save: "حفظ التغييرات",
      saving: "جاري الحفظ...",
      success: "تم حفظ الإعدادات بنجاح!",
      error: "خطأ في حفظ الإعدادات",
      companyNameEn: "اسم الشركة (الإنجليزية)",
      companyNameAr: "اسم الشركة (العربية)",
      companyEmail: "بريد الشركة الإلكتروني",
      companyPhone: "هاتف الشركة",
      addressEn: "العنوان (الإنجليزية)",
      addressAr: "العنوان (العربية)",
      websiteUrl: "عنوان الموقع",
      supportEmail: "بريد الدعم الإلكتروني",
      maintenanceMode: "وضع الصيانة",
      maintenanceModeDesc: "تعطيل الوصول إلى الموقع للصيانة",
    },
  };

  const t = content[language];

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/admin/login");
        return;
      }

      fetchSettings();
    };

    checkAuth();
  }, []);

  const fetchSettings = async () => {
    try {
      // In a real app, you would fetch from a settings table
      // For now, we're using local state with default values
      setLoading(false);
    } catch (err) {
      console.error("Error fetching settings:", err);
      setError(t.error);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Error saving settings:", err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`space-y-8 ${language === "ar" ? "rtl" : "ltr"}`}>
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
      </div>

      {success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <p className="text-green-800">{t.success}</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Company Information */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Globe className="w-6 h-6" />
          {t.company}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.companyNameEn}
            </label>
            <input
              type="text"
              value={settings.company_name_en}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_name_en: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.companyNameAr}
            </label>
            <input
              type="text"
              value={settings.company_name_ar}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_name_ar: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.addressEn}
            </label>
            <input
              type="text"
              value={settings.company_address_en}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_address_en: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.addressAr}
            </label>
            <input
              type="text"
              value={settings.company_address_ar}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_address_ar: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
            />
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Mail className="w-6 h-6" />
          {t.contact}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.companyEmail}
            </label>
            <input
              type="email"
              value={settings.company_email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_email: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.supportEmail}
            </label>
            <input
              type="email"
              value={settings.support_email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  support_email: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.companyPhone}
            </label>
            <input
              type="tel"
              value={settings.company_phone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_phone: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.websiteUrl}
            </label>
            <input
              type="url"
              value={settings.website_url}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  website_url: e.target.value,
                })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
            />
          </div>
        </div>
      </div>

      {/* System Settings */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          {t.system}
        </h2>

        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
          <div>
            <p className="font-medium text-gray-900">{t.maintenanceMode}</p>
            <p className="text-sm text-gray-600">{t.maintenanceModeDesc}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.maintenance_mode}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  maintenance_mode: e.target.checked,
                })
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0077b6]"></div>
          </label>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex gap-4">
        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-[#0077b6] hover:bg-[#005f92] disabled:opacity-50 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors font-medium"
        >
          <Save className="w-5 h-5" />
          {loading ? t.saving : t.save}
        </button>
      </div>
    </div>
  );
}
