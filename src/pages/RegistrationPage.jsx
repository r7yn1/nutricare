import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { UserPlus, Eye, EyeOff, AlertCircle } from "lucide-react";

export const RegistrationPage = () => {
  const { lang, navigateTo, setActivePatientId } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    nameEn: "",
    age: "",
    gender: "ذكر",
    height: "",
    weight: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    health_condition: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // التحقق من الحقول المطلوبة
    if (
      !formData.name ||
      !formData.age ||
      !formData.gender ||
      !formData.height ||
      !formData.weight ||
      !formData.phone ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError(
        lang === "ar"
          ? "يرجى تعبئة جميع الحقول المطلوبة"
          : "Please fill all required fields"
      );

      return;
    }

    // التحقق من تطابق كلمة المرور
    if (formData.password !== formData.confirmPassword) {
      setError(
        lang === "ar"
          ? "كلمتا المرور غير متطابقتين"
          : "Passwords do not match"
      );

      return;
    }

    // الحد الأدنى لكلمة المرور
    if (formData.password.length < 6) {
      setError(
        lang === "ar"
          ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل"
          : "Password must be at least 6 characters"
      );

      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/patients",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: formData.name.trim(),

            age: Number(formData.age),

            gender: formData.gender,

            height: Number(formData.height),

            weight: Number(formData.weight),

            phone: formData.phone.trim(),

            email: formData.email.trim().toLowerCase(),

            password: formData.password,

            health_condition:
              formData.health_condition.trim() || null,

            // المريض الجديد ينتظر تقييم الطبيب
            evaluation_status: "pending",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            (lang === "ar"
              ? "حدث خطأ أثناء إنشاء الحساب"
              : "Registration failed")
        );
      }

      /*
       * تسجيل المريض في AppContext
       *
       * الـ API يرجع id الخاص بالمريض
       * بعد حفظه في MySQL.
       */
      if (data.patient?.id) {
        setActivePatientId(data.patient.id);
      } else if (data.id) {
        setActivePatientId(data.id);
      }

      /*
       * بعد إنشاء الحساب:
       * ننتقل مباشرة إلى تسجيل الدخول.
       *
       * لا ندخل المريض للوحة مباشرة،
       * حتى يسجل الدخول بالبريد وكلمة المرور.
       */
      navigateTo("login");
    } catch (error) {
      console.error("Registration Error:", error);

      setError(
        error.message ||
          (lang === "ar"
            ? "تعذر الاتصال بالخادم"
            : "Unable to connect to server")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="max-w-xl mx-auto px-4 py-10"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700">

        {/* Header */}
        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
            <UserPlus className="text-emerald-600 w-8 h-8" />
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-4">
            {lang === "ar"
              ? "إنشاء حساب مريض"
              : "Create Patient Account"}
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            {lang === "ar"
              ? "أدخل بياناتك لإنشاء حساب جديد"
              : "Enter your information to create a new account"}
          </p>

        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">

            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />

            <span className="text-sm font-semibold">
              {error}
            </span>

          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          {/* الاسم */}
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "الاسم الكامل *"
                : "Full Name *"}
            </label>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder={
                lang === "ar"
                  ? "أدخل اسمك الكامل"
                  : "Enter your full name"
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* English Name - اختياري */}
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "الاسم بالإنجليزي (اختياري)"
                : "English Name (Optional)"}
            </label>

            <input
              name="nameEn"
              value={formData.nameEn}
              onChange={handleChange}
              placeholder="English Name"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* العمر والجنس */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
                {lang === "ar"
                  ? "العمر *"
                  : "Age *"}
              </label>

              <input
                name="age"
                type="number"
                min="1"
                max="120"
                value={formData.age}
                onChange={handleChange}
                required
                placeholder={
                  lang === "ar"
                    ? "العمر"
                    : "Age"
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
                {lang === "ar"
                  ? "الجنس *"
                  : "Gender *"}
              </label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="ذكر">
                  {lang === "ar" ? "ذكر" : "Male"}
                </option>

                <option value="أنثى">
                  {lang === "ar" ? "أنثى" : "Female"}
                </option>
              </select>
            </div>

          </div>

          {/* الطول والوزن */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
                {lang === "ar"
                  ? "الطول (سم) *"
                  : "Height (cm) *"}
              </label>

              <input
                name="height"
                type="number"
                min="1"
                step="0.1"
                value={formData.height}
                onChange={handleChange}
                required
                placeholder="177"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
                {lang === "ar"
                  ? "الوزن (كجم) *"
                  : "Weight (kg) *"}
              </label>

              <input
                name="weight"
                type="number"
                min="1"
                step="0.1"
                value={formData.weight}
                onChange={handleChange}
                required
                placeholder="55"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

          </div>

          {/* الحالة الصحية - اختيارية */}
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "الحالة الصحية (اختياري)"
                : "Health Condition (Optional)"}
            </label>

            <input
              name="health_condition"
              value={formData.health_condition}
              onChange={handleChange}
              placeholder={
                lang === "ar"
                  ? "يمكنك تركها فارغة"
                  : "Optional"
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* الهاتف */}
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "رقم الهاتف *"
                : "Phone Number *"}
            </label>

            <input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="777777777"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* البريد */}
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "البريد الإلكتروني *"
                : "Email *"}
            </label>

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="example@gmail.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* كلمة المرور */}
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "كلمة المرور *"
                : "Password *"}
            </label>

            <div className="relative">

              <input
                name="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                placeholder={
                  lang === "ar"
                    ? "6 أحرف على الأقل"
                    : "At least 6 characters"
                }
                className="w-full px-4 py-3 pl-12 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>
          </div>

          {/* تأكيد كلمة المرور */}
          <div>
            <label className="block text-sm font-bold mb-1 text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "تأكيد كلمة المرور *"
                : "Confirm Password *"}
            </label>

            <div className="relative">

              <input
                name="confirmPassword"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength={6}
                placeholder={
                  lang === "ar"
                    ? "أعد كتابة كلمة المرور"
                    : "Repeat your password"
                }
                className="w-full px-4 py-3 pl-12 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>
          </div>

          {/* زر التسجيل */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-bold transition-all"
          >
            {loading
              ? lang === "ar"
                ? "جاري إنشاء الحساب..."
                : "Creating account..."
              : lang === "ar"
              ? "إنشاء الحساب"
              : "Create Account"}
          </button>

          {/* العودة لتسجيل الدخول */}
          <button
            type="button"
            onClick={() => navigateTo("login")}
            className="w-full text-sm text-emerald-600 font-bold hover:underline"
          >
            {lang === "ar"
              ? "لديك حساب بالفعل؟ تسجيل الدخول"
              : "Already have an account? Sign in"}
          </button>

        </form>
      </div>
    </div>
  );
};