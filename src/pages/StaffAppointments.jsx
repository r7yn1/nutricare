
import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
} from "lucide-react";

export const StaffAppointments = () => {
  const {
    lang,
    appointments,
    setAppointments,
  } = useApp();

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  // =====================================================
  // جلب جميع المواعيد من MySQL
  // =====================================================

  const loadAppointments = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/visits"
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
        "❌ Staff appointments load error:",
        error
      );

      alert(
        lang === "ar"
          ? "تعذر تحميل المواعيد من قاعدة البيانات."
          : "Failed to load appointments from database."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // تحميل المواعيد عند فتح الصفحة
  // =====================================================

  useEffect(() => {
    loadAppointments();
  }, []);

  // =====================================================
  // تحديث حالة الموعد
  // =====================================================

  const handleUpdateStatus = async (
    id,
    newStatus
  ) => {
    try {
      setUpdatingId(id);

      const response = await fetch(
        `http://localhost:5000/api/visits/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to update appointment"
        );
      }

      // تحديث الواجهة مباشرة
      setAppointments((prevAppointments) =>
        prevAppointments.map((appointment) =>
          appointment.id === id
            ? {
                ...appointment,
                status: newStatus,
                statusEn:
                  newStatus === "ملغي"
                    ? "Cancelled"
                    : newStatus === "مكتمل"
                    ? "Completed"
                    : "Confirmed",
              }
            : appointment
        )
      );

    } catch (error) {
      console.error(
        "❌ Status update error:",
        error
      );

      alert(
        error.message ||
          (lang === "ar"
            ? "حدث خطأ أثناء تحديث حالة الموعد."
            : "Failed to update appointment status.")
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // =====================================================
  // ألوان الحالة
  // =====================================================

  const getStatusClasses = (status) => {
    if (status === "ملغي") {
      return "bg-rose-50 text-rose-700 border border-rose-200";
    }

    if (status === "مكتمل") {
      return "bg-blue-50 text-blue-700 border border-blue-200";
    }

    return "bg-emerald-50 text-emerald-700 border border-emerald-200";
  };

  // =====================================================
  // الصفحة
  // =====================================================

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-xl">

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

          <div>

            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {lang === "ar"
                ? "إدارة وتقويم مواعيد العيادة"
                : "Clinic Appointment Schedule"}
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
              {lang === "ar"
                ? "جدول المواعيد والاستشارات"
                : "Appointment Queue & Calendar"}
            </h1>

            <p className="text-xs text-slate-400 mt-2">
              {lang === "ar"
                ? "جميع المواعيد المعروضة هنا محفوظة في قاعدة بيانات النظام."
                : "All appointments shown here are stored in the system database."}
            </p>

          </div>

          {/* Refresh */}

          <button
            type="button"
            onClick={loadAppointments}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-500 hover:text-white transition-colors text-xs font-bold disabled:opacity-50"
          >
            <RefreshCw
              className={`w-4 h-4 ${
                loading ? "animate-spin" : ""
              }`}
            />

            <span>
              {lang === "ar"
                ? "تحديث"
                : "Refresh"}
            </span>
          </button>

        </div>

      </div>

      {/* =================================================
          TABLE
      ================================================= */}

      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-xl overflow-hidden">

        <div className="overflow-x-auto">

          {/* Loading */}

          {loading ? (

            <div className="p-12 text-center">

              <RefreshCw className="w-8 h-8 mx-auto text-emerald-500 animate-spin mb-3" />

              <p className="text-sm text-slate-400">
                {lang === "ar"
                  ? "جاري تحميل المواعيد..."
                  : "Loading appointments..."}
              </p>

            </div>

          ) : appointments.length === 0 ? (

            /* Empty */

            <div className="p-12 text-center">

              <CalendarIcon className="w-12 h-12 mx-auto text-slate-300 mb-4" />

              <p className="text-sm font-bold text-slate-500">
                {lang === "ar"
                  ? "لا توجد مواعيد حاليًا"
                  : "No appointments found"}
              </p>

              <p className="text-xs text-slate-400 mt-1">
                {lang === "ar"
                  ? "ستظهر هنا المواعيد التي يحجزها المرضى."
                  : "Appointments booked by patients will appear here."}
              </p>

            </div>

          ) : (

            /* Table */

            <table className="w-full text-right text-xs dir-rtl">

              <thead>

                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-400 font-bold bg-slate-50 dark:bg-slate-700/50">

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "الرمز"
                      : "ID"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "اسم المريض"
                      : "Patient"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "التاريخ والوقت"
                      : "Date & Time"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "نوع الزيارة"
                      : "Mode"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "الأخصائي"
                      : "Doctor"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "الحالة"
                      : "Status"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "إجراءات"
                      : "Actions"}
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">

                {appointments.map((apt) => (

                  <tr
                    key={apt.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >

                    {/* ID */}

                    <td className="p-4 font-mono font-bold text-emerald-600">
                      {apt.id}
                    </td>

                    {/* Patient */}

                    <td className="p-4">

                      <div className="font-extrabold text-slate-900 dark:text-white">
                        {apt.patientName}
                      </div>

                      {apt.patientId && (
                        <div className="text-[10px] text-slate-400 mt-1">
                          ID: {apt.patientId}
                        </div>
                      )}

                    </td>

                    {/* Date + Time */}

                    <td className="p-4">

                      <div className="flex items-center gap-2 font-bold text-slate-700 dark:text-slate-300">

                        <CalendarIcon className="w-4 h-4 text-emerald-500 flex-shrink-0" />

                        <span>
                          {apt.date}
                        </span>

                      </div>

                      <div className="flex items-center gap-2 mt-1 text-slate-500">

                        <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />

                        <span>
                          {apt.time}
                        </span>

                      </div>

                    </td>

                    {/* Type */}

                    <td className="p-4">

                      <span className="text-slate-600 dark:text-slate-300 font-semibold">
                        {lang === "ar"
                          ? apt.type
                          : apt.typeEn ||
                            apt.type}
                      </span>

                    </td>

                    {/* Doctor */}

                    <td className="p-4">

                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        {apt.doctorName}
                      </span>

                    </td>

                    {/* Status */}

                    <td className="p-4">

                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${getStatusClasses(
                          apt.status
                        )}`}
                      >
                        {lang === "ar"
                          ? apt.status
                          : apt.statusEn ||
                            "Confirmed"}
                      </span>

                    </td>

                    {/* Actions */}

                    <td className="p-4">

                      <div className="flex items-center gap-2">

                        {/* Confirm */}

                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateStatus(
                              apt.id,
                              "مؤكد"
                            )
                          }
                          disabled={
                            updatingId === apt.id ||
                            apt.status === "مؤكد"
                          }
                          className="p-2 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                          title={
                            lang === "ar"
                              ? "تأكيد الموعد"
                              : "Confirm appointment"
                          }
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>

                        {/* Cancel */}

                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateStatus(
                              apt.id,
                              "ملغي"
                            )
                          }
                          disabled={
                            updatingId === apt.id ||
                            apt.status === "ملغي"
                          }
                          className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                          title={
                            lang === "ar"
                              ? "إلغاء الموعد"
                              : "Cancel appointment"
                          }
                        >
                          <XCircle className="w-4 h-4" />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </div>
  );
};
