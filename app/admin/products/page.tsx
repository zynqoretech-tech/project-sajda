"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  Filter,
  AlertCircle,
} from "lucide-react";

interface Product {
  id: string;
  title_en: string;
  title_ar: string;
  category: string;
  price: number;
  image_url: string;
  created_at: string;
}

export default function ProductsManagement() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title_en: "",
    title_ar: "",
    category: "",
    price: 0,
    image_url: "",
    description_en: "",
    description_ar: "",
  });

  const router = useRouter();
  const supabase = createClient();

  const content = {
    en: {
      title: "Product Management",
      addProduct: "Add Product",
      search: "Search products",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      cancel: "Cancel",
      titleEn: "Title (English)",
      titleAr: "Title (Arabic)",
      category: "Category",
      price: "Price",
      imageUrl: "Image URL",
      description: "Description",
      noProducts: "No products found",
      deleteConfirm: "Are you sure?",
      loading: "Loading...",
      error: "Error loading products",
    },
    ar: {
      title: "إدارة المنتجات",
      addProduct: "إضافة منتج",
      search: "البحث عن منتجات",
      edit: "تعديل",
      delete: "حذف",
      save: "حفظ",
      cancel: "إلغاء",
      titleEn: "العنوان (الإنجليزية)",
      titleAr: "العنوان (العربية)",
      category: "الفئة",
      price: "السعر",
      imageUrl: "رابط الصورة",
      description: "الوصف",
      noProducts: "لا توجد منتجات",
      deleteConfirm: "هل أنت متأكد؟",
      loading: "جاري التحميل...",
      error: "خطأ في تحميل المنتجات",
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

      fetchProducts();
    };

    checkAuth();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error: err } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (err) throw err;
      setProducts(data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        const { error: err } = await supabase
          .from("products")
          .update(formData)
          .eq("id", editingId);

        if (err) throw err;
      } else {
        const { error: err } = await supabase.from("products").insert([formData]);
        if (err) throw err;
      }

      setShowModal(false);
      setEditingId(null);
      setFormData({
        title_en: "",
        title_ar: "",
        category: "",
        price: 0,
        image_url: "",
        description_en: "",
        description_ar: "",
      });
      fetchProducts();
    } catch (err) {
      console.error("Error saving product:", err);
      setError("Error saving product");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t.deleteConfirm)) return;

    try {
      const { error: err } = await supabase
        .from("products")
        .delete()
        .eq("id", id);

      if (err) throw err;
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
      setError("Error deleting product");
    }
  };

  const filteredProducts = products.filter((p) =>
    language === "en"
      ? p.title_en.toLowerCase().includes(search.toLowerCase())
      : p.title_ar.toLowerCase().includes(search.toLowerCase())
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
              category: "",
              price: 0,
              image_url: "",
              description_en: "",
              description_ar: "",
            });
            setShowModal(true);
          }}
          className="bg-[#0077b6] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#005f92] transition-colors"
        >
          <Plus className="w-5 h-5" />
          {t.addProduct}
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
        {filteredProducts.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {t.noProducts}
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
                  {t.price}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {language === "en" ? "Actions" : "الإجراءات"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {language === "en" ? product.title_en : product.title_ar}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    ${product.price}
                  </td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <button
                      onClick={() => {
                        setEditingId(product.id);
                        setFormData({
                          title_en: product.title_en,
                          title_ar: product.title_ar,
                          category: product.category,
                          price: product.price,
                          image_url: product.image_url,
                          description_en: "",
                          description_ar: "",
                        });
                        setShowModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                    >
                      <Edit2 className="w-4 h-4" />
                      {t.edit}
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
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
                {editingId ? t.edit : t.addProduct}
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
                type="number"
                placeholder={t.price}
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: parseFloat(e.target.value) })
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
