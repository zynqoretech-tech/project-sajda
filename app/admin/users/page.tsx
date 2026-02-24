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
  Shield,
  Eye,
} from "lucide-react";

interface AdminUser {
  id: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  created_at: string;
}

export default function UsersManagement() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    role: "viewer" as "admin" | "editor" | "viewer",
    password: "",
  });

  const router = useRouter();
  const supabase = createClient();

  const content = {
    en: {
      title: "User Management",
      addUser: "Add User",
      search: "Search users",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      cancel: "Cancel",
      email: "Email",
      role: "Role",
      password: "Password",
      admin: "Admin",
      editor: "Editor",
      viewer: "Viewer",
      noUsers: "No users found",
      deleteConfirm: "Are you sure?",
      loading: "Loading...",
      error: "Error loading users",
      created: "Created",
    },
    ar: {
      title: "إدارة المستخدمين",
      addUser: "إضافة مستخدم",
      search: "البحث عن مستخدمين",
      edit: "تعديل",
      delete: "حذف",
      save: "حفظ",
      cancel: "إلغاء",
      email: "البريد الإلكتروني",
      role: "الدور",
      password: "كلمة المرور",
      admin: "مسؤول",
      editor: "محرر",
      viewer: "عارض",
      noUsers: "لا توجد مستخدمون",
      deleteConfirm: "هل أنت متأكد؟",
      loading: "جاري التحميل...",
      error: "خطأ في تحميل المستخدمين",
      created: "تم الإنشاء",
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

      fetchUsers();
    };

    checkAuth();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data, error: err } = await supabase
        .from("admin_users")
        .select("*")
        .order("created_at", { ascending: false });

      if (err) throw err;
      setUsers(data || []);
    } catch (err) {
      console.error("Error fetching users:", err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        const { error: err } = await supabase
          .from("admin_users")
          .update({ email: formData.email, role: formData.role })
          .eq("id", editingId);

        if (err) throw err;
      } else {
        // For new users, would need to create auth user first
        const { error: err } = await supabase.from("admin_users").insert([
          {
            email: formData.email,
            role: formData.role,
          },
        ]);
        if (err) throw err;
      }

      setShowModal(false);
      setEditingId(null);
      setFormData({ email: "", role: "viewer", password: "" });
      fetchUsers();
    } catch (err) {
      console.error("Error saving user:", err);
      setError("Error saving user");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t.deleteConfirm)) return;

    try {
      const { error: err } = await supabase
        .from("admin_users")
        .delete()
        .eq("id", id);

      if (err) throw err;
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
      setError("Error deleting user");
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Shield className="w-4 h-4 text-red-600" />;
      case "editor":
        return <Edit2 className="w-4 h-4 text-blue-600" />;
      default:
        return <Eye className="w-4 h-4 text-gray-600" />;
    }
  };

  const filteredUsers = users.filter((u) =>
    u.email.toLowerCase().includes(search.toLowerCase())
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
            setFormData({ email: "", role: "viewer", password: "" });
            setShowModal(true);
          }}
          className="bg-[#0077b6] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#005f92] transition-colors"
        >
          <Plus className="w-5 h-5" />
          {t.addUser}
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
        {filteredUsers.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {t.noUsers}
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {t.email}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {t.role}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {t.created}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {language === "en" ? "Actions" : "الإجراءات"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      {getRoleIcon(user.role)}
                      <span className="capitalize">
                        {language === "en"
                          ? user.role
                          : {
                              admin: "مسؤول",
                              editor: "محرر",
                              viewer: "عارض",
                            }[user.role]}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm space-x-2 flex">
                    <button
                      onClick={() => {
                        setEditingId(user.id);
                        setFormData({
                          email: user.email,
                          role: user.role,
                          password: "",
                        });
                        setShowModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                    >
                      <Edit2 className="w-4 h-4" />
                      {t.edit}
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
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
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full">
            <div className="p-6 space-y-4">
              <h2 className="text-xl font-bold">
                {editingId ? t.edit : t.addUser}
              </h2>

              <input
                type="email"
                placeholder={t.email}
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />

              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    role: e.target.value as "admin" | "editor" | "viewer",
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="viewer">{t.viewer}</option>
                <option value="editor">{t.editor}</option>
                <option value="admin">{t.admin}</option>
              </select>

              {!editingId && (
                <input
                  type="password"
                  placeholder={t.password}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              )}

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
