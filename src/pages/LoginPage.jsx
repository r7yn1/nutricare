import React, { useState } from "react";

import { useApp } from "../context/AppContext";

import {
  UserCheck,
  Mail,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

export const LoginPage = () => {
  const {
    lang,
    navigateTo,
    setActivePatient,
  } = useApp();

  // ==========================================
  // Email
  // ==========================================

  const [email, setEmail] = useState(
    localStorage.getItem("rememberEmail") || ""
  );

  // ==========================================
  // Password
  // ==========================================

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  // ==========================================
  // Remember Me
  // ==========================================

  const [rememberMe, setRememberMe] =
    useState(true);

  // ==========================================
  // Error
  // ==========================================

  const [error, setError] = useState("");

  // ==========================================
  // Loading
  // ==========================================

  const [loading, setLoading] = useState(false);

  // ==========================================
  // Forgot Password
  // ==========================================

  const [showForgotModal, setShowForgotModal] =
    useState(false);

  const [resetEmailSent, setResetEmailSent] =
    useState(false);

  // ==========================================
  // Login
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const cleanEmail =
      email.trim().toLowerCase();

    const cleanPassword =
      password.trim();

    setLoading(true);

    try {
      console.log(
        "📤 Sending login request:",
        cleanEmail
      );

      const response = await fetch(
        "http://localhost:5000/api/patients/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: cleanEmail,
            password: cleanPassword,
          }),
        }
      );

      const data = await response.json();

      console.log(
        "📥 Login server response:",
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
            data.error ||
              (lang === "ar"
                ? "حدث خطأ أثناء تسجيل الدخول"
                : "An error occurred during login")
          );
        }

        return;
      }

      // ==========================================
      // Patient Data
      // ==========================================

      const patientFromDatabase =
        data.patient;

      if (!patientFromDatabase) {
        setError(
          lang === "ar"
            ? "لم يتم العثور على بيانات المريض"
            : "Patient data was not found"
        );

        return;
      }

      // ==========================================
      // Prepare Patient
      // ==========================================

      const patient = {
        ...patientFromDatabase,

        // ----------------------------------------
        // Basic Information
        // ----------------------------------------

        id: String(
          patientFromDatabase.id
        ),

        name:
          patientFromDatabase.name || "",

        age:
          Number(
            patientFromDatabase.age || 0
          ),

        gender:
          patientFromDatabase.gender || "",

        weight:
          Number(
            patientFromDatabase.weight || 0
          ),

        height:
          Number(
            patientFromDatabase.height || 0
          ),

        phone:
          patientFromDatabase.phone || "",

        email:
          patientFromDatabase.email ||
          cleanEmail,

        // ----------------------------------------
        // Health Condition
        // ----------------------------------------

        healthCondition:
          patientFromDatabase.health_condition ||
          patientFromDatabase.healthCondition ||
          "",

        health_condition:
          patientFromDatabase.health_condition ||
          patientFromDatabase.healthCondition ||
          "",

        // ----------------------------------------
        // Evaluation Status
        // ----------------------------------------

        evaluation_status:
          patientFromDatabase.evaluation_status ||
          "pending",

        status:
          patientFromDatabase.status ||
          patientFromDatabase.evaluation_status ||
          "pending",

        // ----------------------------------------
        // Patient Goal
        // ----------------------------------------

        targetWeight:
          patientFromDatabase.targetWeight ??
          patientFromDatabase.target_weight ??
          null,

        goal:
          patientFromDatabase.goal ||
          null,

        goalEn:
          patientFromDatabase.goalEn ||
          patientFromDatabase.goal_en ||
          null,

        // ----------------------------------------
        // Doctor
        // ----------------------------------------

        assignedDoctor:
          patientFromDatabase.assignedDoctor ||
          patientFromDatabase.assigned_doctor ||
          null,

        assignedDoctorEn:
          patientFromDatabase.assignedDoctorEn ||
          patientFromDatabase.assigned_doctor_en ||
          null,

        // ----------------------------------------
        // Progress
        // ----------------------------------------

        adherence:
          patientFromDatabase.adherence ??
          null,

        progress:
          Number(
            patientFromDatabase.progress || 0
          ),

        visitsCount:
          Number(
            patientFromDatabase.visitsCount ||
              patientFromDatabase.visits_count ||
              0
          ),

        // ----------------------------------------
        // Diet Plan
        // ----------------------------------------

        dietPlan:
          patientFromDatabase.dietPlan ||
          patientFromDatabase.diet_plan ||
          null,

        diet_plan:
          patientFromDatabase.diet_plan ||
          patientFromDatabase.dietPlan ||
          null,

        // ----------------------------------------
        // Next Appointment
        // ----------------------------------------

        nextAppointment:
          patientFromDatabase.nextAppointment ||
          patientFromDatabase.next_appointment ||
          null,

        next_appointment:
          patientFromDatabase.next_appointment ||
          patientFromDatabase.nextAppointment ||
          null,

        // ----------------------------------------
        // Join Date
        // ----------------------------------------

        joinDate:
          patientFromDatabase.created_at
            ? String(
                patientFromDatabase.created_at
              ).split("T")[0]
            : patientFromDatabase.joinDate ||
              new Date()
                .toISOString()
                .split("T")[0],
      };

      // ==========================================
      // Debug
      // ==========================================

      console.log(
        "✅ Patient login successful:",
        patient
      );

      console.log(
        "📋 Diet plan after login:",
        patient.dietPlan
      );

      console.log(
        "📅 Next appointment after login:",
        patient.nextAppointment
      );

      // ==========================================
      // Set Active Patient
      // ==========================================

      setActivePatient(patient);

      // ==========================================
      // Remember Email
      // ==========================================

      if (rememberMe) {
        localStorage.setItem(
          "rememberEmail",
          cleanEmail
        );
      } else {
        localStorage.removeItem(
          "rememberEmail"
        );
      }

      // ==========================================
      // Active Patient ID
      // ==========================================

      localStorage.setItem(
        "activePatientId",
        String(patient.id)
      );

      // ==========================================
      // Patient Navigation
      // ==========================================

      navigateTo(
        "patient-dashboard",
        "patient"
      );

    } catch (error) {
      console.error(
        "❌ Login error:",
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
              bg-emerald-50
              text-emerald-600
              flex
              items-center
              justify-center
            "
          >
            <UserCheck className="w-8 h-8" />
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
              ? "دخول المريض"
              : "Patient Login"}
          </h1>

          <p
            className="
              text-sm
              text-slate-500
              mt-2
            "
          >
            {lang === "ar"
              ? "ادخل إلى ملفك الصحي وتابع خطتك الغذائية"
              : "Access your health profile and nutrition plan"}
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
            <AlertCircle
              className="
                w-5
                h-5
                shrink-0
              "
            />

            <span>{error}</span>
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
                  setEmail(e.target.value)
                }
                placeholder="example@email.com"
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
                  setPassword(e.target.value)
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

          {/* Remember */}

          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <label
              className="
                flex
                items-center
                gap-2
                text-sm
                text-slate-600
                dark:text-slate-300
                cursor-pointer
              "
            >
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(
                    e.target.checked
                  )
                }
                className="
                  w-4
                  h-4
                  accent-emerald-500
                "
              />

              {lang === "ar"
                ? "تذكرني"
                : "Remember me"}
            </label>

            <button
              type="button"
              onClick={() => {
                setShowForgotModal(true);
                setResetEmailSent(false);
              }}
              className="
                text-sm
                text-emerald-600
                font-bold
              "
            >
              {lang === "ar"
                ? "نسيت كلمة المرور؟"
                : "Forgot password?"}
            </button>
          </div>

          {/* Login Button */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-3.5
              rounded-xl
              bg-emerald-500
              hover:bg-emerald-600
              disabled:bg-emerald-300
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
              ? "دخول المريض"
              : "Patient Login"}
          </button>
        </form>

        {/* Register */}

        <div
          className="
            text-center
            mt-6
            pt-5
            border-t
            border-slate-100
            dark:border-slate-700
          "
        >
          <span
            className="
              text-sm
              text-slate-500
            "
          >
            {lang === "ar"
              ? "ليس لديك حساب؟ "
              : "Don't have an account? "}
          </span>

          <button
            type="button"
            onClick={() =>
              navigateTo("register")
            }
            className="
              text-emerald-600
              font-bold
            "
          >
            {lang === "ar"
              ? "إنشاء حساب جديد"
              : "Register"}
          </button>
        </div>

        {/* Forgot Password Modal */}

        {showForgotModal && (
          <div
            className="
              fixed
              inset-0
              bg-black/50
              flex
              items-center
              justify-center
              p-4
              z-50
            "
          >
            <div
              className="
                w-full
                max-w-md
                bg-white
                dark:bg-slate-800
                rounded-3xl
                p-6
                shadow-2xl
              "
            >
              <h2
                className="
                  text-xl
                  font-extrabold
                  mb-4
                  text-slate-900
                  dark:text-white
                "
              >
                {lang === "ar"
                  ? "استعادة كلمة المرور"
                  : "Reset Password"}
              </h2>

              {resetEmailSent ? (
                <div
                  className="
                    p-4
                    rounded-xl
                    bg-emerald-50
                    text-emerald-700
                    flex
                    items-center
                    gap-2
                  "
                >
                  <CheckCircle className="w-5 h-5" />

                  {lang === "ar"
                    ? "تم إرسال الرابط"
                    : "Reset link sent"}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setResetEmailSent(true)
                  }
                  className="
                    bg-emerald-500
                    text-white
                    px-6
                    py-2
                    rounded-xl
                    font-bold
                  "
                >
                  {lang === "ar"
                    ? "إرسال"
                    : "Send"}
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setShowForgotModal(false)
                }
                className="
                  mt-4
                  w-full
                  py-2
                  rounded-xl
                  bg-slate-100
                  dark:bg-slate-700
                  font-bold
                "
              >
                {lang === "ar"
                  ? "إغلاق"
                  : "Close"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};