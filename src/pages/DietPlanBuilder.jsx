import React, { useEffect, useMemo, useState } from "react";
import { useApp } from "../context/AppContext";

import {
  Utensils,
  Sparkles,
  Send,
  Plus,
  Trash2,
  CheckCircle,
  Flame,
  FileText,
  User,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

export const DietPlanBuilder = () => {
  const {
    lang,
    patients,
    setPatients,
    activePatient,
    navigateTo,
    updatePatientDietPlan,
  } = useApp();

  const isArabic = lang === "ar";

  // ==========================================
  // المريض المحدد
  // ==========================================

  const [selectedPatientId, setSelectedPatientId] =
    useState("");

  // ==========================================
  // السعرات المستهدفة
  // ==========================================

  const [targetCalories, setTargetCalories] =
    useState("1650");

  // ==========================================
  // حالة الذكاء الاصطناعي
  // ==========================================

  const [aiLoading, setAiLoading] =
    useState(false);

  // ==========================================
  // حالة الإرسال
  // ==========================================

  const [sending, setSending] =
    useState(false);

  // ==========================================
  // حالة النجاح
  // ==========================================

  const [sentSuccess, setSentSuccess] =
    useState(false);

  // ==========================================
  // رسالة الخطأ
  // ==========================================

  const [errorMessage, setErrorMessage] =
    useState("");

  // ==========================================
  // الوجبات الافتراضية
  // ==========================================

  const defaultMeals = [
    {
      type: "الإفطار",
      items:
        "شوفان بالماء + 2 بيضة مسلوقة + خيار",
      cals: "380",
      protein: "25",
      carbs: "35",
      fats: "14",
    },

    {
      type: "الغداء",
      items:
        "صدر دجاج مشوي (180g) + أرز أسمر (120g) + سلطة",
      cals: "550",
      protein: "45",
      carbs: "55",
      fats: "16",
    },

    {
      type: "العشاء",
      items:
        "زبادي يوناني + ثمرة أفوكادو + خضار مشوية",
      cals: "320",
      protein: "20",
      carbs: "25",
      fats: "15",
    },
  ];

  const [meals, setMeals] =
    useState(defaultMeals);

  // ==========================================
  // اختيار المريض
  // ==========================================

  useEffect(() => {
    if (activePatient?.id) {
      setSelectedPatientId(
        String(activePatient.id)
      );
    } else {
      setSelectedPatientId("");
    }
  }, [activePatient]);

  // ==========================================
  // المريض المحدد
  // ==========================================

  const selectedPatient = useMemo(() => {
    return (
      patients?.find(
        (patient) =>
          String(patient.id) ===
          String(selectedPatientId)
      ) || null
    );
  }, [patients, selectedPatientId]);

  // ==========================================
  // الطبيب المسؤول
  // ==========================================

  const doctorName =
    selectedPatient?.assignedDoctor ||
    selectedPatient?.assigned_doctor ||
    "د. خالد العمري";

  // ==========================================
  // إجمالي السعرات
  // ==========================================

  const totalCalories = useMemo(() => {
    return meals.reduce(
      (total, meal) =>
        total + Number(meal.cals || 0),
      0
    );
  }, [meals]);

  // ==========================================
  // إجمالي البروتين
  // ==========================================

  const totalProtein = useMemo(() => {
    return meals.reduce(
      (total, meal) =>
        total + Number(meal.protein || 0),
      0
    );
  }, [meals]);

  // ==========================================
  // إجمالي الكربوهيدرات
  // ==========================================

  const totalCarbs = useMemo(() => {
    return meals.reduce(
      (total, meal) =>
        total + Number(meal.carbs || 0),
      0
    );
  }, [meals]);

  // ==========================================
  // إجمالي الدهون
  // ==========================================

  const totalFats = useMemo(() => {
    return meals.reduce(
      (total, meal) =>
        total + Number(meal.fats || 0),
      0
    );
  }, [meals]);

  // ==========================================
  // إنشاء خطة بالذكاء الاصطناعي
  // ==========================================

  const handleAiAutoGenerate = () => {
    if (!selectedPatient) {
      setErrorMessage(
        isArabic
          ? "يرجى اختيار مريض أولاً."
          : "Please select a patient first."
      );

      return;
    }

    setErrorMessage("");
    setSentSuccess(false);
    setAiLoading(true);

    setTimeout(() => {
      const calories =
        Number(targetCalories) || 1650;

      const generatedMeals = [
        {
          type:
            isArabic
              ? "الإفطار"
              : "Breakfast",

          items:
            isArabic
              ? "بيض أومليت بالخضار والسبانخ + شريحة توست بني"
              : "Vegetable spinach omelet + one slice of whole-grain toast",

          cals:
            String(
              Math.round(calories * 0.21)
            ),

          protein: "25",
          carbs: "35",
          fats: "14",
        },

        {
          type:
            isArabic
              ? "سناك صباحي"
              : "Morning Snack",

          items:
            isArabic
              ? "تفاحة خضراء + 12 حبة لوز نيء"
              : "Green apple + 12 raw almonds",

          cals:
            String(
              Math.round(calories * 0.10)
            ),

          protein: "5",
          carbs: "20",
          fats: "7",
        },

        {
          type:
            isArabic
              ? "الغداء الرئيسي"
              : "Main Lunch",

          items:
            isArabic
              ? "صدر دجاج مشوي + أرز بني + سلطة خضراء"
              : "Grilled chicken breast + brown rice + green salad",

          cals:
            String(
              Math.round(calories * 0.32)
            ),

          protein: "45",
          carbs: "55",
          fats: "16",
        },

        {
          type:
            isArabic
              ? "سناك مسائي"
              : "Evening Snack",

          items:
            isArabic
              ? "زبادي خالي الدسم + بذور الشيا"
              : "Low-fat yogurt + chia seeds",

          cals:
            String(
              Math.round(calories * 0.08)
            ),

          protein: "10",
          carbs: "12",
          fats: "5",
        },

        {
          type:
            isArabic
              ? "العشاء"
              : "Dinner",

          items:
            isArabic
              ? "جبن قريش خفيف + خيار وطماطم وسلطة جرجير"
              : "Light cottage cheese + cucumber, tomato and arugula salad",

          cals:
            String(
              Math.round(calories * 0.29)
            ),

          protein: "25",
          carbs: "30",
          fats: "14",
        },
      ];

      setMeals(generatedMeals);
      setAiLoading(false);
    }, 1200);
  };

  // ==========================================
  // تحديث وجبة
  // ==========================================

  const updateMeal = (
    index,
    field,
    value
  ) => {
    setMeals((prevMeals) =>
      prevMeals.map(
        (meal, mealIndex) =>
          mealIndex === index
            ? {
                ...meal,
                [field]: value,
              }
            : meal
      )
    );
  };

  // ==========================================
  // إضافة وجبة
  // ==========================================

  const handleAddMeal = () => {
    setMeals((prevMeals) => [
      ...prevMeals,

      {
        type:
          isArabic
            ? "وجبة خفيفة"
            : "Snack",

        items:
          isArabic
            ? "فاكهة أو زبادي"
            : "Fruit or yogurt",

        cals: "150",

        protein: "5",

        carbs: "20",

        fats: "5",
      },
    ]);
  };

  // ==========================================
  // حذف وجبة
  // ==========================================

  const handleDeleteMeal = (index) => {
    setMeals((prevMeals) =>
      prevMeals.filter(
        (_, mealIndex) =>
          mealIndex !== index
      )
    );
  };

  // ==========================================
  // اعتماد وإرسال الخطة
  // ==========================================

  const handleSendToPatient = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setSentSuccess(false);

    // ------------------------------------------
    // التحقق من المريض
    // ------------------------------------------

    if (!selectedPatient) {
      setErrorMessage(
        isArabic
          ? "يرجى اختيار مريض قبل اعتماد الخطة."
          : "Please select a patient before approving the plan."
      );

      return;
    }

    // ------------------------------------------
    // التحقق من السعرات
    // ------------------------------------------

    if (
      !targetCalories ||
      Number(targetCalories) <= 0
    ) {
      setErrorMessage(
        isArabic
          ? "يرجى إدخال عدد صحيح للسعرات المستهدفة."
          : "Please enter valid target calories."
      );

      return;
    }

    // ------------------------------------------
    // التحقق من الوجبات
    // ------------------------------------------

    if (
      !meals ||
      meals.length === 0
    ) {
      setErrorMessage(
        isArabic
          ? "يجب إضافة وجبة واحدة على الأقل."
          : "At least one meal is required."
      );

      return;
    }

    // ------------------------------------------
    // التحقق من محتوى الوجبات
    // ------------------------------------------

    const invalidMeal =
      meals.some(
        (meal) =>
          !String(
            meal.type || ""
          ).trim() ||
          !String(
            meal.items || ""
          ).trim() ||
          Number(
            meal.cals || 0
          ) < 0 ||
          Number(
            meal.protein || 0
          ) < 0 ||
          Number(
            meal.carbs || 0
          ) < 0 ||
          Number(
            meal.fats || 0
          ) < 0
      );

    if (invalidMeal) {
      setErrorMessage(
        isArabic
          ? "يرجى التأكد من تعبئة جميع بيانات الوجبات والقيم الغذائية."
          : "Please make sure all meal and nutrition values are completed correctly."
      );

      return;
    }

    // ------------------------------------------
    // منع الضغط المتكرر
    // ------------------------------------------

    if (sending) {
      return;
    }

    setSending(true);

    try {
      // ==========================================
      // إنشاء الخطة
      // ==========================================

      const now =
        new Date().toISOString();

      const planId =
        `PLAN-${Date.now()}`;

      const dietPlan = {
        id: planId,

        patientId:
          String(selectedPatient.id),

        // ========================================
        // اسم الخطة
        // ========================================

        plan_name:
          isArabic
            ? "الخطة الغذائية العلاجية"
            : "Therapeutic Nutrition Plan",

        planName:
          isArabic
            ? "الخطة الغذائية العلاجية"
            : "Therapeutic Nutrition Plan",

        // ========================================
        // الطبيب
        // ========================================

        doctorName:
          doctorName,

        doctor_name:
          doctorName,

        // ========================================
        // السعرات
        // ========================================

        targetCalories:
          Number(targetCalories),

        totalCalories:
          totalCalories,

        calories:
          totalCalories,

        // ========================================
        // إجماليات التغذية
        // ========================================

        totalProtein:
          totalProtein,

        totalCarbs:
          totalCarbs,

        totalFats:
          totalFats,

        // ========================================
        // الوجبات
        // ========================================

        meals:
          meals.map(
            (meal, index) => ({
              id:
                `MEAL-${Date.now()}-${index}`,

              category:
                String(
                  meal.type || ""
                ).trim(),

              categoryEn:
                String(
                  meal.type || ""
                ).trim(),

              items:
                String(
                  meal.items || ""
                )
                  .split(
                    /\s*\+\s*|\s*,\s*/
                  )
                  .map(
                    (item) =>
                      item.trim()
                  )
                  .filter(Boolean),

              calories:
                Number(
                  meal.cals || 0
                ),

              protein:
                Number(
                  meal.protein || 0
                ),

              carbs:
                Number(
                  meal.carbs || 0
                ),

              fats:
                Number(
                  meal.fats || 0
                ),

              time:
                meal.time || "",

              icon:
                meal.icon ||
                "🍽️",
            })
          ),

        // ========================================
        // الحالة
        // ========================================

        status:
          "active",

        // ========================================
        // التواريخ
        // ========================================

        createdAt:
          now,

        updatedAt:
          now,
      };

      console.log(
        "📤 Sending diet plan:",
        dietPlan
      );

      // ==========================================
      // الحفظ في MySQL
      // ==========================================

      await updatePatientDietPlan(
        selectedPatient.id,
        dietPlan
      );

      // ==========================================
      // تحديث المرضى محليًا
      // ==========================================

      setPatients((prevPatients) =>
        prevPatients.map(
          (patient) =>
            String(patient.id) ===
            String(selectedPatient.id)
              ? {
                  ...patient,

                  dietPlan:
                    dietPlan,

                  diet_plan:
                    dietPlan,

                  assignedDoctor:
                    doctorName,

                  assigned_doctor:
                    doctorName,
                }
              : patient
        )
      );

      // ==========================================
      // نجاح
      // ==========================================

      setSentSuccess(true);

      console.log(
        "✅ Diet plan saved successfully for patient:",
        selectedPatient.id
      );

      setTimeout(() => {
        setSentSuccess(false);
      }, 4000);

    } catch (error) {
      console.error(
        "❌ Diet plan approval error:",
        error
      );

      setErrorMessage(
        isArabic
          ? "حدث خطأ أثناء حفظ الخطة الغذائية. تأكد من اتصال الخادم وقاعدة البيانات."
          : "An error occurred while saving the diet plan. Please check the server and database connection."
      );
    } finally {
      setSending(false);
    }
  };

  // ==========================================
  // لا يوجد مرضى
  // ==========================================

  if (
    !patients ||
    patients.length === 0
  ) {
    return (
      <div
        dir={
          isArabic
            ? "rtl"
            : "ltr"
        }
        className="
          min-h-[500px]
          flex
          items-center
          justify-center
        "
      >
        <div className="
          w-full
          max-w-xl
          bg-white
          dark:bg-slate-800
          rounded-3xl
          p-10
          border
          shadow-xl
          text-center
        ">
          <User className="
            w-12
            h-12
            mx-auto
            text-slate-300
            mb-4
          " />

          <h2 className="
            text-xl
            font-extrabold
            text-slate-800
            dark:text-white
          ">
            {isArabic
              ? "لا يوجد مرضى"
              : "No Patients Found"}
          </h2>

          <p className="
            text-sm
            text-slate-400
            mt-2
          ">
            {isArabic
              ? "يجب تسجيل مريض أولاً حتى تتمكن من إنشاء خطة غذائية."
              : "You need to register a patient before creating a diet plan."}
          </p>

          <button
            onClick={() =>
              navigateTo(
                "staff-patients"
              )
            }
            className="
              mt-6
              px-5
              py-3
              rounded-xl
              bg-emerald-500
              hover:bg-emerald-600
              text-white
              font-bold
              text-sm
            "
          >
            {isArabic
              ? "العودة إلى المرضى"
              : "Back to Patients"}
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // الصفحة
  // ==========================================

  return (
    <div
      dir={
        isArabic
          ? "rtl"
          : "ltr"
      }
      className="space-y-6"
    >
      {/* Header */}

      <div className="
        bg-white
        dark:bg-slate-800
        rounded-3xl
        p-6
        sm:p-8
        border
        border-slate-100
        dark:border-slate-700
        shadow-xl
        flex
        flex-col
        md:flex-row
        items-start
        md:items-center
        justify-between
        gap-6
      ">
        <div>
          <span className="
            inline-flex
            items-center
            gap-2
            text-xs
            font-bold
            text-emerald-600
            bg-emerald-50
            dark:bg-emerald-900/20
            px-3
            py-1.5
            rounded-full
            border
            border-emerald-200
            dark:border-emerald-800
          ">
            <Utensils className="w-3.5 h-3.5" />

            {isArabic
              ? "منشئ الخطط الغذائية العلاجية"
              : "Therapeutic Diet Builder"}
          </span>

          <h1 className="
            text-2xl
            sm:text-3xl
            font-extrabold
            text-slate-900
            dark:text-white
            mt-3
          ">
            {isArabic
              ? "إنشاء وتعديل الخطة الغذائية للمريض"
              : "Create & Edit Patient Diet Plan"}
          </h1>

          <p className="
            text-xs
            text-slate-400
            mt-2
          ">
            {isArabic
              ? "أنشئ خطة غذائية مخصصة ثم اعتمدها لإرسالها إلى حساب المريض."
              : "Create a personalized diet plan and approve it for the patient's account."}
          </p>
        </div>

        <button
          type="button"
          onClick={
            handleAiAutoGenerate
          }
          disabled={
            aiLoading ||
            sending
          }
          className="
            flex
            items-center
            gap-2
            px-5
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-teal-600
            to-emerald-500
            hover:from-teal-700
            hover:to-emerald-600
            disabled:opacity-60
            text-white
            font-extrabold
            text-xs
            shadow-lg
            transition-all
          "
        >
          <Sparkles
            className={`w-4 h-4 ${
              aiLoading
                ? "animate-spin"
                : ""
            }`}
          />

          <span>
            {aiLoading
              ? isArabic
                ? "جاري إنشاء الخطة..."
                : "Generating Plan..."
              : isArabic
                ? "اقتراح خطة بالذكاء الاصطناعي 🤖"
                : "AI Diet Generator 🤖"}
          </span>
        </button>
      </div>

      {/* Success */}

      {sentSuccess && (
        <div className="
          p-4
          rounded-2xl
          bg-emerald-50
          dark:bg-emerald-900/20
          text-emerald-800
          dark:text-emerald-300
          border
          border-emerald-200
          dark:border-emerald-800
          text-xs
          font-bold
          flex
          items-center
          gap-2
        ">
          <CheckCircle className="
            w-5
            h-5
            text-emerald-600
          " />

          <span>
            {isArabic
              ? "تم اعتماد الخطة الغذائية وحفظها في قاعدة البيانات وإرسالها للمريض بنجاح ✓"
              : "Diet plan approved, saved to the database, and sent to the patient successfully ✓"}
          </span>
        </div>
      )}

      {/* Error */}

      {errorMessage && (
        <div className="
          p-4
          rounded-2xl
          bg-red-50
          dark:bg-red-900/20
          text-red-700
          dark:text-red-300
          border
          border-red-200
          dark:border-red-800
          text-xs
          font-bold
          flex
          items-center
          gap-2
        ">
          <AlertTriangle className="
            w-5
            h-5
          " />

          <span>
            {errorMessage}
          </span>
        </div>
      )}

      {/* Selected Patient */}

      {selectedPatient && (
        <div className="
          bg-gradient-to-r
          from-slate-900
          via-slate-800
          to-teal-900
          rounded-3xl
          p-5
          sm:p-6
          text-white
          shadow-xl
        ">
          <div className="
            flex
            flex-col
            md:flex-row
            md:items-center
            justify-between
            gap-5
          ">
            <div className="
              flex
              items-center
              gap-4
            ">
              <div className="
                w-12
                h-12
                rounded-2xl
                bg-emerald-500/20
                border
                border-emerald-400/20
                flex
                items-center
                justify-center
              ">
                <User className="
                  w-6
                  h-6
                  text-emerald-300
                " />
              </div>

              <div>
                <p className="
                  text-[10px]
                  text-slate-300
                  font-bold
                ">
                  {isArabic
                    ? "المريض المحدد"
                    : "Selected Patient"}
                </p>

                <h2 className="
                  text-lg
                  font-extrabold
                ">
                  {selectedPatient.name}
                </h2>

                <p className="
                  text-xs
                  text-slate-300
                  mt-1
                ">
                  {selectedPatient.age || "—"}{" "}
                  {isArabic
                    ? "سنة"
                    : "years"}{" "}
                  • {selectedPatient.gender || "—"} •{" "}
                  {selectedPatient.weight || "—"} kg
                </p>
              </div>
            </div>

            <div className="
              px-4
              py-2
              rounded-xl
              bg-white/10
              border
              border-white/10
            ">
              <p className="
                text-[9px]
                text-slate-300
              ">
                {isArabic
                  ? "الطبيب المسؤول"
                  : "Assigned Doctor"}
              </p>

              <p className="
                text-xs
                font-bold
              ">
                {doctorName}
              </p>
            </div>
          </div>
        </div>
      )}

     {/* FORM */}

<form
  onSubmit={handleSendToPatient}
  className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-xl space-y-7"
>
  {/* Patient + Calories */}

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-b border-slate-100 dark:border-slate-700 pb-7">
    <div className="space-y-2">
      <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
        {isArabic ? "اختيار المريض" : "Select Patient"}
      </label>

      <select
        value={selectedPatientId}
        onChange={(e) => {
          setSelectedPatientId(e.target.value);
          setErrorMessage("");
        }}
        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
      >
        <option value="">
          {isArabic ? "اختر المريض..." : "Select patient..."}
        </option>

        {patients.map((patient) => (
          <option key={patient.id} value={patient.id}>
            {patient.name} ({patient.id}) —{" "}
            {patient.goal || (isArabic ? "بدون هدف" : "No goal")}
          </option>
        ))}
      </select>
    </div>

    <div className="space-y-2">
      <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
        <Flame className="w-4 h-4 text-orange-500" />

        {isArabic ? "السعرات المستهدفة" : "Target Calories"}

        <span className="text-slate-400">(kcal)</span>
      </label>

      <input
        type="number"
        min="1"
        required
        value={targetCalories}
        onChange={(e) => setTargetCalories(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
    </div>
  </div>

  {/* Nutrition Summary */}

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {/* Calories */}

    <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800">
      <div className="flex items-center gap-2">
        <Flame className="w-5 h-5 text-orange-500" />

        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
          {isArabic ? "إجمالي السعرات" : "Total Calories"}
        </span>
      </div>

      <p className="text-2xl font-extrabold text-orange-600 mt-2">
        {totalCalories}
        <span className="text-xs ml-1">kcal</span>
      </p>
    </div>

    {/* Protein */}

    <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-rose-500">
          PRO
        </span>

        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
          {isArabic ? "البروتين" : "Protein"}
        </span>
      </div>

      <p className="text-2xl font-extrabold text-rose-600 mt-2">
        {totalProtein}g
      </p>
    </div>

    {/* Carbs */}

    <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-blue-500">
          CARB
        </span>

        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
          {isArabic ? "الكربوهيدرات" : "Carbs"}
        </span>
      </div>

      <p className="text-2xl font-extrabold text-blue-600 mt-2">
        {totalCarbs}g
      </p>
    </div>

    {/* Fats */}

    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-emerald-500">
          FAT
        </span>

        <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
          {isArabic ? "الدهون الصحية" : "Healthy Fats"}
        </span>
      </div>

      <p className="text-2xl font-extrabold text-emerald-600 mt-2">
        {totalFats}g
      </p>
    </div>
  </div>

  {/* Meals */}

  <div className="space-y-4">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <Utensils className="w-5 h-5 text-emerald-500" />

          {isArabic
            ? "محتويات الوجبات والقيم الغذائية"
            : "Meals & Nutrition Values"}
        </h3>

        <p className="text-[11px] text-slate-400 mt-1">
          {isArabic
            ? "يمكن للطبيب تعديل السعرات والبروتين والكربوهيدرات والدهون لكل وجبة."
            : "The doctor can edit calories, protein, carbs and fats for each meal."}
        </p>
      </div>

      <button
        type="button"
        onClick={handleAddMeal}
        disabled={sending}
        className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-white font-bold text-xs flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Plus className="w-4 h-4" />

        {isArabic ? "إضافة وجبة" : "Add Meal"}
      </button>
    </div>

    <div className="space-y-4">
      {meals.map((meal, index) => (
        <div
          key={index}
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-7 gap-3">
            {/* Meal Type */}

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">
                {isArabic ? "نوع الوجبة" : "Meal Type"}
              </label>

              <input
                type="text"
                required
                value={meal.type}
                onChange={(e) =>
                  updateMeal(index, "type", e.target.value)
                }
                disabled={sending}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border text-xs font-bold text-slate-800 dark:text-white"
              />
            </div>

            {/* Meal Contents */}

            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-slate-400 mb-1">
                {isArabic ? "محتويات الوجبة" : "Meal Contents"}
              </label>

              <input
                type="text"
                required
                value={meal.items}
                onChange={(e) =>
                  updateMeal(index, "items", e.target.value)
                }
                disabled={sending}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border text-xs text-slate-800 dark:text-white"
              />
            </div>

            {/* Calories */}

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">
                {isArabic ? "السعرات" : "Calories"}
              </label>

              <input
                type="number"
                min="0"
                step="1"
                required
                value={meal.cals}
                onChange={(e) =>
                  updateMeal(index, "cals", e.target.value)
                }
                disabled={sending}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border text-xs font-bold text-orange-600"
              />
            </div>

            {/* Protein */}

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">
                {isArabic ? "البروتين (g)" : "Protein (g)"}
              </label>

              <input
                type="number"
                min="0"
                step="0.1"
                required
                value={meal.protein ?? ""}
                onChange={(e) =>
                  updateMeal(index, "protein", e.target.value)
                }
                disabled={sending}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border text-xs font-bold text-rose-600"
              />
            </div>

            {/* Carbs */}

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">
                {isArabic ? "الكربوهيدرات (g)" : "Carbs (g)"}
              </label>

              <input
                type="number"
                min="0"
                step="0.1"
                required
                value={meal.carbs ?? ""}
                onChange={(e) =>
                  updateMeal(index, "carbs", e.target.value)
                }
                disabled={sending}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border text-xs font-bold text-blue-600"
              />
            </div>

            {/* Fats */}

            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1">
                {isArabic ? "الدهون (g)" : "Fats (g)"}
              </label>

              <input
                type="number"
                min="0"
                step="0.1"
                required
                value={meal.fats ?? ""}
                onChange={(e) =>
                  updateMeal(index, "fats", e.target.value)
                }
                disabled={sending}
                className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border text-xs font-bold text-emerald-600"
              />
            </div>

            {/* Delete */}

            <div className="flex items-end">
              <button
                type="button"
                onClick={() => handleDeleteMeal(index)}
                disabled={meals.length === 1 || sending}
                className="w-full p-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-30 disabled:cursor-not-allowed"
                title={
                  isArabic ? "حذف الوجبة" : "Delete meal"
                }
              >
                <Trash2 className="w-4 h-4 mx-auto" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Existing Plan */}

  {(
    selectedPatient?.dietPlan?.status === "active" ||
    selectedPatient?.diet_plan?.status === "active"
  ) && (
    <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800">
      <div className="flex items-center gap-3">
        <FileText className="w-5 h-5 text-blue-600" />

        <div>
          <p className="text-xs font-bold text-blue-700 dark:text-blue-300">
            {isArabic
              ? "لدى هذا المريض خطة غذائية محفوظة مسبقًا"
              : "This patient already has a saved diet plan"}
          </p>

          <p className="text-[10px] text-blue-500 mt-1">
            {isArabic
              ? "عند الاعتماد سيتم تحديث الخطة الحالية بالخطة الجديدة."
              : "Approving will replace the current plan with the new one."}
          </p>
        </div>
      </div>
    </div>
  )}

  {/* Submit */}

  <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
    <button
      type="submit"
      disabled={
        sending ||
        aiLoading ||
        !selectedPatient
      }
      className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
    >
      {sending ? (
        <>
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />

          <span>
            {isArabic
              ? "جاري حفظ واعتماد الخطة..."
              : "Saving and approving plan..."}
          </span>
        </>
      ) : (
        <>
          <Send className="w-4 h-4" />

          <span>
            {isArabic
              ? "اعتماد وإرسال الخطة للمريض 🚀"
              : "Approve & Send to Patient 🚀"}
          </span>
        </>
      )}
    </button>
  </div>
</form>

{/* Back */}
      <div className="flex justify-start">
        <button
          type="button"
          onClick={() => navigateTo("staff-patients")}
          disabled={sending}
          className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-white font-bold text-xs flex items-center gap-2 disabled:opacity-50"
        >
          <ArrowRight className="w-4 h-4" />

          {isArabic
            ? "العودة إلى المرضى"
            : "Back to Patients"}
        </button>
      </div>

    </div>
  );
};