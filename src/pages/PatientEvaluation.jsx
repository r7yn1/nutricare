import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Stethoscope,
  User,
  Activity,
  Target,
  HeartPulse,
  Pill,
  Apple,
  AlertTriangle,
  Save,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

export const PatientEvaluation = () => {
  const {
    lang,
    activePatient,
    setPatients,
    navigateTo,
  } = useApp();

  const isArabic = lang === "ar";

  // ==========================================
  // لا يوجد مريض محدد
  // ==========================================
  if (!activePatient) {
    return (
      <div
        className="min-h-[500px] flex items-center justify-center"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl border text-center">
          <User className="w-12 h-12 mx-auto mb-4 text-slate-300" />

          <h2 className="text-xl font-extrabold text-slate-800 dark:text-white">
            {isArabic
              ? "لا يوجد مريض محدد"
              : "No Patient Selected"}
          </h2>

          <p className="text-sm text-slate-400 mt-2">
            {isArabic
              ? "يرجى اختيار مريض أولاً من قائمة المرضى."
              : "Please select a patient first."}
          </p>

          <button
            onClick={() => navigateTo("staff-patients")}
            className="mt-5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm"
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
  // بيانات التقييم السابقة
  // ==========================================
  const previousEvaluation =
    activePatient.evaluation || {};

  // ==========================================
  // حالات النموذج
  // ==========================================
  const [diagnosis, setDiagnosis] = useState(
    previousEvaluation.diagnosis ||
      activePatient.healthCondition ||
      ""
  );

  const [goal, setGoal] = useState(
    previousEvaluation.goal ||
      activePatient.goal ||
      ""
  );

  const [targetWeight, setTargetWeight] = useState(
    previousEvaluation.targetWeight ||
      activePatient.targetWeight ||
      ""
  );

  const [activityLevel, setActivityLevel] = useState(
    previousEvaluation.activityLevel || ""
  );

  const [allergies, setAllergies] = useState(
    previousEvaluation.allergies || ""
  );

  const [medications, setMedications] = useState(
    previousEvaluation.medications || ""
  );

  const [dietHabits, setDietHabits] = useState(
    previousEvaluation.dietHabits || ""
  );

  const [clinicalNotes, setClinicalNotes] = useState(
    previousEvaluation.clinicalNotes || ""
  );

  const [recommendations, setRecommendations] = useState(
    previousEvaluation.recommendations || ""
  );

  const [evaluationSaved, setEvaluationSaved] =
    useState(false);

  // ==========================================
  // حساب BMI
  // ==========================================
  const bmi =
    activePatient.height &&
    activePatient.weight
      ? (
          Number(activePatient.weight) /
          Math.pow(
            Number(activePatient.height) / 100,
            2
          )
        ).toFixed(1)
      : null;

  // ==========================================
  // تصنيف BMI
  // ==========================================
  const getBMIStatus = () => {
    if (!bmi) {
      return isArabic
        ? "غير متاح"
        : "Not available";
    }

    const value = Number(bmi);

    if (value < 18.5) {
      return isArabic
        ? "نقص في الوزن"
        : "Underweight";
    }

    if (value < 25) {
      return isArabic
        ? "وزن طبيعي"
        : "Normal weight";
    }

    if (value < 30) {
      return isArabic
        ? "زيادة في الوزن"
        : "Overweight";
    }

    return isArabic
      ? "سمنة"
      : "Obesity";
  };

  // ==========================================
  // حفظ واعتماد التقييم
  // ==========================================
  const handleSaveEvaluation = (e) => {
    e.preventDefault();

    const evaluationData = {
      diagnosis: diagnosis.trim(),
      goal: goal.trim(),

      targetWeight:
        targetWeight !== ""
          ? Number(targetWeight)
          : null,

      activityLevel,

      allergies:
        allergies.trim(),

      medications:
        medications.trim(),

      dietHabits:
        dietHabits.trim(),

      clinicalNotes:
        clinicalNotes.trim(),

      recommendations:
        recommendations.trim(),

      bmi:
        bmi
          ? Number(bmi)
          : null,

      evaluatedAt:
        new Date().toISOString(),
    };

    const updatedPatient = {
      ...activePatient,

      healthCondition:
        diagnosis.trim() || null,

      goal:
        goal.trim() || null,

      targetWeight:
        targetWeight !== ""
          ? Number(targetWeight)
          : null,

      evaluation_status:
        "completed",

      evaluation:
        evaluationData,

      // حالة النظام
      status:
        "active",

      // الطبيب لم نحدده من هذه الصفحة
      assignedDoctor:
        activePatient.assignedDoctor ||
        null,
    };

    setPatients((prevPatients) =>
      prevPatients.map((patient) =>
        String(patient.id) ===
        String(activePatient.id)
          ? updatedPatient
          : patient
      )
    );

    setEvaluationSaved(true);

    setTimeout(() => {
      setEvaluationSaved(false);
    }, 4000);
  };

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="space-y-6"
    >
      {/* ======================================
          Header
      ======================================= */}
      <div
        className="
          bg-gradient-to-r
          from-slate-900
          via-slate-800
          to-teal-900
          rounded-3xl
          p-6
          sm:p-8
          text-white
          shadow-xl
          flex
          flex-col
          md:flex-row
          md:items-center
          justify-between
          gap-6
        "
      >
        <div className="space-y-3">
          <div
            className="
              inline-flex
              items-center
              gap-2
              px-3
              py-1
              rounded-full
              bg-emerald-500/20
              text-emerald-300
              text-xs
              font-bold
              border
              border-emerald-400/30
            "
          >
            <Stethoscope className="w-4 h-4" />

            <span>
              {isArabic
                ? "تقييم المريض"
                : "Patient Evaluation"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {isArabic
              ? "التقييم الطبي والتغذوي"
              : "Medical & Nutrition Evaluation"}
          </h1>

          <p className="text-sm text-slate-300">
            {isArabic
              ? "تقييم حالة المريض وتحديد التشخيص والهدف قبل إنشاء الخطة الغذائية."
              : "Evaluate the patient's condition and define the diagnosis and goals before creating the diet plan."}
          </p>
        </div>

        <div className="bg-white/10 border border-white/10 rounded-2xl p-4 min-w-[220px]">
          <p className="text-xs text-slate-300 mb-1">
            {isArabic
              ? "المريض"
              : "Patient"}
          </p>

          <h2 className="text-lg font-extrabold">
            {activePatient.name}
          </h2>

          <p className="text-xs text-slate-300 mt-1">
            {activePatient.age || "—"}{" "}
            {isArabic ? "سنة" : "years"}
            {" • "}
            {activePatient.gender || "—"}
          </p>
        </div>
      </div>

      {/* ======================================
          Current Status
      ======================================= */}
      <div
        className="
          bg-amber-50
          dark:bg-amber-900/20
          border
          border-amber-200
          dark:border-amber-800
          rounded-3xl
          p-5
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
            bg-amber-100
            dark:bg-amber-800
            flex
            items-center
            justify-center
            text-amber-600
          "
        >
          <Activity className="w-5 h-5" />
        </div>

        <div>
          <p className="text-xs font-bold text-amber-600">
            {isArabic
              ? "حالة التقييم"
              : "Evaluation Status"}
          </p>

          <h3 className="text-sm font-extrabold text-amber-800 dark:text-amber-300">
            {activePatient.evaluation_status ===
            "completed"
              ? isArabic
                ? "تم تقييم المريض — يمكنك تحديث التقييم"
                : "Patient evaluated — you can update the evaluation"
              : isArabic
              ? "بانتظار تقييم الطبيب"
              : "Waiting for doctor evaluation"}
          </h3>
        </div>
      </div>

      {/* ======================================
          Patient Vitals
      ======================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border shadow-md">
          <p className="text-xs text-slate-400 font-bold">
            {isArabic
              ? "الوزن الحالي"
              : "Current Weight"}
          </p>

          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {activePatient.weight || "—"}{" "}
            {activePatient.weight
              ? isArabic
                ? "كجم"
                : "kg"
              : ""}
          </h3>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border shadow-md">
          <p className="text-xs text-slate-400 font-bold">
            {isArabic
              ? "الطول"
              : "Height"}
          </p>

          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {activePatient.height || "—"}{" "}
            {activePatient.height
              ? isArabic
                ? "سم"
                : "cm"
              : ""}
          </h3>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border shadow-md">
          <p className="text-xs text-slate-400 font-bold">
            {isArabic
              ? "مؤشر كتلة الجسم BMI"
              : "BMI"}
          </p>

          <h3 className="text-2xl font-extrabold text-blue-600 mt-2">
            {bmi || "—"}
          </h3>

          <p className="text-[10px] text-slate-400 mt-1">
            {getBMIStatus()}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border shadow-md">
          <p className="text-xs text-slate-400 font-bold">
            {isArabic
              ? "الهدف الحالي"
              : "Current Goal"}
          </p>

          <h3 className="text-sm font-extrabold text-slate-800 dark:text-white mt-3">
            {goal ||
              (isArabic
                ? "لم يتم تحديده"
                : "Not determined")}
          </h3>
        </div>
      </div>

      {/* ======================================
          Evaluation Form
      ======================================= */}
      <form
        onSubmit={handleSaveEvaluation}
        className="space-y-6"
      >
        {/* Diagnosis & Goal */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border shadow-xl space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <HeartPulse className="w-5 h-5 text-emerald-500" />

              {isArabic
                ? "التشخيص والهدف العلاجي"
                : "Diagnosis & Treatment Goal"}
            </h2>

            <p className="text-xs text-slate-400 mt-1">
              {isArabic
                ? "حدد الحالة الصحية والهدف الأساسي للمريض."
                : "Define the patient's health condition and primary goal."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {isArabic
                  ? "التشخيص"
                  : "Diagnosis"}
              </label>

              <input
                type="text"
                required
                value={diagnosis}
                onChange={(e) =>
                  setDiagnosis(e.target.value)
                }
                placeholder={
                  isArabic
                    ? "مثال: نقص الوزن"
                    : "e.g. Underweight"
                }
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {isArabic
                  ? "الهدف الغذائي"
                  : "Nutrition Goal"}
              </label>

              <input
                type="text"
                required
                value={goal}
                onChange={(e) =>
                  setGoal(e.target.value)
                }
                placeholder={
                  isArabic
                    ? "مثال: زيادة الوزن بشكل صحي"
                    : "e.g. Healthy weight gain"
                }
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {isArabic
                  ? "الوزن المستهدف"
                  : "Target Weight"}
              </label>

              <input
                type="number"
                min="1"
                step="0.1"
                value={targetWeight}
                onChange={(e) =>
                  setTargetWeight(e.target.value)
                }
                placeholder={
                  isArabic
                    ? "مثال: 65"
                    : "e.g. 65"
                }
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                {isArabic
                  ? "مستوى النشاط البدني"
                  : "Physical Activity Level"}
              </label>

              <select
                value={activityLevel}
                onChange={(e) =>
                  setActivityLevel(e.target.value)
                }
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="">
                  {isArabic
                    ? "اختر مستوى النشاط"
                    : "Select activity level"}
                </option>

                <option value="sedentary">
                  {isArabic
                    ? "قليل جدًا"
                    : "Sedentary"}
                </option>

                <option value="light">
                  {isArabic
                    ? "خفيف"
                    : "Light"}
                </option>

                <option value="moderate">
                  {isArabic
                    ? "متوسط"
                    : "Moderate"}
                </option>

                <option value="high">
                  {isArabic
                    ? "مرتفع"
                    : "High"}
                </option>

                <option value="very_high">
                  {isArabic
                    ? "مرتفع جدًا"
                    : "Very High"}
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Medical Information */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border shadow-xl space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Pill className="w-5 h-5 text-blue-500" />

              {isArabic
                ? "المعلومات الصحية"
                : "Health Information"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />

                {isArabic
                  ? "الحساسية الغذائية"
                  : "Food Allergies"}
              </label>

              <textarea
                rows={4}
                value={allergies}
                onChange={(e) =>
                  setAllergies(e.target.value)
                }
                placeholder={
                  isArabic
                    ? "اذكر الأطعمة التي يعاني المريض من حساسية تجاهها..."
                    : "List any food allergies..."
                }
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-2">
                <Pill className="w-4 h-4 text-blue-500" />

                {isArabic
                  ? "الأدوية الحالية"
                  : "Current Medications"}
              </label>

              <textarea
                rows={4}
                value={medications}
                onChange={(e) =>
                  setMedications(e.target.value)
                }
                placeholder={
                  isArabic
                    ? "اذكر الأدوية المستخدمة حاليًا..."
                    : "List current medications..."
                }
                className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-2">
              <Apple className="w-4 h-4 text-emerald-500" />

              {isArabic
                ? "العادات الغذائية الحالية"
                : "Current Dietary Habits"}
            </label>

            <textarea
              rows={4}
              value={dietHabits}
              onChange={(e) =>
                setDietHabits(e.target.value)
              }
              placeholder={
                isArabic
                  ? "اكتب وصفًا مختصرًا لعادات المريض الغذائية..."
                  : "Describe the patient's current dietary habits..."
              }
              className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Clinical Notes */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border shadow-xl space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-emerald-500" />

              {isArabic
                ? "ملاحظات الطبيب والتوصيات"
                : "Clinical Notes & Recommendations"}
            </h2>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
              {isArabic
                ? "ملاحظات الطبيب"
                : "Clinical Notes"}
            </label>

            <textarea
              rows={5}
              value={clinicalNotes}
              onChange={(e) =>
                setClinicalNotes(e.target.value)
              }
              placeholder={
                isArabic
                  ? "اكتب الملاحظات الطبية الخاصة بالمريض..."
                  : "Write clinical notes..."
              }
              className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
              {isArabic
                ? "التوصيات العلاجية"
                : "Treatment Recommendations"}
            </label>

            <textarea
              rows={5}
              value={recommendations}
              onChange={(e) =>
                setRecommendations(e.target.value)
              }
              placeholder={
                isArabic
                  ? "اكتب توصيات العلاج والتغذية..."
                  : "Write treatment and nutrition recommendations..."
              }
              className="w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Save */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 border shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            {evaluationSaved && (
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                <CheckCircle className="w-5 h-5" />

                {isArabic
                  ? "تم حفظ واعتماد تقييم المريض بنجاح ✓"
                  : "Patient evaluation saved successfully ✓"}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                navigateTo("staff-patient-file")
              }
              className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-white font-bold text-sm flex items-center gap-2"
            >
              {isArabic ? (
                <>
                  <ArrowRight className="w-4 h-4" />
                  العودة للملف
                </>
              ) : (
                <>
                  <ArrowLeft className="w-4 h-4" />
                  Back to Medical File
                </>
              )}
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-lg flex items-center gap-2"
            >
              <Save className="w-4 h-4" />

              {isArabic
                ? "حفظ واعتماد التقييم"
                : "Save & Approve Evaluation"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};