import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import {
  User,
  Camera,
  Shield,
  CheckCircle,
  AlertCircle,
  QrCode,
  Lock,
  Save,
  Loader2,
} from "lucide-react";

export const PatientProfile = () => {
  const {
    lang,
    activePatient,
    setPatients,
    patients,
    setActivePatientId,
    setActivePatientData,
  } = useApp();

  const [activeTab, setActiveTab] = useState("info");

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    height: "",
    weight: "",
    goal: "",
  });

  // ==========================================
  // تحميل بيانات المريض
  // ==========================================

  useEffect(() => {
    if (activePatient) {
      setFormData({
        name: activePatient.name || "",
        phone: activePatient.phone || "",
        email: activePatient.email || "",
        height: activePatient.height || "",
        weight: activePatient.weight || "",
        goal:
        activePatient.goal ??
        activePatient.goal_en ??
        activePatient.goalEn ??
        "",
      });
    }
  }, [activePatient]);

  // ==========================================
  // حماية الصفحة
  // ==========================================

  if (!activePatient) {
    return (
      <div
        className="
          max-w-xl
          mx-auto
          mt-20
          px-4
        "
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div
          className="
            text-center
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-8
            shadow-xl
            border
            border-slate-100
            dark:border-slate-700
          "
        >
          <User className="w-12 h-12 mx-auto text-slate-400" />

          <h2
            className="
              mt-4
              font-bold
              text-xl
              text-slate-900
              dark:text-white
            "
          >
            {lang === "ar"
              ? "لا يوجد ملف مريض نشط"
              : "No active patient found"}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {lang === "ar"
              ? "يرجى تسجيل الدخول أولاً"
              : "Please login first"}
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // تغيير بيانات النموذج
  // ==========================================

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError("");
    setSavedSuccess(false);
  };

  // ==========================================
  // حفظ بيانات المريض في MySQL
  // ==========================================

  const handleSave = async (e) => {
    e.preventDefault();

    setError("");
    setSavedSuccess(false);

    // التحقق من البيانات
    if (!formData.name.trim()) {
      setError(
        lang === "ar"
          ? "الاسم مطلوب"
          : "Name is required"
      );
      return;
    }

    if (!formData.email.trim()) {
      setError(
        lang === "ar"
          ? "البريد الإلكتروني مطلوب"
          : "Email is required"
      );
      return;
    }

    if (!formData.phone.trim()) {
      setError(
        lang === "ar"
          ? "رقم الهاتف مطلوب"
          : "Phone number is required"
      );
      return;
    }

    if (!formData.height || Number(formData.height) <= 0) {
      setError(
        lang === "ar"
          ? "يرجى إدخال طول صحيح"
          : "Please enter a valid height"
      );
      return;
    }

    if (!formData.weight || Number(formData.weight) <= 0) {
      setError(
        lang === "ar"
          ? "يرجى إدخال وزن صحيح"
          : "Please enter a valid weight"
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/patients/${activePatient.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

         body: JSON.stringify({
  name: formData.name.trim(),
  age: Number(activePatient.age),
  gender: activePatient.gender,
  weight: Number(formData.weight),
  height: Number(formData.height),

  health_condition:
    activePatient.health_condition || null,

  phone: formData.phone.trim(),

  email:
    formData.email.trim().toLowerCase(),

  // حفظ الهدف في MySQL
  goal:
    formData.goal.trim() || null,
}),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            (lang === "ar"
              ? "حدث خطأ أثناء حفظ البيانات"
              : "Failed to save patient data")
        );
      }

      // ==========================================
      // تحديث الحالة المحلية بعد نجاح MySQL
      // ==========================================

      const updatedPatient = {
        ...activePatient,

        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim().toLowerCase(),
        height: Number(formData.height),
        weight: Number(formData.weight),

        // goal يبقى في الحالة المحلية
        // إلى أن نضيف له عمود/API في قاعدة البيانات
        goal: formData.goal,
      };

      const updatedPatients = patients.map((patient) =>
        patient.id === activePatient.id
          ? updatedPatient
          : patient
      );

      setPatients(updatedPatients);

      // التأكد من بقاء المريض الحالي نشطًا
      if (setActivePatientId) {
        setActivePatientData(updatedPatient);
setActivePatientId(activePatient.id);
      }

      setSavedSuccess(true);

      setTimeout(() => {
        setSavedSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Patient Profile Save Error:", error);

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

  // ==========================================
  // تغيير كلمة المرور
  // ==========================================

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    setError("");
    setSavedSuccess(false);

    if (!newPass || !confirmPass) {
      setError(
        lang === "ar"
          ? "يرجى إدخال كلمة المرور الجديدة وتأكيدها"
          : "Please enter and confirm the new password"
      );

      return;
    }

    if (newPass.length < 6) {
      setError(
        lang === "ar"
          ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل"
          : "Password must be at least 6 characters"
      );

      return;
    }

    if (newPass !== confirmPass) {
      setError(
        lang === "ar"
          ? "كلمتا المرور غير متطابقتين"
          : "Passwords do not match"
      );

      return;
    }

    setPasswordLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/patients/${activePatient.id}/password`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            password: newPass,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            (lang === "ar"
              ? "فشل تحديث كلمة المرور"
              : "Failed to update password")
        );
      }

      setNewPass("");
      setConfirmPass("");

      setSavedSuccess(true);

      setTimeout(() => {
        setSavedSuccess(false);
      }, 3000);
    } catch (error) {
      console.error(
        "Password Update Error:",
        error
      );

      setError(
        error.message ||
          (lang === "ar"
            ? "تعذر تحديث كلمة المرور"
            : "Unable to update password")
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  // ==========================================
  // QR Code
  // ==========================================

  const qrCodeId =
    activePatient.qrCodeId ||
    `NUTRICARE-${activePatient.id}`;

  const qrUrl =
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
      qrCodeId
    )}`;

  // ==========================================
  // Render
  // ==========================================

  return (
    <div
      className="
        max-w-5xl
        mx-auto
        px-4
        py-8
        space-y-8
      "
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {/* ======================================
          Patient Header
      ====================================== */}

      <div
        className="
          bg-white
          dark:bg-slate-800
          rounded-3xl
          p-6
          shadow-xl
          border
          border-slate-100
          dark:border-slate-700
          flex
          flex-col
          sm:flex-row
          items-center
          gap-6
        "
      >
        {/* Avatar */}

        <div className="relative">
          <div
            className="
              w-24
              h-24
              rounded-full
              bg-gradient-to-tr
              from-emerald-500
              to-teal-600
              text-white
              flex
              items-center
              justify-center
              text-3xl
              font-bold
              shadow-lg
            "
          >
            {activePatient.name?.charAt(0)}
          </div>

          <button
            type="button"
            className="
              absolute
              bottom-0
              right-0
              p-2
              bg-slate-900
              text-white
              rounded-full
              shadow-md
            "
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        {/* Patient Info */}

        <div
          className="
            flex-1
            text-center
            sm:text-right
          "
        >
          <div
            className="
              inline-flex
              items-center
              gap-2
              bg-emerald-50
              dark:bg-emerald-900/20
              text-emerald-700
              dark:text-emerald-300
              px-3
              py-1
              rounded-full
              text-xs
              font-bold
            "
          >
            <Shield className="w-3 h-3" />

            {activePatient.id}
          </div>

          <h2
            className="
              text-2xl
              font-extrabold
              mt-2
              text-slate-900
              dark:text-white
            "
          >
            {activePatient.name}
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            {activePatient.email}
            {" • "}
            {activePatient.phone}
          </p>
        </div>

        {/* Tabs */}

        <div
          className="
            flex
            gap-2
            bg-slate-100
            dark:bg-slate-700
            p-1
            rounded-2xl
          "
        >
          {[
            {
              id: "info",
              ar: "البيانات",
              en: "Info",
            },
            {
              id: "qr",
              ar: "QR",
              en: "QR",
            },
            {
              id: "security",
              ar: "الأمان",
              en: "Security",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setActiveTab(tab.id)
              }
              className={`
                px-4
                py-2
                rounded-xl
                text-xs
                font-bold
                transition
                ${
                  activeTab === tab.id
                    ? "bg-white dark:bg-slate-800 text-emerald-600 shadow"
                    : "text-slate-500 dark:text-slate-300"
                }
              `}
            >
              {lang === "ar"
                ? tab.ar
                : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* ======================================
          Error Message
      ====================================== */}

      {error && (
        <div
          className="
            p-4
            rounded-2xl
            bg-red-50
            dark:bg-red-900/20
            border
            border-red-200
            dark:border-red-800
            text-red-700
            dark:text-red-300
            flex
            items-start
            gap-3
            font-bold
            text-sm
          "
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" />

          <span>{error}</span>
        </div>
      )}

      {/* ======================================
          Success Message
      ====================================== */}

      {savedSuccess && (
        <div
          className="
            p-4
            rounded-2xl
            bg-emerald-50
            dark:bg-emerald-900/20
            border
            border-emerald-200
            dark:border-emerald-800
            text-emerald-700
            dark:text-emerald-300
            flex
            items-center
            gap-2
            font-bold
            text-sm
          "
        >
          <CheckCircle className="w-5 h-5" />

          {lang === "ar"
            ? "تم حفظ البيانات بنجاح"
            : "Saved successfully"}
        </div>
      )}

      {/* ======================================
          Information Tab
      ====================================== */}

      {activeTab === "info" && (
        <form
          onSubmit={handleSave}
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-8
            shadow-xl
            border
            border-slate-100
            dark:border-slate-700
            grid
            sm:grid-cols-2
            gap-5
          "
        >
          {/* Name */}

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "الاسم"
                : "Name"}
            </label>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="
                w-full
                mt-1
                px-4
                py-3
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

          {/* Email */}

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "البريد الإلكتروني"
                : "Email"}
            </label>

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="
                w-full
                mt-1
                px-4
                py-3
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

          {/* Phone */}

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "رقم الهاتف"
                : "Phone"}
            </label>

            <input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className="
                w-full
                mt-1
                px-4
                py-3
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

          {/* Height */}

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "الطول (سم)"
                : "Height (cm)"}
            </label>

            <input
              name="height"
              type="number"
              min="1"
              step="0.1"
              value={formData.height}
              onChange={handleChange}
              className="
                w-full
                mt-1
                px-4
                py-3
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

          {/* Weight */}

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "الوزن (كجم)"
                : "Weight (kg)"}
            </label>

            <input
              name="weight"
              type="number"
              min="1"
              step="0.1"
              value={formData.weight}
              onChange={handleChange}
              className="
                w-full
                mt-1
                px-4
                py-3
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

          {/* Goal */}

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "الهدف"
                : "Goal"}
            </label>

            <input
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              placeholder={
                lang === "ar"
                  ? "مثال: إنقاص الوزن"
                  : "Example: Weight loss"
              }
              className="
                w-full
                mt-1
                px-4
                py-3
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

          {/* Save */}

          <button
            type="submit"
            disabled={loading}
            className="
              sm:col-span-2
              py-3
              rounded-xl
              bg-emerald-500
              hover:bg-emerald-600
              disabled:bg-emerald-300
              text-white
              font-bold
              flex
              items-center
              justify-center
              gap-2
              transition
            "
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />

                {lang === "ar"
                  ? "جاري الحفظ..."
                  : "Saving..."}
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />

                {lang === "ar"
                  ? "حفظ التعديلات"
                  : "Save Changes"}
              </>
            )}
          </button>
        </form>
      )}

      {/* ======================================
          QR Tab
      ====================================== */}

      {activeTab === "qr" && (
        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-8
            shadow-xl
            border
            border-slate-100
            dark:border-slate-700
            text-center
          "
        >
          <QrCode
            className="
              w-16
              h-16
              mx-auto
              text-emerald-500
            "
          />

          <h3
            className="
              text-xl
              font-bold
              mt-4
              text-slate-900
              dark:text-white
            "
          >
            {activePatient.name}
          </h3>

          <p className="text-sm text-slate-500 mt-1">
            {qrCodeId}
          </p>

          <img
            className="
              mx-auto
              mt-5
              w-48
              h-48
              rounded-xl
            "
            src={qrUrl}
            alt="Patient QR Code"
          />

          <p className="text-xs text-slate-400 mt-4">
            {lang === "ar"
              ? "يمكن استخدام هذا الرمز للتعرف على ملف المريض"
              : "This QR code can be used to identify the patient profile"}
          </p>
        </div>
      )}

      {/* ======================================
          Security Tab
      ====================================== */}

      {activeTab === "security" && (
        <form
          onSubmit={handlePasswordChange}
          className="
            max-w-xl
            mx-auto
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-8
            shadow-xl
            border
            border-slate-100
            dark:border-slate-700
            space-y-5
          "
        >
          <div className="text-center">
            <div
              className="
                w-14
                h-14
                mx-auto
                rounded-2xl
                bg-emerald-50
                dark:bg-emerald-900/20
                flex
                items-center
                justify-center
              "
            >
              <Lock className="text-emerald-500 w-7 h-7" />
            </div>

            <h3
              className="
                text-xl
                font-extrabold
                mt-4
                text-slate-900
                dark:text-white
              "
            >
              {lang === "ar"
                ? "أمان الحساب"
                : "Account Security"}
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              {lang === "ar"
                ? "يمكنك تغيير كلمة المرور الخاصة بحسابك"
                : "You can change your account password"}
            </p>
          </div>

          {/* New Password */}

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "كلمة المرور الجديدة"
                : "New Password"}
            </label>

            <input
              type="password"
              value={newPass}
              onChange={(e) =>
                setNewPass(e.target.value)
              }
              minLength={6}
              placeholder={
                lang === "ar"
                  ? "6 أحرف على الأقل"
                  : "At least 6 characters"
              }
              className="
                w-full
                mt-1
                px-4
                py-3
                border
                border-slate-200
                dark:border-slate-600
                rounded-xl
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

          {/* Confirm Password */}

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {lang === "ar"
                ? "تأكيد كلمة المرور"
                : "Confirm Password"}
            </label>

            <input
              type="password"
              value={confirmPass}
              onChange={(e) =>
                setConfirmPass(e.target.value)
              }
              minLength={6}
              placeholder={
                lang === "ar"
                  ? "أعد كتابة كلمة المرور"
                  : "Repeat your password"
              }
              className="
                w-full
                mt-1
                px-4
                py-3
                border
                border-slate-200
                dark:border-slate-600
                rounded-xl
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

          {/* Password Button */}

          <button
            type="submit"
            disabled={passwordLoading}
            className="
              w-full
              py-3
              rounded-xl
              bg-emerald-500
              hover:bg-emerald-600
              disabled:bg-emerald-300
              text-white
              font-bold
              flex
              items-center
              justify-center
              gap-2
              transition
            "
          >
            {passwordLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />

                {lang === "ar"
                  ? "جاري التحديث..."
                  : "Updating..."}
              </>
            ) : (
              <>
                <Lock className="w-5 h-5" />

                {lang === "ar"
                  ? "تحديث كلمة المرور"
                  : "Update Password"}
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};