"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react";

interface Admin {
  id: string;
  full_name: string;
  role: "admin" | "editor" | "viewer";
  created_at: string;
}

interface FormData {
  fullName: string;
  email: string;
  password: string;
  role: "admin" | "editor" | "viewer";
}

export default function AdminsPage() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState<string | null>(null);
  const [resetPassword, setResetPassword] = useState("");
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    password: "",
    role: "editor",
  });

  const content = {
    en: {
      title: "Admin Management",
      subtitle: "Manage admin users and their access levels",
      addAdmin: "Add New Admin",
      name: "Full Name",
      email: "Email",
      password: "Password",
      role: "Role",
      admin: "Administrator",
      editor: "Editor",
      viewer: "Viewer",
      actions: "Actions",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      cancel: "Cancel",
      create: "Create Admin",
      update: "Update Admin",
      resetPassword: "Reset Password",
      newPassword: "New Password",
      confirm: "Confirm",
      confirmDelete: "Are you sure? This action cannot be undone.",
      deleteSuccess: "Admin deleted successfully",
      createSuccess: "Admin created successfully",
      updateSuccess: "Admin updated successfully",
      passwordSuccess: "Password reset successfully",
      selectRole: "Select a role",
      createdAt: "Created",
      noAdmins: "No admin users found",
      language: "العربية",
    },
    ar: {
      title: "إدارة المسؤولين",
      subtitle: "إدارة المستخدمين الإداريين ومستويات الوصول",
      addAdmin: "إضافة مسؤول جديد",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      role: "الدور",
      admin: "مسؤول",
      editor: "محرر",
      viewer: "عارض",
      actions: "الإجراءات",
      edit: "تعديل",
      delete: "حذف",
      save: "حفظ",
      cancel: "إلغاء",
      create: "إنشاء مسؤول",
      update: "تحديث مسؤول",
      resetPassword: "إعادة تعيين كلمة المرور",
      newPassword: "كلمة المرور الجديدة",
      confirm: "تأكيد",
      confirmDelete: "هل أنت متأكد؟ لا يمكن التراجع عن هذا الإجراء.",
      deleteSuccess: "تم حذف المسؤول بنجاح",
      createSuccess: "تم إنشاء المسؤول بنجاح",
      updateSuccess: "تم تحديث المسؤول بنجاح",
      passwordSuccess: "تم إعادة تعيين كلمة المرور بنجاح",
      selectRole: "اختر دوراً",
      createdAt: "تم الإنشاء",
      noAdmins: "لم يتم العثور على مستخدمين إداريين",
      language: "English",
    },
  };

  const t = content[language];

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/users");
      if (response.ok) {
        const data = await response.json();
        setAdmins(data);
      }
    } catch (err) {
      setError("Failed to fetch admins");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const method = editingId ? "PUT" : "POST";
      const body = editingId
        ? {
            userId: editingId,
            fullName: formData.fullName,
            role: formData.role,
          }
        : {
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password,
            role: formData.role,
          };

      const response = await fetch("/api/admin/users", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        setSuccess(editingId ? t.updateSuccess : t.createSuccess);
        resetForm();
        fetchAdmins();
      } else {
        const data = await response.json();
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to save admin");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t.confirmDelete)) return;

    setLoading(true);
    try {
      const response = await fetch("/api/admin/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: id }),
      });

      if (response.ok) {
        setSuccess(t.deleteSuccess);
        fetchAdmins();
      } else {
        const data = await response.json();
        setError(data.error || "Failed to delete admin");
      }
    } catch (err) {
      setError("Failed to delete admin");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (id: string) => {
    if (!resetPassword.trim()) {
      setError("Password cannot be empty");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: id,
          newPassword: resetPassword,
        }),
      });

      if (response.ok) {
        setSuccess(t.passwordSuccess);
        setShowResetPassword(null);
        setResetPassword("");
      } else {
        const data = await response.json();
        setError(data.error || "Failed to reset password");
      }
    } catch (err) {
      setError("Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ fullName: "", email: "", password: "", role: "editor" });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (admin: Admin) => {
    setFormData({
      fullName: admin.full_name,
      email: "",
      password: "",
      role: admin.role,
    });
    setEditingId(admin.id);
    setShowForm(true);
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "admin":
        return t.admin;
      case "editor":
        return t.editor;
      case "viewer":
        return t.viewer;
      default:
        return role;
    }
  };

  return (
    <div className={`p-8 ${language === "ar" ? "rtl" : "ltr"}`}>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t.title}</h1>
          <p className="text-gray-600 mt-2">{t.subtitle}</p>
        </div>
        <button
          onClick={() => setLanguage(language === "en" ? "ar" : "en")}
          className="bg-[#005f92] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0077b6] transition-colors"
        >
          {t.language}
        </button>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <p className="text-red-800">{error}</p>
        </div>
      )}
      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-gap-3">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
          <p className="text-green-800">{success}</p>
        </div>
      )}

      {/* Add Admin Button */}
      <button
        onClick={() => {
          resetForm();
          setShowForm(true);
        }}
        className="mb-6 flex items-center gap-2 bg-[#0077b6] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#005f92] transition-colors"
      >
        <Plus className="w-5 h-5" />
        {t.addAdmin}
      </button>

      {/* Form */}
      {showForm && (
        <div className="mb-8 bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-bold mb-6 text-gray-900">
            {editingId ? t.update : t.create}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.name}
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0077b6] focus:border-transparent"
                  required
                />
              </div>
              {!editingId && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.email}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0077b6] focus:border-transparent"
                    required
                  />
                </div>
              )}
            </div>

            {!editingId && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t.password}
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0077b6] focus:border-transparent"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.role}
              </label>
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    role: e.target.value as "admin" | "editor" | "viewer",
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0077b6] focus:border-transparent"
              >
                <option value="editor">{t.editor}</option>
                <option value="admin">{t.admin}</option>
                <option value="viewer">{t.viewer}</option>
              </select>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-[#0077b6] text-white py-2 rounded-lg font-medium hover:bg-[#005f92] transition-colors disabled:opacity-50"
              >
                {loading ? "..." : t.save}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 bg-gray-300 text-gray-900 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors"
              >
                {t.cancel}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Admin Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading && !admins.length ? (
          <div className="p-8 text-center text-gray-600">Loading...</div>
        ) : admins.length === 0 ? (
          <div className="p-8 text-center text-gray-600">{t.noAdmins}</div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {t.name}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {t.role}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {t.createdAt}
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  {t.actions}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {admins.map((admin) => (
                <tr key={admin.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{admin.full_name}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {getRoleLabel(admin.role)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {new Date(admin.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    {showResetPassword === admin.id ? (
                      <div className="flex gap-2 items-center">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={resetPassword}
                          onChange={(e) => setResetPassword(e.target.value)}
                          placeholder={t.newPassword}
                          className="px-2 py-1 border border-gray-300 rounded text-sm"
                        />
                        <button
                          onClick={() => handleResetPassword(admin.id)}
                          className="p-1 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          ✓
                        </button>
                        <button
                          onClick={() => {
                            setShowResetPassword(null);
                            setResetPassword("");
                          }}
                          className="p-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(admin)}
                          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setShowResetPassword(admin.id)}
                          className="p-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                          title={t.resetPassword}
                        >
                          🔑
                        </button>
                        <button
                          onClick={() => handleDelete(admin.id)}
                          className="p-2 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
