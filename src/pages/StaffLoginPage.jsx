
import React, { useState } from "react";

import { useApp } from "../context/AppContext";

import {
  Stethoscope,
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";

export const StaffLoginPage = () => {
  const {
    lang,
    loginStaff,
  } = useApp();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // ==========================================
  // Login
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const cleanEmail =
      email.trim().toLowerCase();

    const cleanPassword =
      password.trim();

    try {
      console.log(
        "📤 Staff login attempt:",
        cleanEmail
      );

      // ==========================================
      // إرسال بيانات الدخول إلى Backend
      // ==========================================

      const response = await fetch(
        "http://localhost:5000/api/login",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email: cleanEmail,
            password: cleanPassword,
          }),
        }
      );

      const data =
        await response.json();

      console.log(
        "📥 Staff login response:",
        data
      );

      // ==========================================
      // Login Failed
      // ==========================================

      if (!response.ok) {
        if (response.status === 401) {
          setError(
            lang === "ar"
              ? "البريد الإلكتروني أو كلمة المرور غير صحيحة"
              : "Invalid email or password"
          );
        } else {
          setError(
            data.message ||
              data.error ||
              (lang === "ar"
                ? "حدث خطأ أثناء تسجيل الدخول"
                : "An error occurred during login")
          );
        }

        return;
      }

      // ==========================================
      // التأكد من وجود المستخدم
      // ==========================================

      if (
        !data.success ||
        !data.user
      ) {
        setError(
          lang === "ar"
            ? "بيانات المستخدم غير صحيحة"
            : "Invalid user data"
        );

        return;
      }

      const user =
        data.user;

      console.log(
        "👤 User received:",
        user
      );

      // ==========================================
      // السماح فقط للموظفين
      // ==========================================

      const allowedRoles = [
        "Admin",
        "Nutritionist",
        "Receptionist",
      ];

      if (
        !allowedRoles.includes(
          user.role
        )
      ) {
        setError(
          lang === "ar"
            ? "هذا الحساب ليس حساب موظف"
            : "This account is not a staff account"
        );

        return;
      }

      // ==========================================
      // حفظ بيانات المستخدم
      // ==========================================

      localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "userRole",
        user.role
      );

      localStorage.setItem(
        "userId",
        String(user.id)
      );

      localStorage.setItem(
        "staffEmail",
        user.email
      );

      // ==========================================
      // Debug
      // ==========================================

      console.log(
        "✅ Staff login successful"
      );

      console.log(
        "👤 Name:",
        user.full_name
      );

      console.log(
        "📧 Email:",
        user.email
      );

      console.log(
        "🔐 Role:",
        user.role
      );

      // ==========================================
      // Login Staff
      // ==========================================

      loginStaff(user);

    } catch (error) {
      console.error(
        "❌ Staff login error:",
        error
      );

      setError(
        lang === "ar"
          ? "تعذر الاتصال بالخادم. تأكد أن Server يعمل على المنفذ 5000."
          : "Could not connect to the server. Make sure the server is running on port 5000."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div
      className="
        min-h-[70vh]
        flex
        items-center
        justify-center
        px-4
        py-10
      "
    >
      <div
        className="
          w-full
          max-w-md
          bg-white
          dark:bg-slate-800
          rounded-3xl
          shadow-xl
          border
          border-slate-100
          dark:border-slate-700
          p-6
          sm:p-8
        "
      >
        {/* Header */}

        <div className="text-center mb-8">

          <div
            className="
              w-16
              h-16
              mx-auto
              rounded-2xl
              bg-slate-100
              dark:bg-slate-700
              text-slate-800
              dark:text-white
              flex
              items-center
              justify-center
            "
          >
            <Stethoscope className="w-8 h-8" />
          </div>

          <h1
            className="
              text-2xl
              font-extrabold
              mt-4
              text-slate-900
              dark:text-white
            "
          >
            {lang === "ar"
              ? "دخول الموظفين"
              : "Staff Login"}
          </h1>

          <p
            className="
              text-sm
              text-slate-500
              mt-2
            "
          >
            {lang === "ar"
              ? "الدخول إلى لوحة إدارة العيادة"
              : "Access the clinic management dashboard"}
          </p>

        </div>

        {/* Error */}

        {error && (
          <div
            className="
              mb-5
              p-3
              rounded-xl
              bg-red-50
              border
              border-red-200
              text-red-700
              text-sm
              font-bold
              flex
              items-center
              gap-2
            "
          >
            <AlertCircle className="w-5 h-5" />

            <span>
              {error}
            </span>
          </div>
        )}

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Email */}

          <div>

            <label
              className="
                block
                text-sm
                font-bold
                mb-2
                text-slate-700
                dark:text-slate-200
              "
            >
              {lang === "ar"
                ? "البريد الإلكتروني"
                : "Email"}
            </label>

            <div className="relative">

              <Mail
                className="
                  absolute
                  right-3
                  top-3.5
                  w-5
                  h-5
                  text-slate-400
                "
              />

              <input
                type="email"
                required
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                placeholder="admin@nutricare.com"
                dir="ltr"
                className="
                  w-full
                  px-4
                  py-3
                  pr-11
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-slate-600
                  bg-slate-50
                  dark:bg-slate-700
                  text-slate-900
                  dark:text-white
                  outline-none
                  focus:ring-2
                  focus:ring-emerald-500
                "
              />

            </div>

          </div>

          {/* Password */}

          <div>

            <label
              className="
                block
                text-sm
                font-bold
                mb-2
                text-slate-700
                dark:text-slate-200
              "
            >
              {lang === "ar"
                ? "كلمة المرور"
                : "Password"}
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                required
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                placeholder={
                  lang === "ar"
                    ? "أدخل كلمة المرور"
                    : "Enter password"
                }
                dir="ltr"
                className="
                  w-full
                  px-4
                  py-3
                  pr-11
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-slate-600
                  bg-slate-50
                  dark:bg-slate-700
                  text-slate-900
                  dark:text-white
                  outline-none
                  focus:ring-2
                  focus:ring-emerald-500
                "
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="
                  absolute
                  right-3
                  top-3
                  text-slate-400
                  hover:text-emerald-600
                "
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>

            </div>

          </div>

          {/* Login Button */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-3.5
              rounded-xl
              bg-slate-900
              hover:bg-slate-800
              disabled:bg-slate-400
              text-white
              font-bold
              transition
              shadow-lg
            "
          >
            {loading
              ? lang === "ar"
                ? "جاري تسجيل الدخول..."
                : "Logging in..."
              : lang === "ar"
              ? "دخول الموظفين"
              : "Staff Login"}
          </button>

        </form>
      </div>
    </div>
  );
};