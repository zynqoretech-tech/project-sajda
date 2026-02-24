"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Mail, Lock, AlertCircle, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const router = useRouter();
  const supabase = createClient();

  const content = {
    en: {
      title: "Admin Panel Login",
      subtitle: "Access the admin dashboard",
      email: "Email",
      emailPlaceholder: "admin@example.com",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      login: "Login",
      loggingIn: "Logging in...",
      errorMessage: "Invalid email or password",
      unauthorized: "You do not have admin access",
      language: "العربية",
    },
    ar: {
      title: "تسجيل الدخول - لوحة التحكم",
      subtitle: "الوصول إلى لوحة التحكم",
      email: "البريد الإلكتروني",
      emailPlaceholder: "admin@example.com",
      password: "كلمة المرور",
      passwordPlaceholder: "أدخل كلمة المرور",
      login: "تسجيل الدخول",
      loggingIn: "جاري تسجيل الدخول...",
      errorMessage: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
      unauthorized: "ليس لديك حق الوصول إلى لوحة التحكم",
      language: "English",
    },
  };

  const t = content[language];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword(
        {
          email,
          password,
        }
      );

      if (signInError) {
        setError(t.errorMessage);
        setLoading(false);
        return;
      }

      if (data.user) {
        const isAdmin = data.user.user_metadata?.is_admin || data.user.user_metadata?.role === "admin";

        if (!isAdmin) {
          setError(t.unauthorized);
          await supabase.auth.signOut();
          setLoading(false);
          return;
        }

        router.push("/admin/dashboard");
      }
    } catch (err) {
      setError(t.errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-[#005f92] to-[#0077b6] flex items-center justify-center p-4 ${language === "ar" ? "rtl" : "ltr"}`}>
      <div className="w-full max-w-md">
        {/* Language Toggle */}
        <div className="absolute top-4 right-4 md:top-8 md:right-8">
          <button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="bg-white text-[#005f92] px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            {t.language}
          </button>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{t.title}</h1>
            <p className="text-gray-600">{t.subtitle}</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.email}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 rtl:left-auto rtl:right-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  required
                  className="w-full pl-10 rtl:pl-3 rtl:pr-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6] focus:border-transparent"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.password}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 rtl:left-auto rtl:right-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.passwordPlaceholder}
                  required
                  className="w-full pl-10 rtl:pl-3 rtl:pr-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0077b6] focus:border-transparent"
                />
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0077b6] hover:bg-[#005f92] disabled:opacity-50 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? t.loggingIn : t.login}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Admin Account Available</p>
            <p className="text-xs mt-2">Contact your administrator for credentials</p>
          </div>
        </div>
      </div>
    </div>
  );
}
