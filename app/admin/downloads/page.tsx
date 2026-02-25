"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  AlertCircle,
  Download,
} from "lucide-react";

interface DownloadItem {
  id: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  file_url: string;
  category: string;
  created_at: string;
}

export default function DownloadsManagement() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title_en: "",
    title_ar: "",
    description_en: "",
    description_ar: "",
    file_url: "",
    category: "",
  });

  const router = useRouter();
  const supabase = createClient();

  const content = {
    en: {
      title: "Download Management",
      addDownload: "Add Download",
      search: "Search downloads",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      cancel: "Cancel",
      titleEn: "Title (English)",
      titleAr: "Title (Arabic)",
      description: "Description",
      fileUrl: "File URL",
      category: "Category",
      noDownloads: "No downloads found",
      deleteConfirm: "Are you sure?",
      loading: "Loading...",
      error: "Error loading downloads",
      downloads: "Downloads",
      catalog: "Catalog",
      guide: "Guide",
      specification: "Specification",
    },
    ar: {
      title: "إدارة التنزيلات",
      addDownload: "إضافة تنزيل",
      search: "البحث عن التنزيلات",
      edit: "تعديل",
      delete: "حذف",
      save: "حفظ",
      cancel: "إلغاء",
      titleEn: "العنوان (الإنجليزية)",
      titleAr: "العنوان (العربية)",
      description: "الوصف",
      fileUrl: "رابط الملف",
      category: "الفئة",
      noDownloads: "لا توجد تنزيلات",
      deleteConfirm: "هل أنت متأكد؟",
      loading: "جاري التحميل...",
      error: "خطأ في تحميل التنزيلات",
      downloads: "التنزيلات",
      catalog: "الكتالوج",
      guide: "الدليل",
      specification: "المواصفات",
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

      fetchDownloads();
    };

    checkAuth();
  }, []);

  const fetchDownloads = async () => {
    try {
      setLoading(true);
      const { data, error: err } = await supabase
        .from("downloads")
        .select("*")
        .order("created_at", { ascending: false });

      if (err) throw err;
      setDownloads(data || []);
    } catch (err) {
      console.error("Error fetching downloads:", err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        const { error: err } = await supabase
          .from("downloads")
          .update(formData)
          .eq("id", editingId);

        if (err) throw err;
      } else {
        const { error: err } = await supabase.from("downloads").insert([formData]);
        if (err) throw err;
      }

      setShowModal(false);
      setEditingId(null);
      setFormData({
        title_en: "",
        title_ar: "",
        description_en: "",
        description_ar: "",
        file_url: "",
        category: "",
      });
      fetchDownloads();
    } catch (err) {
      console.error("Error saving download:", err);
      setError("Error saving download");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t.deleteConfirm)) return;

    try {
      const { error: err } = await supabase
        .from("downloads")
        .delete()
        .eq("id", id);

      if (err) throw err;
      fetchDownloads();
    } catch (err) {
      console.error("Error deleting download:", err);
      setError("Error deleting download");
    }
  };

  const filteredDownloads = downloads.filter((d) =>
    language === "en"
      ? d.title_en.toLowerCase().includes(search.toLowerCase())
      : d.title_ar.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0077b6]"></div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${language === "ar" ? "rtl" : "ltr"}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
        <button
          onClick={() => {
            setEditingId(null);
            setFormData({
              title_en: "",
              title_ar: "",
              description_en: "",
              description_ar: "",
              file_url: "",
              category: "",
            });
            setShowModal(true);
          }}
          className="bg-[#0077b6] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#005f92] transition-colors"
        >
          <Plus className="w-5 h-5" />
          {t.addDownload}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 rtl:left-auto rtl:right-3 top-3 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder={t.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 rtl:pl-3 rtl:pr-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6]"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {filteredDownloads.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {t.noDownloads}
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {language === "en" ? "Title" : "العنوان"}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {t.category}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {language === "en" ? "File" : "الملف"}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {language === "en" ? "Actions" : "الإجراءات"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredDownloads.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {language === "en" ? item.title_en : item.title_ar}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {item.category}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <a
                      href={item.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                    >
                      <Download className="w-4 h-4" />
                      {language === "en" ? "Download" : "تنزيل"}
                    </a>
                  </td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <button
                      onClick={() => {
                        setEditingId(item.id);
                        setFormData({
                          title_en: item.title_en,
                          title_ar: item.title_ar,
                          description_en: item.description_en,
                          description_ar: item.description_ar,
                          file_url: item.file_url,
                          category: item.category,
                        });
                        setShowModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                    >
                      <Edit2 className="w-4 h-4" />
                      {t.edit}
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:text-red-900 flex items-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      {t.delete}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-6 space-y-4">
              <h2 className="text-xl font-bold">
                {editingId ? t.edit : t.addDownload}
              </h2>

              <input
                type="text"
                placeholder={t.titleEn}
                value={formData.title_en}
                onChange={(e) =>
                  setFormData({ ...formData, title_en: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />

              <input
                type="text"
                placeholder={t.titleAr}
                value={formData.title_ar}
                onChange={(e) =>
                  setFormData({ ...formData, title_ar: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />

              <input
                type="text"
                placeholder={t.category}
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />

              <input
                type="url"
                placeholder={t.fileUrl}
                value={formData.file_url}
                onChange={(e) =>
                  setFormData({ ...formData, file_url: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />

              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  {t.cancel}
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-2 bg-[#0077b6] text-white rounded-lg hover:bg-[#005f92]"
                >
                  {t.save}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
