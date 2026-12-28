import React, { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";

import {
  Utensils,
  CheckCircle2,
  Circle,
  Sparkles,
  Printer,
  Stethoscope,
  Flame,
  FileText,
} from "lucide-react";

export const PatientDietPlan = () => {
  const {
    lang,
    activePatient,
    mealsChecked,
    toggleMealCheck,
  } = useApp();

  const isArabic = lang === "ar";

  // ==========================================
  // AI Loading
  // ==========================================

  const [aiGenerating, setAiGenerating] = useState(false);

  // ==========================================
  // التأكد من وجود مريض نشط
  // ==========================================

  if (!activePatient) {
    return (
      <div
        dir={isArabic ? "rtl" : "ltr"}
        className="max-w-xl mx-auto mt-10 p-6 bg-white dark:bg-slate-800 rounded-3xl shadow text-center"
      >
        <Stethoscope className="w-12 h-12 mx-auto text-slate-300 mb-4" />

        <h2 className="font-bold text-xl text-slate-900 dark:text-white">
          {isArabic
            ? "لا يوجد مريض نشط"
            : "No active patient"}
        </h2>

        <p className="text-sm text-slate-400 mt-2">
          {isArabic
            ? "يرجى تسجيل الدخول بحساب المريض."
            : "Please log in with a patient account."}
        </p>
      </div>
    );
  }

  // ==========================================
  // الحصول على الخطة الغذائية
  // ==========================================
  // يدعم:
  // dietPlan
  // diet_plan
  // ==========================================

  const dietPlan =
    activePatient.dietPlan ||
    activePatient.diet_plan ||
    null;

  // ==========================================
  // التحقق من أن الخطة حقيقية وفعالة
  // ==========================================

  const hasRealDietPlan =
    dietPlan &&
    (
      dietPlan.status === "active" ||
      dietPlan.status === "approved" ||
      dietPlan.status === "completed"
    ) &&
    Array.isArray(dietPlan.meals) &&
    dietPlan.meals.length > 0;

  // ==========================================
  // حالة التقييم
  // ==========================================

  const evaluationStatus =
    activePatient.evaluation_status ||
    activePatient.evaluationStatus ||
    activePatient.status ||
    "pending";

  const isApproved =
    evaluationStatus === "approved" ||
    evaluationStatus === "completed" ||
    evaluationStatus === "evaluated" ||
    evaluationStatus === "active" ||
    activePatient.evaluation_status === "completed";

  // ==========================================
  // تجهيز الوجبات
  // ==========================================

  const mealsData = useMemo(() => {
    if (!dietPlan || !Array.isArray(dietPlan.meals)) {
      return [];
    }

    return dietPlan.meals.map((meal, index) => {
      // --------------------------------------
      // السعرات
      // --------------------------------------

      const calories = Number(
        meal.cals ??
          meal.calories ??
          0
      );

      // --------------------------------------
      // محتويات الوجبة
      // --------------------------------------

      let items = [];

      if (Array.isArray(meal.items)) {
        items = meal.items;
      } else if (
        typeof meal.items === "string"
      ) {
        items = meal.items
          .split(/\s*\+\s*|\s*,\s*/)
          .map((item) => item.trim())
          .filter(Boolean);
      }

      // --------------------------------------
      // اسم الوجبة
      // --------------------------------------

      const category =
        meal.category ||
        meal.type ||
        meal.name ||
        (isArabic
          ? `الوجبة ${index + 1}`
          : `Meal ${index + 1}`);

      // --------------------------------------
      // الاسم الإنجليزي
      // --------------------------------------

      const categoryEn =
        meal.categoryEn ||
        meal.typeEn ||
        meal.nameEn ||
        category;

      // --------------------------------------
      // ID ثابت للوجبة
      // --------------------------------------

      const mealId =
        meal.id ||
        `${dietPlan.id || "PLAN"}-MEAL-${index}`;

      return {
        ...meal,

        id: mealId,

        category,

        categoryEn,

        calories,

        items,

        protein:
          meal.protein ?? 0,

        carbs:
          meal.carbs ?? 0,

        fats:
          meal.fats ?? 0,

        time:
          meal.time || "",

        icon:
          meal.icon || "🍽️",
      };
    });
  }, [dietPlan, isArabic]);

  // ==========================================
  // لا توجد خطة غذائية
  // ==========================================

  if (!hasRealDietPlan) {
    return (
      <div
        dir={isArabic ? "rtl" : "ltr"}
        className="max-w-6xl mx-auto px-4 py-8"
      >
        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-8
            sm:p-10
            border
            border-slate-100
            dark:border-slate-700
            shadow-xl
            text-center
          "
        >
          {/* Icon */}

          <div
            className="
              w-20
              h-20
              mx-auto
              rounded-3xl
              bg-emerald-50
              dark:bg-emerald-900/20
              text-emerald-500
              flex
              items-center
              justify-center
              mb-6
            "
          >
            {isApproved ? (
              <Utensils className="w-10 h-10" />
            ) : (
              <Stethoscope className="w-10 h-10" />
            )}
          </div>

          {/* Title */}

          <h1
            className="
              text-2xl
              sm:text-3xl
              font-extrabold
              text-slate-900
              dark:text-white
              mb-3
            "
          >
            {isApproved
              ? "لم يتم إعداد الخطة الغذائية بعد"
              : isArabic
                ? "لا توجد خطة غذائية بعد"
                : "No diet plan yet"}
          </h1>

          {/* Description */}

          <p
            className="
              max-w-xl
              mx-auto
              text-sm
              sm:text-base
              text-slate-500
              dark:text-slate-400
              leading-relaxed
            "
          >
            {!isApproved
              ? isArabic
                ? "حسابك بانتظار تقييم الطبيب. بعد مراجعة بياناتك الصحية، سيقوم الطبيب بإعداد الخطة الغذائية المناسبة لك."
                : "Your account is waiting for the doctor's evaluation. After reviewing your health information, your doctor will prepare a suitable nutrition plan for you."
              : isArabic
                ? "تم اعتماد تقييمك، ولكن لم يتم إعداد الخطة الغذائية الخاصة بك بعد. ستظهر الخطة هنا بمجرد إعدادها من قبل الطبيب."
                : "Your evaluation has been approved, but your diet plan has not been prepared yet. It will appear here once your doctor prepares it."}
          </p>

          {/* Status */}

          <div className="mt-6 flex justify-center">
            <div
              className={`
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-xl
                text-sm
                font-bold
                ${
                  isApproved
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }
              `}
            >
              <span
                className={`
                  w-2
                  h-2
                  rounded-full
                  ${
                    isApproved
                      ? "bg-emerald-500"
                      : "bg-amber-500"
                  }
                `}
              />

              {isApproved
                ? isArabic
                  ? "تم اعتماد التقييم"
                  : "Evaluation Approved"
                : isArabic
                  ? "بانتظار تقييم الطبيب"
                  : "Waiting for Doctor Evaluation"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // إجمالي السعرات
  // ==========================================

  const totalCalories = mealsData.reduce(
    (total, meal) =>
      total + Number(meal.calories || 0),
    0
  );

  // ==========================================
  // إجمالي البروتين
  // ==========================================

  const totalProtein = mealsData.reduce(
    (total, meal) =>
      total +
      Number(
        String(meal.protein || 0)
          .replace("g", "")
      ),
    0
  );

  // ==========================================
  // إجمالي الكربوهيدرات
  // ==========================================

  const totalCarbs = mealsData.reduce(
    (total, meal) =>
      total +
      Number(
        String(meal.carbs || 0)
          .replace("g", "")
      ),
    0
  );

  // ==========================================
  // إجمالي الدهون
  // ==========================================

  const totalFats = mealsData.reduce(
    (total, meal) =>
      total +
      Number(
        String(meal.fats || 0)
          .replace("g", "")
      ),
    0
  );

  // ==========================================
  // اقتراح AI
  // ==========================================

  const triggerAiSuggestion = () => {
    setAiGenerating(true);

    setTimeout(() => {
      setAiGenerating(false);
    }, 2000);
  };

  // ==========================================
  // طباعة الخطة
  // ==========================================

  const handlePrint = () => {
    window.print();
  };

  // ==========================================
  // اسم الطبيب
  // ==========================================

  const doctorName =
    activePatient.assignedDoctor ||
    activePatient.assigned_doctor ||
    dietPlan.doctorName ||
    dietPlan.doctor_name ||
    (isArabic ? "الطبيب" : "Doctor");

  // ==========================================
  // تاريخ الخطة
  // ==========================================

  const formattedCreatedDate =
    dietPlan.createdAt
      ? new Date(
          dietPlan.createdAt
        ).toLocaleDateString(
          isArabic ? "ar-YE" : "en-US"
        )
      : "";

  // ==========================================
  // عرض الخطة
  // ==========================================

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="
        max-w-6xl
        mx-auto
        px-4
        py-8
        space-y-8
      "
      id="printable-report"
    >
      {/* ======================================
          Header
      ======================================= */}

      <div
        className="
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
        "
      >
        <div className="space-y-2">
          <span
            className="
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
            "
          >
            <Utensils className="w-3.5 h-3.5" />

            {isArabic
              ? "الخطة الغذائية المعتمدة"
              : "Approved Nutrition Plan"}
          </span>

          <h1
            className="
              text-2xl
              sm:text-3xl
              font-extrabold
              text-slate-900
              dark:text-white
            "
          >
            {isArabic
              ? "جدول وجباتك اليومي"
              : "Your Daily Diet Plan"}
          </h1>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isArabic
              ? `إجمالي السعرات المستهدفة: ${
                  dietPlan.targetCalories ||
                  totalCalories
                } سعرة حرارية`
              : `Target Daily Intake: ${
                  dietPlan.targetCalories ||
                  totalCalories
                } kcal`}
          </p>

          <p className="text-xs text-slate-400">
            {isArabic
              ? `تم إعداد الخطة بواسطة: ${doctorName}`
              : `Prepared by: ${doctorName}`}
          </p>
        </div>

        {/* Actions */}

        <div className="flex flex-wrap items-center gap-3">
          {/* AI */}

          <button
            onClick={triggerAiSuggestion}
            disabled={aiGenerating}
            className="
              flex
              items-center
              gap-2
              px-4
              py-2.5
              rounded-xl
              bg-gradient-to-r
              from-teal-600
              to-emerald-500
              hover:from-teal-700
              hover:to-emerald-600
              text-white
              text-xs
              font-bold
              shadow-lg
              transition-all
              disabled:opacity-70
            "
          >
            <Sparkles
              className={`
                w-4
                h-4
                ${
                  aiGenerating
                    ? "animate-spin"
                    : ""
                }
              `}
            />

            <span>
              {aiGenerating
                ? isArabic
                  ? "جاري الاقتراح..."
                  : "AI Generating..."
                : isArabic
                  ? "اقتراح بالذكاء الاصطناعي 🤖"
                  : "AI Suggestion 🤖"}
            </span>
          </button>

          {/* Print */}

          <button
            onClick={handlePrint}
            className="
              flex
              items-center
              gap-2
              px-4
              py-2.5
              rounded-xl
              bg-slate-100
              dark:bg-slate-700
              hover:bg-slate-200
              dark:hover:bg-slate-600
              text-slate-700
              dark:text-slate-200
              text-xs
              font-bold
              border
              border-slate-200
              dark:border-slate-600
            "
          >
            <Printer className="w-4 h-4" />

            <span>
              {isArabic
                ? "طباعة الخطة PDF"
                : "Print PDF"}
            </span>
          </button>
        </div>
      </div>

      {/* ======================================
          Plan Information
      ======================================= */}

      <div
        className="
          bg-gradient-to-r
          from-emerald-50
          to-teal-50
          dark:from-emerald-900/20
          dark:to-teal-900/20
          border
          border-emerald-200
          dark:border-emerald-800
          rounded-3xl
          p-5
        "
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="
                w-11
                h-11
                rounded-2xl
                bg-emerald-500
                text-white
                flex
                items-center
                justify-center
              "
            >
              <CheckCircle2 className="w-5 h-5" />
            </div>

            <div>
              <p className="text-xs text-emerald-600 font-bold">
                {isArabic
                  ? "حالة الخطة"
                  : "Plan Status"}
              </p>

              <h3 className="font-extrabold text-emerald-800 dark:text-emerald-300">
                {isArabic
                  ? "الخطة الغذائية معتمدة من الطبيب ✓"
                  : "Diet plan approved by your doctor ✓"}
              </h3>
            </div>
          </div>

          {formattedCreatedDate && (
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isArabic
                ? `تاريخ الخطة: ${formattedCreatedDate}`
                : `Created: ${formattedCreatedDate}`}
            </div>
          )}
        </div>
      </div>

      {/* ======================================
          Nutrition Summary
      ======================================= */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-4
        "
      >
        {/* Calories */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-5
            rounded-3xl
            border
            border-slate-100
            dark:border-slate-700
            shadow-md
            flex
            items-center
            gap-4
          "
        >
          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-amber-50
              dark:bg-amber-900/20
              text-amber-500
              flex
              items-center
              justify-center
              text-lg
            "
          >
            <Flame className="w-6 h-6" />
          </div>

          <div>
            <span className="text-xs text-slate-400 font-semibold">
              {isArabic
                ? "إجمالي السعرات"
                : "Total Calories"}
            </span>

            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {totalCalories}
              <span className="text-xs text-slate-400">
                {" "}kcal
              </span>
            </h4>
          </div>
        </div>

        {/* Protein */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-5
            rounded-3xl
            border
            border-slate-100
            dark:border-slate-700
            shadow-md
            flex
            items-center
            gap-4
          "
        >
          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-rose-50
              dark:bg-rose-900/20
              text-rose-500
              flex
              items-center
              justify-center
              font-bold
              text-sm
            "
          >
            PRO
          </div>

          <div>
            <span className="text-xs text-slate-400 font-semibold">
              {isArabic
                ? "البروتين"
                : "Protein"}
            </span>

            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {totalProtein}g
            </h4>
          </div>
        </div>

        {/* Carbs */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-5
            rounded-3xl
            border
            border-slate-100
            dark:border-slate-700
            shadow-md
            flex
            items-center
            gap-4
          "
        >
          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-blue-50
              dark:bg-blue-900/20
              text-blue-500
              flex
              items-center
              justify-center
              font-bold
              text-sm
            "
          >
            CARB
          </div>

          <div>
            <span className="text-xs text-slate-400 font-semibold">
              {isArabic
                ? "الكربوهيدرات"
                : "Carbs"}
            </span>

            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {totalCarbs}g
            </h4>
          </div>
        </div>

        {/* Fats */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-5
            rounded-3xl
            border
            border-slate-100
            dark:border-slate-700
            shadow-md
            flex
            items-center
            gap-4
          "
        >
          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-emerald-50
              dark:bg-emerald-900/20
              text-emerald-500
              flex
              items-center
              justify-center
              font-bold
              text-sm
            "
          >
            FAT
          </div>

          <div>
            <span className="text-xs text-slate-400 font-semibold">
              {isArabic
                ? "الدهون الصحية"
                : "Healthy Fats"}
            </span>

            <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {totalFats}g
            </h4>
          </div>
        </div>
      </div>

      {/* ======================================
          Meals
      ======================================= */}

      <div className="space-y-6">
        {mealsData.map((meal) => {
          const isChecked =
            Array.isArray(mealsChecked) &&
            mealsChecked.includes(meal.id);

          return (
            <div
              key={meal.id}
              className={`
                bg-white
                dark:bg-slate-800
                rounded-3xl
                p-6
                border
                shadow-lg
                transition-all
                ${
                  isChecked
                    ? "border-emerald-400 bg-emerald-50/20"
                    : "border-slate-100 dark:border-slate-700"
                }
              `}
            >
              {/* Meal Header */}

              <div
                className="
                  flex
                  flex-col
                  sm:flex-row
                  items-start
                  sm:items-center
                  justify-between
                  gap-4
                  border-b
                  border-slate-100
                  dark:border-slate-700
                  pb-4
                  mb-4
                "
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">
                    {meal.icon}
                  </span>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3
                        className="
                          text-lg
                          font-bold
                          text-slate-900
                          dark:text-white
                        "
                      >
                        {isArabic
                          ? meal.category
                          : meal.categoryEn}
                      </h3>

                      {meal.time && (
                        <span
                          className="
                            text-xs
                            font-semibold
                            px-2.5
                            py-0.5
                            rounded-full
                            bg-slate-100
                            dark:bg-slate-700
                            text-slate-600
                            dark:text-slate-300
                          "
                        >
                          {meal.time}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-400 mt-1">
                      {meal.calories} kcal

                      {Number(meal.protein) > 0 &&
                        ` • ${meal.protein}g Protein`}

                      {Number(meal.carbs) > 0 &&
                        ` • ${meal.carbs}g Carbs`}

                      {Number(meal.fats) > 0 &&
                        ` • ${meal.fats}g Fats`}
                    </p>
                  </div>
                </div>

                {/* Checklist */}

                <button
                  type="button"
                  onClick={() =>
                    toggleMealCheck(meal.id)
                  }
                  className={`
                    flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-xl
                    text-xs
                    font-bold
                    transition-all
                    ${
                      isChecked
                        ? "bg-emerald-500 text-white shadow-md"
                        : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-emerald-100"
                    }
                  `}
                >
                  {isChecked ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Circle className="w-4 h-4" />
                  )}

                  <span>
                    {isChecked
                      ? isArabic
                        ? "تم تناول الوجبة ✓"
                        : "Completed ✓"
                      : isArabic
                        ? "تم تناول الوجبة"
                        : "Mark as Eaten"}
                  </span>
                </button>
              </div>

              {/* Items */}

              {meal.items.length > 0 ? (
                <ul
                  className="
                    space-y-2
                    text-sm
                    text-slate-700
                    dark:text-slate-300
                  "
                >
                  {meal.items.map(
                    (item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="
                          flex
                          items-start
                          gap-2
                        "
                      >
                        <span className="text-emerald-500 font-bold">
                          •
                        </span>

                        <span>
                          {item}
                        </span>
                      </li>
                    )
                  )}
                </ul>
              ) : (
                <p className="text-sm text-slate-400">
                  {isArabic
                    ? "لم يتم تحديد محتويات الوجبة."
                    : "No meal contents specified."}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* ======================================
          Doctor Note
      ======================================= */}

      {(activePatient.clinicalNote ||
        activePatient.clinical_note) && (
        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-6
            border
            border-slate-100
            dark:border-slate-700
            shadow-xl
          "
        >
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-emerald-500" />

            <h3 className="font-extrabold text-slate-900 dark:text-white">
              {isArabic
                ? "ملاحظات الطبيب"
                : "Doctor's Notes"}
            </h3>
          </div>

          <p className="text-sm leading-7 text-slate-600 dark:text-slate-300 whitespace-pre-wrap">
            {activePatient.clinicalNote ||
              activePatient.clinical_note}
          </p>
        </div>
      )}
    </div>
  );
};