
import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

import {
  Calendar as CalendarIcon,
  Clock,
  Stethoscope,
  CheckCircle2,
  Video,
  MapPin,
} from "lucide-react";

export const PatientAppointments = () => {
  const {
    lang,
    appointments,
    setAppointments,
    activePatient,
  } = useApp();

  const [selectedDoctor, setSelectedDoctor] =
    useState("د. خالد العمري");

  const [selectedDate, setSelectedDate] =
    useState("2026-09-07");

  const [selectedTime, setSelectedTime] =
    useState("10:30");

  const [visitType, setVisitType] =
    useState("حضوري بالعيادة");

  const [showConfirmModal, setShowConfirmModal] =
    useState(false);

  const [confirmedRef, setConfirmedRef] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // ==========================================
  // الأطباء
  // ==========================================

  const doctorsList = [
    {
      name: "د. خالد العمري",
      nameEn: "Dr. Khaled Al-Omari",
      spec: "استشاري التغذية العلاجية وإدارة السكري",
    },
    {
      name: "د. نورة السعيد",
      nameEn: "Dr. Noura Al-Saeed",
      spec: "أخصائية التغذية الرياضية وجراحات السمنة",
    },
  ];

  // ==========================================
  // الأوقات المتاحة
  // ==========================================

  const availableSlots = [
    "09:30",
    "10:30",
    "11:45",
    "16:00",
    "17:30",
    "19:00",
  ];

  // ==========================================
  // جلب مواعيد المريض من MySQL
  // ==========================================

  useEffect(() => {
    const loadAppointments = async () => {
      if (!activePatient?.id) {
        setAppointments([]);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5000/api/visits/patient/${activePatient.id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.error ||
              data.message ||
              "Failed to load appointments"
          );
        }

        setAppointments(data.appointments || []);
      } catch (error) {
        console.error(
          "❌ Patient appointments load error:",
          error
        );

        setAppointments([]);
      }
    };

    loadAppointments();
  }, [activePatient?.id, setAppointments]);

  // ==========================================
  // حجز موعد جديد
  // ==========================================

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!activePatient?.id) {
      alert(
        lang === "ar"
          ? "لم يتم تحديد المريض الحالي."
          : "No active patient found."
      );

      return;
    }

    if (!selectedDate) {
      alert(
        lang === "ar"
          ? "يرجى اختيار تاريخ الموعد."
          : "Please select an appointment date."
      );

      return;
    }

    if (!selectedTime) {
      alert(
        lang === "ar"
          ? "يرجى اختيار وقت الموعد."
          : "Please select an appointment time."
      );

      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/visits",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            patient_id: Number(activePatient.id),
            visit_date: selectedDate,
            visit_time: selectedTime,
            doctor_name: selectedDoctor,
            visit_type: visitType,
            status: "مؤكد",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to book appointment"
        );
      }

      const newAppointment = data.appointment;

      setAppointments((prev) => [
        newAppointment,
        ...prev,
      ]);

      setConfirmedRef(newAppointment.id);

      setShowConfirmModal(true);
    } catch (error) {
      console.error(
        "❌ Booking error:",
        error
      );

      alert(
        error.message ||
          (lang === "ar"
            ? "حدث خطأ أثناء حجز الموعد."
            : "Failed to book appointment.")
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // شكل حالة الموعد
  // ==========================================

  const getStatusClasses = (status) => {
    if (status === "ملغي") {
      return "bg-rose-100 text-rose-700";
    }

    if (status === "مكتمل") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-emerald-100 text-emerald-800";
  };

  // ==========================================
  // الصفحة
  // ==========================================

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-xl space-y-2">

        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          {lang === "ar"
            ? "حجز موعد استشارة جديدة"
            : "Book Clinical Consultation"}
        </span>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === "ar"
            ? "اختر الأخصائي والتاريخ والوقت المناسب"
            : "Select Doctor, Date & Time Slot"}
        </h1>

      </div>

      {/* ==========================================
          MAIN CONTENT
      ========================================== */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ========================================
            BOOKING FORM
        ======================================== */}

        <form
          onSubmit={handleBooking}
          className="lg:col-span-2 space-y-6"
        >

          {/* ======================================
              STEP 1: DOCTOR
          ====================================== */}

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-lg space-y-4">

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">

              <Stethoscope className="w-4 h-4 text-emerald-500" />

              <span>
                {lang === "ar"
                  ? "1. اختر أخصائي التغذية"
                  : "1. Select Nutrition Specialist"}
              </span>

            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {doctorsList.map((doc) => (

                <div
                  key={doc.name}
                  onClick={() =>
                    setSelectedDoctor(doc.name)
                  }
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedDoctor === doc.name
                      ? "border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/40"
                      : "border-slate-200 dark:border-slate-600 hover:border-emerald-300"
                  }`}
                >

                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {lang === "ar"
                      ? doc.name
                      : doc.nameEn}
                  </h4>

                  <p className="text-[10px] text-slate-500 mt-1">
                    {doc.spec}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* ======================================
              STEP 2: TYPE + DATE
          ====================================== */}

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-lg space-y-4">

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">

              <CalendarIcon className="w-4 h-4 text-emerald-500" />

              <span>
                {lang === "ar"
                  ? "2. نوع الاستشارة والتاريخ"
                  : "2. Consultation Mode & Date"}
              </span>

            </h3>

            {/* نوع الزيارة */}

            <div className="grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() =>
                  setVisitType("حضوري بالعيادة")
                }
                className={`p-3 rounded-2xl border-2 text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  visitType === "حضوري بالعيادة"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300"
                }`}
              >

                <MapPin className="w-4 h-4 text-emerald-600" />

                <span>
                  {lang === "ar"
                    ? "حضوري بالعيادة"
                    : "In-Clinic Visit"}
                </span>

              </button>

              <button
                type="button"
                onClick={() =>
                  setVisitType(
                    "استشارة فيديو أونلاين"
                  )
                }
                className={`p-3 rounded-2xl border-2 text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  visitType ===
                  "استشارة فيديو أونلاين"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300"
                }`}
              >

                <Video className="w-4 h-4 text-emerald-600" />

                <span>
                  {lang === "ar"
                    ? "استشارة فيديو أونلاين"
                    : "Online Video"}
                </span>

              </button>

            </div>

            {/* التاريخ */}

            <div className="space-y-1">

              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {lang === "ar"
                  ? "تاريخ الموعد"
                  : "Date"}
              </label>

              <input
                type="date"
                required
                value={selectedDate}
                min={
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  setSelectedDate(e.target.value)
                }
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm font-bold text-slate-800 dark:text-white"
              />

            </div>

          </div>

          {/* ======================================
              STEP 3: TIME
          ====================================== */}

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-lg space-y-4">

            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">

              <Clock className="w-4 h-4 text-emerald-500" />

              <span>
                {lang === "ar"
                  ? "3. اختر الوقت المتاح"
                  : "3. Select Time Slot"}
              </span>

            </h3>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">

              {availableSlots.map((slot) => (

                <button
                  type="button"
                  key={slot}
                  onClick={() =>
                    setSelectedTime(slot)
                  }
                  className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                    selectedTime === slot
                      ? "bg-emerald-500 text-white shadow-md"
                      : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-100"
                  }`}
                >
                  {slot}
                </button>

              ))}

            </div>

            {/* حجز */}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-xl shadow-emerald-500/30 transition-all mt-4"
            >
              {loading
                ? lang === "ar"
                  ? "جاري الحجز..."
                  : "Booking..."
                : lang === "ar"
                ? "تأكيد وحجز الموعد الآن 📅"
                : "Confirm & Book Appointment 📅"}
            </button>

          </div>

        </form>

        {/* ========================================
            MY APPOINTMENTS
        ======================================== */}

        <div className="space-y-6">

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-lg space-y-4">

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-3">
              {lang === "ar"
                ? "مواعيدي المسجلة"
                : "My Registered Appointments"}
            </h3>

            <div className="space-y-3">

              {appointments.length === 0 ? (

                <div className="text-center py-8">

                  <CalendarIcon className="w-10 h-10 mx-auto text-slate-300 mb-3" />

                  <p className="text-xs text-slate-400">
                    {lang === "ar"
                      ? "لا توجد مواعيد مسجلة"
                      : "No appointments found"}
                  </p>

                </div>

              ) : (

                appointments.map((apt) => (

                  <div
                    key={apt.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 space-y-2 border border-slate-200 dark:border-slate-600"
                  >

                    <div className="flex items-center justify-between">

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusClasses(
                          apt.status
                        )}`}
                      >
                        {lang === "ar"
                          ? apt.status
                          : apt.statusEn ||
                            "Confirmed"}
                      </span>

                      <span className="text-[10px] font-mono text-slate-400">
                        {apt.id}
                      </span>

                    </div>

                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                      {apt.doctorName}
                    </h4>

                    <p className="text-[11px] text-slate-500">
                      {apt.date} • {apt.time}
                    </p>

                    <p className="text-[10px] font-semibold text-emerald-600">
                      {apt.type}
                    </p>

                  </div>

                ))

              )}

            </div>

          </div>

        </div>

      </div>

      {/* ==========================================
          CONFIRMATION MODAL
      ========================================== */}

      {showConfirmModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-md w-full text-center space-y-4 border border-slate-200 dark:border-slate-700 shadow-2xl">

            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">

              <CheckCircle2 className="w-10 h-10" />

            </div>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {lang === "ar"
                ? "تم تأكيد حجز الموعد بنجاح! 🎉"
                : "Appointment Confirmed! 🎉"}
            </h3>

            <p className="text-xs text-slate-500">
              {lang === "ar"
                ? `رقم الموعد: ${confirmedRef}`
                : `Reference ID: ${confirmedRef}`}
            </p>

            <button
              onClick={() =>
                setShowConfirmModal(false)
              }
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-sm transition-colors"
            >
              {lang === "ar"
                ? "حسناً، العودة للمواعيد"
                : "Done"}
            </button>

          </div>

        </div>

      )}

    </div>
  );
};
