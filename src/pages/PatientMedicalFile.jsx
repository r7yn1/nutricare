import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

import {
  FileText,
  Upload,
  Image as ImageIcon,
  CheckCircle,
  Save,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

export const PatientMedicalFile = () => {
  const {
    lang,
    activePatient,
    uploadedLabs,
    setUploadedLabs,
    setPatients,
    setActivePatient,
    navigateTo,
  } = useApp();

  // ==========================================
  // حالات الصفحة
  // ==========================================

  const [clinicalNote, setClinicalNote] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);

  const [uploadFileName, setUploadFileName] = useState("");
  const [uploadNotes, setUploadNotes] = useState("");

  // ==========================================
  // تحميل ملاحظات المريض عند اختياره
  // ==========================================

  useEffect(() => {
    if (activePatient) {
      setClinicalNote(
        activePatient.clinicalNote ||
          activePatient.clinical_note ||
          ""
      );
    } else {
      setClinicalNote("");
    }

    setNoteSaved(false);
  }, [activePatient]);

  // ==========================================
  // لا يوجد مريض محدد
  // ==========================================

  if (!activePatient) {
    return (
      <div
        className="max-w-5xl mx-auto p-6"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-10 border shadow-xl text-center">
          <FileText className="w-12 h-12 mx-auto text-slate-300 mb-4" />

          <h2 className="text-xl font-bold text-slate-700 dark:text-white">
            {lang === "ar"
              ? "لا يوجد مريض محدد"
              : "No patient selected"}
          </h2>

          <p className="text-sm text-slate-400 mt-2">
            {lang === "ar"
              ? "يرجى العودة إلى قائمة المرضى واختيار مريض."
              : "Please return to the patient list and select a patient."}
          </p>

          <button
            onClick={() => navigateTo("staff-patients")}
            className="mt-5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm"
          >
            {lang === "ar"
              ? "العودة إلى المرضى"
              : "Back to Patients"}
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // حساب BMI
  // ==========================================

  const calculatedBMI =
    activePatient.height && activePatient.weight
      ? (
          Number(activePatient.weight) /
          Math.pow(Number(activePatient.height) / 100, 2)
        ).toFixed(1)
      : null;

  // ==========================================
  // حالة التقييم
  // ==========================================

  const evaluationStatus =
    activePatient.evaluation_status ||
    activePatient.status ||
    "pending";

  // ==========================================
  // هل تم اعتماد التقييم؟
  // ==========================================

  const isEvaluated =
    evaluationStatus === "approved";

  // ==========================================
  // رفع تحليل
  // ==========================================

  const handleUploadLab = (e) => {
    e.preventDefault();

    if (!uploadFileName.trim()) {
      return;
    }

    const newLab = {
      id: Date.now(),

      patientId: activePatient.id,

      name: uploadFileName.trim(),

      date: new Date().toISOString().split("T")[0],

      status:
        lang === "ar"
          ? "مكتمل"
          : "Completed",

      doctorNotes: uploadNotes.trim() || "",
    };

    setUploadedLabs((prev) => [
      newLab,
      ...prev,
    ]);

    setUploadFileName("");
    setUploadNotes("");
  };

  // ==========================================
  // حفظ ملاحظات الطبيب
  // ==========================================

  const handleSaveNote = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/patients/${activePatient.id}/evaluation`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            clinical_note: clinicalNote.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Failed to save clinical note"
        );
      }

      const updatedPatient = {
        ...activePatient,

        clinicalNote:
          clinicalNote.trim(),

        clinical_note:
          clinicalNote.trim(),
      };

      // تحديث قائمة المرضى
      setPatients((prevPatients) =>
        prevPatients.map((patient) =>
          String(patient.id) ===
          String(activePatient.id)
            ? {
                ...patient,
                ...updatedPatient,
              }
            : patient
        )
      );

      // تحديث المريض النشط
      setActivePatient(updatedPatient);

      setNoteSaved(true);

      setTimeout(() => {
        setNoteSaved(false);
      }, 3000);

    } catch (error) {
      console.error(
        "Save Clinical Note Error:",
        error
      );

      alert(
        lang === "ar"
          ? "حدث خطأ أثناء حفظ الملاحظات الطبية"
          : "Error saving clinical notes"
      );
    }
  };

  // ==========================================
  // ⭐ اعتماد تقييم الطبيب
  // ==========================================

  const handleCompleteEvaluation = async () => {
    if (!activePatient) {
      return;
    }

    // إذا تم الاعتماد مسبقاً
    if (isEvaluated) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/patients/${activePatient.id}/evaluation`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            // ⭐ الحالة الجديدة
            evaluation_status:
              "approved",

            // حالة الحساب
            status:
              "active",

            // ملاحظات الطبيب
            clinical_note:
              clinicalNote.trim(),

          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Failed to approve evaluation"
        );
      }

      // ========================================
      // المريض بعد الاعتماد
      // ========================================

      const updatedPatient = {

        ...activePatient,

        // ⭐ أهم شيء
        evaluation_status:
          "approved",

        status:
          "active",

        clinicalNote:
          clinicalNote.trim(),

        clinical_note:
          clinicalNote.trim(),

        evaluatedAt:
          new Date().toISOString(),

      };

      // ========================================
      // تحديث قائمة المرضى
      // ========================================

      setPatients((prevPatients) =>
        prevPatients.map(
          (patient) =>
            String(patient.id) ===
            String(activePatient.id)
              ? {
                  ...patient,
                  ...updatedPatient,
                }
              : patient
        )
      );

      // ========================================
      // تحديث المريض النشط
      // ========================================

      setActivePatient(
        updatedPatient
      );

      // ========================================
      // رسالة نجاح
      // ========================================

      alert(
        lang === "ar"
          ? "تم اعتماد تقييم المريض بنجاح ✓"
          : "Patient evaluation approved successfully ✓"
      );

    } catch (error) {

      console.error(
        "Complete Evaluation Error:",
        error
      );

      alert(
        lang === "ar"
          ? "حدث خطأ أثناء اعتماد تقييم المريض"
          : "Error approving patient evaluation"
      );
    }
  };

  // ==========================================
  // تحاليل هذا المريض فقط
  // ==========================================

  const patientLabs =
    uploadedLabs.filter(
      (lab) =>
        !lab.patientId ||
        String(lab.patientId) ===
          String(activePatient.id)
    );

  // ==========================================
  // الصفحة
  // ==========================================

  return (
    <div
      className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >

      {/* ======================================
          Top Actions
      ======================================= */}

      <div className="flex flex-wrap justify-end gap-3">

        <button
          onClick={
            handleCompleteEvaluation
          }
          disabled={isEvaluated}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl text-white font-extrabold text-sm shadow-md transition-all ${
            isEvaluated
              ? "bg-emerald-400 cursor-not-allowed"
              : "bg-emerald-500 hover:bg-emerald-600"
          }`}
        >

          <Stethoscope className="w-4 h-4" />

          {lang === "ar"
            ? isEvaluated
              ? "تم اعتماد التقييم ✓"
              : "اعتماد تقييم المريض ✓"
            : isEvaluated
              ? "Evaluation Approved ✓"
              : "Approve Patient Evaluation ✓"}

        </button>

      </div>

      {/* ======================================
          Header
      ======================================= */}

      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        <div className="space-y-2">

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">

            <FileText className="w-3.5 h-3.5" />

            <span>
              {lang === "ar"
                ? "الملف الطبي الشامل للمريض"
                : "Complete Patient Medical Record"}
            </span>

          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {activePatient.name} ({activePatient.id})
          </h1>

          <p className="text-xs text-slate-300">

            {activePatient.age || "—"}{" "}

            {lang === "ar"
              ? "سنة"
              : "years"}

            {" • "}

            {activePatient.gender || "—"}

            {" • "}

            {activePatient.phone || "—"}

            {" • "}

            {lang === "ar"
              ? "طبيب المتابعة:"
              : "Doctor:"}{" "}

            {activePatient.assignedDoctor ||
              activePatient.assigned_doctor ||
              (lang === "ar"
                ? "غير محدد"
                : "Not assigned")}

          </p>

        </div>

        <button
          onClick={() =>
            navigateTo("staff-patients")
          }
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold"
        >

          <ArrowRight className="w-4 h-4" />

          {lang === "ar"
            ? "العودة للمرضى"
            : "Back to Patients"}

        </button>

      </div>

      {/* ======================================
          Evaluation Status
      ======================================= */}

      <div
        className={
          isEvaluated
            ? "bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            : "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        }
      >

        <div className="flex items-center gap-4">

          <div
            className={
              isEvaluated
                ? "w-11 h-11 rounded-2xl bg-emerald-100 dark:bg-emerald-800 flex items-center justify-center text-emerald-600"
                : "w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-800 flex items-center justify-center text-amber-600"
            }
          >

            {isEvaluated ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <Stethoscope className="w-5 h-5" />
            )}

          </div>

          <div>

            <p
              className={
                isEvaluated
                  ? "text-xs text-emerald-600 font-bold"
                  : "text-xs text-amber-600 font-bold"
              }
            >
              {lang === "ar"
                ? "حالة تقييم الطبيب"
                : "Doctor Evaluation Status"}
            </p>

            <h3
              className={
                isEvaluated
                  ? "font-extrabold text-emerald-800 dark:text-emerald-300"
                  : "font-extrabold text-amber-800 dark:text-amber-300"
              }
            >

              {isEvaluated
                ? lang === "ar"
                  ? "تم اعتماد تقييم المريض"
                  : "Patient Evaluation Approved"
                : lang === "ar"
                  ? "بانتظار تقييم الطبيب"
                  : "Waiting for Doctor Evaluation"}

            </h3>

          </div>

        </div>

        {!isEvaluated && (

          <button
            onClick={
              handleCompleteEvaluation
            }
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold shadow-md"
          >

            {lang === "ar"
              ? "اعتماد تقييم المريض ✓"
              : "Approve Evaluation ✓"}

          </button>

        )}

      </div>

      {/* ======================================
          Vitals
      ======================================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Weight */}

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border shadow-md">

          <span className="text-xs text-slate-400 font-bold">
            {lang === "ar"
              ? "الوزن الحالي"
              : "Current Weight"}
          </span>

          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">

            {activePatient.weight || "—"}{" "}

            {activePatient.weight
              ? lang === "ar"
                ? "كجم"
                : "kg"
              : ""}

          </h3>

          <p className="text-[10px] text-emerald-600 font-semibold">

            {lang === "ar"
              ? "المستهدف: "
              : "Target: "}

            {activePatient.targetWeight ||
            activePatient.target_weight
              ? `${
                  activePatient.targetWeight ||
                  activePatient.target_weight
                } ${
                  lang === "ar"
                    ? "كجم"
                    : "kg"
                }`
              : lang === "ar"
                ? "لم يتم تحديده بعد"
                : "Not determined yet"}

          </p>

        </div>

        {/* BMI */}

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border shadow-md">

          <span className="text-xs text-slate-400 font-bold">
            {lang === "ar"
              ? "مؤشر BMI"
              : "BMI"}
          </span>

          <h3 className="text-2xl font-extrabold text-blue-600 mt-1">

            {isEvaluated
              ? calculatedBMI || "—"
              : "—"}

          </h3>

          <p className="text-[10px] text-slate-400 font-semibold">

            {lang === "ar"
              ? `الطول: ${
                  activePatient.height || "—"
                } سم`
              : `Height: ${
                  activePatient.height || "—"
                } cm`}

          </p>

        </div>

        {/* Visits */}

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border shadow-md">

          <span className="text-xs text-slate-400 font-bold">
            {lang === "ar"
              ? "عدد الزيارات"
              : "Visits Count"}
          </span>

          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">

            {isEvaluated
              ? activePatient.visitsCount ||
                activePatient.visits_count ||
                0
              : 0}{" "}

            {lang === "ar"
              ? "زيارات"
              : "visits"}

          </h3>

          <p className="text-[10px] text-slate-400 font-semibold">

            {lang === "ar"
              ? "تاريخ الانضمام: "
              : "Joined: "}

            {activePatient.created_at
              ? new Date(
                  activePatient.created_at
                ).toLocaleDateString(
                  lang === "ar"
                    ? "ar-YE"
                    : "en-US"
                )
              : activePatient.joinDate ||
                "—"}

          </p>

        </div>

        {/* Diagnosis */}

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border shadow-md">

          <span className="text-xs text-slate-400 font-bold">

            {lang === "ar"
              ? "التشخيص والهدف"
              : "Diagnosis & Goal"}

          </span>

          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mt-2">

            {isEvaluated
              ? activePatient.healthCondition ||
                activePatient.health_condition ||
                activePatient.goal ||
                (lang === "ar"
                  ? "لم يتم تحديد التشخيص والهدف بعد"
                  : "Not determined yet")
              : lang === "ar"
                ? "لم يتم التقييم بعد"
                : "Not evaluated yet"}

          </h3>

        </div>

      </div>

      {/* ======================================
          Medical Labs
      ======================================= */}

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border shadow-xl space-y-6">

        <div className="border-b pb-3">

          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">

            <Upload className="w-5 h-5 text-emerald-500" />

            {lang === "ar"
              ? "رفع صور وفحوصات التحاليل الطبية"
              : "Medical Test & Lab Report Upload"}

          </h3>

          <p className="text-xs text-slate-400 mt-1">

            {lang === "ar"
              ? "مستندات التحاليل، صور الأشعة، وفحوصات السكري والمختبر"
              : "Clinical lab test attachments and reports"}

          </p>

        </div>

        <form
          onSubmit={handleUploadLab}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-700/50 p-4 rounded-2xl border"
        >

          <div>

            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">

              {lang === "ar"
                ? "اسم التحليل / المستند"
                : "Report Name"}

            </label>

            <input
              type="text"
              required
              placeholder={
                lang === "ar"
                  ? "مثال: فحص السكر التراكمي"
                  : "e.g. HbA1c Lab Report"
              }
              value={uploadFileName}
              onChange={(e) =>
                setUploadFileName(
                  e.target.value
                )
              }
              className="w-full mt-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border text-xs"
            />

          </div>

          <div>

            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">

              {lang === "ar"
                ? "ملاحظة الطبيب"
                : "Doctor Notes"}

            </label>

            <input
              type="text"
              placeholder={
                lang === "ar"
                  ? "اختياري"
                  : "Optional"
              }
              value={uploadNotes}
              onChange={(e) =>
                setUploadNotes(
                  e.target.value
                )
              }
              className="w-full mt-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border text-xs"
            />

          </div>

          <div className="flex items-end">

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2"
            >

              <Upload className="w-4 h-4" />

              {lang === "ar"
                ? "رفع وحفظ الفحص"
                : "Save Report"}

            </button>

          </div>

        </form>

        {/* Labs */}

        {patientLabs.length === 0 ? (

          <div className="text-center py-10 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl">

            <ImageIcon className="w-10 h-10 mx-auto text-slate-300 mb-3" />

            <p className="text-sm font-bold text-slate-400">

              {lang === "ar"
                ? "لا توجد تحاليل أو مستندات مرفوعة لهذا المريض"
                : "No reports uploaded for this patient"}

            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {patientLabs.map((lab) => (

              <div
                key={lab.id}
                className="p-4 rounded-2xl border bg-white dark:bg-slate-700 space-y-2 shadow-sm"
              >

                <div className="flex items-center justify-between">

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {lab.status}
                  </span>

                  <span className="text-[10px] text-slate-400">
                    {lab.date}
                  </span>

                </div>

                <div className="flex items-center gap-2">

                  <ImageIcon className="w-5 h-5 text-emerald-600" />

                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    {lab.name}
                  </h4>

                </div>

                {lab.doctorNotes ? (

                  <p className="text-[11px] text-slate-500 italic bg-slate-50 dark:bg-slate-800 p-2 rounded-xl border">
                    "{lab.doctorNotes}"
                  </p>

                ) : (

                  <p className="text-[11px] text-slate-400">

                    {lang === "ar"
                      ? "لا توجد ملاحظات على هذا الفحص"
                      : "No notes for this report"}

                  </p>

                )}

              </div>

            ))}

          </div>

        )}

      </div>

      {/* ======================================
          Clinical Notes
      ======================================= */}

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border shadow-xl space-y-4">

        <div className="flex items-center justify-between border-b pb-3">

          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">

            <Stethoscope className="w-5 h-5 text-emerald-500" />

            {lang === "ar"
              ? "ملاحظات الأخصائي وتوصيات العلاج"
              : "Clinical Notes & Recommendations"}

          </h3>

          {noteSaved && (

            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full flex items-center gap-1">

              <CheckCircle className="w-4 h-4" />

              {lang === "ar"
                ? "تم الحفظ ✓"
                : "Saved ✓"}

            </span>

          )}

        </div>

        <textarea
          rows={5}
          value={clinicalNote}
          onChange={(e) =>
            setClinicalNote(
              e.target.value
            )
          }
          placeholder={
            lang === "ar"
              ? "اكتب ملاحظات الطبيب وتوصيات العلاج هنا..."
              : "Write clinical notes and treatment recommendations..."
          }
          className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-700 border text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
        />

        <div className="flex justify-end">

          <button
            onClick={handleSaveNote}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-md"
          >

            <Save className="w-4 h-4" />

            {lang === "ar"
              ? "حفظ الملاحظات الطبية"
              : "Save Clinical Notes"}

          </button>

        </div>

      </div>

    </div>
  );
};