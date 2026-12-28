
import React from "react";
import { useApp } from "../context/AppContext";

import {
  Users,
  Calendar,
  UserPlus,
  Activity,
  DollarSign,
  Bell,
  Plus,
  Stethoscope,
  FileText,
  BarChart3,
  MessageCircle,
  ClipboardList,
} from "lucide-react";

export const StaffDashboard = () => {
  const {
    lang,
    navigateTo,
    patients,
    appointments,
    notifications,
    setActivePatientId,
  } = useApp();



  

 
  // ==========================================
  // المستخدم الحالي
  // ==========================================

  const currentUser = (() => {
    try {
      return JSON.parse(
        localStorage.getItem("currentUser") || "null"
      );
    } catch (error) {
      console.error(
        "❌ Error reading current user:",
        error
      );

      return null;
    }
  })();

  // توحيد قيمة الدور
  const currentRole = String(
    currentUser?.role || ""
  )
    .trim()
    .toLowerCase();

  // ==========================================
  // تحديد نوع الموظف
  // ==========================================

  const isAdmin =
    currentRole === "admin";

  const isNutritionist =
    currentRole === "nutritionist";

  const isReceptionist =
    currentRole === "receptionist";

  // ==========================================
  // اسم الموظف
  // ==========================================

  const staffName =
    currentUser?.full_name ||
    (isNutritionist
      ? lang === "ar"
        ? "أخصائي التغذية"
        : "Nutritionist"
      : isReceptionist
      ? lang === "ar"
        ? "موظف الاستقبال"
        : "Receptionist"
      : isAdmin
      ? lang === "ar"
        ? "مدير النظام"
        : "System Administrator"
      : lang === "ar"
      ? "الموظف"
      : "Staff");



  

  // ==========================================
  // فتح ملف مريض محدد
  // ==========================================

  const openPatientFile = (patientId) => {
    setActivePatientId(
      String(patientId)
    );

    navigateTo(
      "staff-patient-file"
    );
  };

  // ==========================================
  // آخر المرضى
  // ==========================================

  const latestPatients =
    [...patients].slice(0, 5);

  // ==========================================
  // إجمالي المرضى
  // ==========================================

  const totalPatients =
    patients.length;

  // ==========================================
  // المرضى الجدد خلال آخر 7 أيام
  // ==========================================

  const newPatients =
    patients.filter((patient) => {

      if (
        !patient.created_at &&
        !patient.joinDate
      ) {
        return false;
      }

      const date = new Date(
        patient.created_at ||
          patient.joinDate
      );

      const now =
        new Date();

      const diff =
        now.getTime() -
        date.getTime();

      const sevenDays =
        7 *
        24 *
        60 *
        60 *
        1000;

      return (
        diff >= 0 &&
        diff <= sevenDays
      );
    }).length;

  // ==========================================
  // حساب BMI
  // ==========================================

  const bmiValues =
    patients
      .map((patient) => {

        const weight =
          Number(
            patient.weight
          );

        const height =
          Number(
            patient.height
          );

        if (
          !weight ||
          !height ||
          height <= 0
        ) {
          return null;
        }

        return (
          weight /
          Math.pow(
            height / 100,
            2
          )
        );
      })
      .filter(Boolean);

  // ==========================================
  // متوسط BMI
  // ==========================================

  const averageBMI =
    bmiValues.length > 0
      ? (
          bmiValues.reduce(
            (sum, bmi) =>
              sum + bmi,
            0
          ) /
          bmiValues.length
        ).toFixed(1)
      : "—";

  // ==========================================
  // توزيع BMI
  // ==========================================

  const bmiDistribution = {
    overweight: 0,
    normal: 0,
    underweight: 0,
  };

  bmiValues.forEach(
    (bmi) => {

      if (bmi < 18.5) {
        bmiDistribution.underweight++;
      } else if (bmi < 25) {
        bmiDistribution.normal++;
      } else {
        bmiDistribution.overweight++;
      }
    }
  );

  const bmiTotal =
    bmiValues.length;

  const bmiPercent = (
    value
  ) => {

    if (!bmiTotal) {
      return 0;
    }

    return Math.round(
      (value / bmiTotal) *
        100
    );
  };

  // ==========================================
  // الصفحة
  // ==========================================

  return (
    <div
      dir={
        lang === "ar"
          ? "rtl"
          : "ltr"
      }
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
          items-start
          md:items-center
          justify-between
          gap-6
        "
      >

        <div className="space-y-2">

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

            <Stethoscope className="w-3.5 h-3.5" />

            <span>
              {isNutritionist
                ? lang === "ar"
                  ? "لوحة أخصائي التغذية"
                  : "Nutritionist Dashboard"
                : isReceptionist
                ? lang === "ar"
                  ? "لوحة موظف الاستقبال"
                  : "Reception Dashboard"
                : lang === "ar"
                ? "لوحة الموظف"
                : "Staff Dashboard"}
            </span>

          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">

            {lang === "ar"
              ? `مرحبًا، ${staffName}`
              : `Welcome, ${staffName}`}

          </h1>

          <p className="text-xs sm:text-sm text-slate-300">

            {isNutritionist
              ? lang === "ar"
                ? "متابعة الحالات وخطط التغذية والملفات الطبية"
                : "Manage patients, nutrition plans and medical files"
              : isReceptionist
              ? lang === "ar"
                ? "متابعة المرضى والمواعيد والتواصل مع الحالات"
                : "Manage patients, appointments and communication"
              : lang === "ar"
              ? "متابعة شاملة للحالات والمواعيد والتقارير اليومية"
              : "Overview of patients, appointments and reports"}

          </p>

        </div>

        {/* ======================================
            Header Buttons
        ======================================= */}

        <div className="flex flex-wrap gap-3">

          {/* Nutritionist */}

          {isNutritionist && (
            <>
              <button
                type="button"
                onClick={() => {
                  setActivePatientId(null);

                  navigateTo(
                    "staff-diet-builder"
                  );
                }}
                className="
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2.5
                  rounded-xl
                  bg-emerald-500
                  hover:bg-emerald-600
                  text-white
                  text-xs
                  font-bold
                  shadow-lg
                  transition-all
                "
              >

                <Plus className="w-4 h-4" />

                <span>
                  {lang === "ar"
                    ? "إنشاء خطة غذائية جديدة"
                    : "Create New Diet Plan"}
                </span>

              </button>

              <button
                type="button"
                onClick={() => {
                  navigateTo(
                    "staff-analytics"
                  );
                }}
                className="
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2.5
                  rounded-xl
                  bg-white/10
                  hover:bg-white/20
                  text-white
                  text-xs
                  font-bold
                  border
                  border-white/20
                "
              >

                <BarChart3 className="w-4 h-4 text-emerald-400" />

                <span>
                  {lang === "ar"
                    ? "تحليل البيانات المتقدم"
                    : "Advanced Analytics"}
                </span>

              </button>
            </>
          )}

          {/* Receptionist */}

          {isReceptionist && (
            <>
              <button
                type="button"
                onClick={() => {
                  navigateTo(
                    "staff-appointments"
                  );
                }}
                className="
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2.5
                  rounded-xl
                  bg-white/10
                  hover:bg-white/20
                  text-white
                  text-xs
                  font-bold
                  border
                  border-white/20
                "
              >

                <Calendar className="w-4 h-4 text-emerald-400" />

                <span>
                  {lang === "ar"
                    ? "إدارة المواعيد"
                    : "Manage Appointments"}
                </span>

              </button>

              <button
                type="button"
                onClick={() => {
                  navigateTo(
                    "staff-payments"
                  );
                }}
                className="
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2.5
                  rounded-xl
                  bg-emerald-500
                  hover:bg-emerald-600
                  text-white
                  text-xs
                  font-bold
                  shadow-lg
                  transition-all
                "
              >

                <DollarSign className="w-4 h-4" />

                <span>
                  {lang === "ar"
                    ? "إدارة المدفوعات"
                    : "Manage Payments"}
                </span>

              </button>
            </>
          )}

          {/* Admin */}

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                navigateTo(
                  "staff-payments"
                );
              }}
              className="
                flex
                items-center
                gap-2
                px-4
                py-2.5
                rounded-xl
                bg-emerald-500
                hover:bg-emerald-600
                text-white
                text-xs
                font-bold
                shadow-lg
                transition-all
              "
            >

              <DollarSign className="w-4 h-4" />

              <span>
                {lang === "ar"
                  ? "إدارة المدفوعات"
                  : "Manage Payments"}
              </span>

            </button>
          )}

        </div>

      </div>

      {/* ======================================
          Navigation
      ======================================= */}

      <div
        className="
          grid
          grid-cols-2
          sm:grid-cols-4
          md:grid-cols-8
          gap-2
          bg-white
          dark:bg-slate-800
          p-2
          rounded-2xl
          border
          shadow-sm
        "
      >

        {/* Dashboard */}

        <button
          type="button"
          onClick={() => {
            navigateTo(
              "staff-dash"
            );
          }}
          className="
            p-2.5
            rounded-xl
            bg-emerald-500
            text-white
            font-bold
            text-xs
          "
        >
          {lang === "ar"
            ? "الرئيسية"
            : "Dashboard"}
        </button>

        {/* Patients */}

        <button
          type="button"
          onClick={() => {
            navigateTo(
              "staff-patients"
            );
          }}
          className="
            p-2.5
            rounded-xl
            hover:bg-slate-100
            dark:hover:bg-slate-700
            text-slate-700
            dark:text-slate-200
            font-bold
            text-xs
          "
        >
          {lang === "ar"
            ? "إدارة المرضى"
            : "Patients"}
        </button>

        {/* Medical File */}

        {isNutritionist && (
          <button
            type="button"
            onClick={() => {
              navigateTo(
                "staff-patient-file"
              );
            }}
            className="
              p-2.5
              rounded-xl
              hover:bg-slate-100
              dark:hover:bg-slate-700
              text-slate-700
              dark:text-slate-200
              font-bold
              text-xs
            "
          >
            {lang === "ar"
              ? "ملف المريض"
              : "Medical File"}
          </button>
        )}

        {/* Appointments */}

        {(isNutritionist ||
          isReceptionist ||
          isAdmin) && (
          <button
            type="button"
            onClick={() => {
              navigateTo(
                "staff-appointments"
              );
            }}
            className="
              p-2.5
              rounded-xl
              hover:bg-slate-100
              dark:hover:bg-slate-700
              text-slate-700
              dark:text-slate-200
              font-bold
              text-xs
            "
          >
            {lang === "ar"
              ? "المواعيد"
              : "Appointments"}
          </button>
        )}

        {/* Payments */}

        {(isNutritionist ||
          isReceptionist ||
          isAdmin) && (
          <button
            type="button"
            onClick={() => {
              navigateTo(
                "staff-payments"
              );
            }}
            className="
              p-2.5
              rounded-xl
              hover:bg-emerald-50
              dark:hover:bg-emerald-900/20
              text-slate-700
              dark:text-slate-200
              font-bold
              text-xs
              transition-colors
            "
          >

            <span className="inline-flex items-center justify-center gap-1">

              <DollarSign
                className="
                  w-3.5
                  h-3.5
                  text-emerald-500
                "
              />

              {lang === "ar"
                ? "المدفوعات"
                : "Payments"}

            </span>

          </button>
        )}

        {/* Patient Chats */}

        {(isNutritionist ||
          isReceptionist) && (
          <button
            type="button"
            onClick={() => {
              navigateTo(
                "staff-chat"
              );
            }}
            className="
              p-2.5
              rounded-xl
              hover:bg-emerald-50
              dark:hover:bg-emerald-900/20
              text-slate-700
              dark:text-slate-200
              font-bold
              text-xs
              transition-colors
            "
          >

            <span className="inline-flex items-center justify-center gap-1">

              <MessageCircle
                className="
                  w-3.5
                  h-3.5
                  text-emerald-500
                "
              />

              {lang === "ar"
                ? "محادثات المرضى"
                : "Patient Chats"}

            </span>

          </button>
        )}

        {/* Diet Builder */}

        {isNutritionist && (
          <button
            type="button"
            onClick={() => {
              navigateTo(
                "staff-diet-builder"
              );
            }}
            className="
              p-2.5
              rounded-xl
              hover:bg-slate-100
              dark:hover:bg-slate-700
              text-slate-700
              dark:text-slate-200
              font-bold
              text-xs
            "
          >
            <span className="inline-flex items-center gap-1">

              <ClipboardList className="w-3.5 h-3.5 text-emerald-500" />

              {lang === "ar"
                ? "بناء الخطة"
                : "Diet Builder"}

            </span>
          </button>
        )}

        {/* Reports */}

        {isNutritionist && (
          <button
            type="button"
            onClick={() => {
              navigateTo(
                "staff-reports"
              );
            }}
            className="
              p-2.5
              rounded-xl
              hover:bg-slate-100
              dark:hover:bg-slate-700
              text-slate-700
              dark:text-slate-200
              font-bold
              text-xs
            "
          >
            {lang === "ar"
              ? "التقارير"
              : "Reports"}
          </button>
        )}

        {/* Analytics */}

        {isNutritionist && (
          <button
            type="button"
            onClick={() => {
              navigateTo(
                "staff-analytics"
              );
            }}
            className="
              p-2.5
              rounded-xl
              hover:bg-slate-100
              dark:hover:bg-slate-700
              text-slate-700
              dark:text-slate-200
              font-bold
              text-xs
            "
          >
            {lang === "ar"
              ? "تحليل البيانات"
              : "Analytics"}
          </button>
        )}

      </div>

      {/* ======================================
          KPI Cards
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

        {/* Total Patients */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-5
            rounded-3xl
            border
            shadow-md
          "
        >

          <div className="flex justify-between">

            <span
              className="
                text-xs
                font-bold
                text-slate-500
                dark:text-slate-400
              "
            >
              {lang === "ar"
                ? "إجمالي المرضى"
                : "Total Patients"}
            </span>

            <Users className="w-4 h-4 text-emerald-500" />

          </div>

          <div
            className="
              text-3xl
              font-extrabold
              mt-2
              text-slate-900
              dark:text-white
            "
          >
            {totalPatients}
          </div>

          <p className="text-[10px] text-slate-400">
            {lang === "ar"
              ? "ملفات المرضى المسجلة"
              : "Registered patient files"}
          </p>

        </div>

        {/* Appointments */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-5
            rounded-3xl
            border
            shadow-md
          "
        >

          <div className="flex justify-between">

            <span
              className="
                text-xs
                font-bold
                text-slate-500
                dark:text-slate-400
              "
            >
              {lang === "ar"
                ? "المواعيد"
                : "Appointments"}
            </span>

            <Calendar className="w-4 h-4 text-blue-500" />

          </div>

          <div
            className="
              text-3xl
              font-extrabold
              mt-2
              text-slate-900
              dark:text-white
            "
          >
            {appointments.length}
          </div>

          <p className="text-[10px] text-slate-400">
            {lang === "ar"
              ? "المواعيد المسجلة في النظام"
              : "Registered appointments"}
          </p>

        </div>

        {/* New Patients */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-5
            rounded-3xl
            border
            shadow-md
          "
        >

          <div className="flex justify-between">

            <span
              className="
                text-xs
                font-bold
                text-slate-500
                dark:text-slate-400
              "
            >
              {lang === "ar"
                ? "المرضى الجدد"
                : "New Patients"}
            </span>

            <UserPlus className="w-4 h-4 text-teal-500" />

          </div>

          <div
            className="
              text-3xl
              font-extrabold
              mt-2
              text-slate-900
              dark:text-white
            "
          >
            {newPatients}
          </div>

          <p className="text-[10px] text-slate-400">
            {lang === "ar"
              ? "خلال آخر 7 أيام"
              : "Last 7 days"}
          </p>

        </div>

        {/* Average BMI */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-5
            rounded-3xl
            border
            shadow-md
          "
        >

          <div className="flex justify-between">

            <span
              className="
                text-xs
                font-bold
                text-slate-500
                dark:text-slate-400
              "
            >
              {lang === "ar"
                ? "متوسط BMI"
                : "Average BMI"}
            </span>

            <Activity className="w-4 h-4 text-amber-500" />

          </div>

          <div
            className="
              text-3xl
              font-extrabold
              mt-2
              text-amber-600
              dark:text-amber-400
            "
          >
            {averageBMI}
          </div>

          <p className="text-[10px] text-slate-400">
            {lang === "ar"
              ? "محسوب من بيانات المرضى"
              : "Calculated from patient data"}
          </p>

        </div>

      </div>

      {/* ======================================
          Charts
      ======================================= */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-8
        "
      >

        {/* Patient Growth */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-6
            rounded-3xl
            border
            shadow-xl
          "
        >

          <h3
            className="
              font-bold
              text-slate-900
              dark:text-white
            "
          >
            {lang === "ar"
              ? "تطور عدد المرضى"
              : "Patient Growth"}
          </h3>

          <p className="text-xs text-slate-400 mt-1">
            {lang === "ar"
              ? `${totalPatients} مريض مسجل`
              : `${totalPatients} registered patients`}
          </p>

          <div className="h-52 flex items-center justify-center">

            <div className="text-center">

              <Users
                className="
                  w-12
                  h-12
                  mx-auto
                  text-emerald-500
                  mb-3
                "
              />

              <div
                className="
                  text-4xl
                  font-extrabold
                  text-slate-900
                  dark:text-white
                "
              >
                {totalPatients}
              </div>

              <div className="text-xs text-slate-400">
                {lang === "ar"
                  ? "مريض مسجل"
                  : "Registered Patients"}
              </div>

            </div>

          </div>

        </div>

        {/* BMI Distribution */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            p-6
            rounded-3xl
            border
            shadow-xl
          "
        >

          <h3
            className="
              font-bold
              text-slate-900
              dark:text-white
            "
          >
            {lang === "ar"
              ? "توزيع مؤشر كتلة الجسم"
              : "BMI Distribution"}
          </h3>

          <p className="text-xs text-slate-400 mt-1">
            {lang === "ar"
              ? "حسب بيانات المرضى المسجلين"
              : "Based on registered patients"}
          </p>

          <div className="space-y-4 mt-6">

            {/* Overweight */}

            <div>

              <div
                className="
                  flex
                  justify-between
                  text-xs
                  font-bold
                  mb-1
                "
              >

                <span
                  className="
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "زيادة الوزن والسمنة"
                    : "Overweight & Obesity"}
                </span>

                <span className="text-rose-600 dark:text-rose-400">
                  {bmiPercent(
                    bmiDistribution.overweight
                  )}
                  %
                </span>

              </div>

              <div
                className="
                  h-2.5
                  bg-slate-100
                  dark:bg-slate-700
                  rounded-full
                  overflow-hidden
                "
              >

                <div
                  className="h-full bg-rose-500"
                  style={{
                    width: `${bmiPercent(
                      bmiDistribution.overweight
                    )}%`,
                  }}
                />

              </div>

            </div>

            {/* Normal */}

            <div>

              <div
                className="
                  flex
                  justify-between
                  text-xs
                  font-bold
                  mb-1
                "
              >

                <span
                  className="
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "الوزن الطبيعي"
                    : "Normal Weight"}
                </span>

                <span className="text-emerald-600 dark:text-emerald-400">
                  {bmiPercent(
                    bmiDistribution.normal
                  )}
                  %
                </span>

              </div>

              <div
                className="
                  h-2.5
                  bg-slate-100
                  dark:bg-slate-700
                  rounded-full
                  overflow-hidden
                "
              >

                <div
                  className="h-full bg-emerald-500"
                  style={{
                    width: `${bmiPercent(
                      bmiDistribution.normal
                    )}%`,
                  }}
                />

              </div>

            </div>

            {/* Underweight */}

            <div>

              <div
                className="
                  flex
                  justify-between
                  text-xs
                  font-bold
                  mb-1
                "
              >

                <span
                  className="
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "نقص الوزن"
                    : "Underweight"}
                </span>

                <span className="text-blue-600 dark:text-blue-400">
                  {bmiPercent(
                    bmiDistribution.underweight
                  )}
                  %
                </span>

              </div>

              <div
                className="
                  h-2.5
                  bg-slate-100
                  dark:bg-slate-700
                  rounded-full
                  overflow-hidden
                "
              >

                <div
                  className="h-full bg-blue-500"
                  style={{
                    width: `${bmiPercent(
                      bmiDistribution.underweight
                    )}%`,
                  }}
                />

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ======================================
          Latest Patients
      ======================================= */}

      <div
        className="
          bg-white
          dark:bg-slate-800
          rounded-3xl
          p-6
          border
          shadow-xl
        "
      >

        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-slate-200
            dark:border-slate-700
            pb-3
            mb-4
          "
        >

          <h3
            className="
              font-bold
              text-slate-900
              dark:text-white
              flex
              items-center
              gap-2
            "
          >

            <Users className="w-4 h-4 text-emerald-500" />

            {lang === "ar"
              ? "آخر المرضى المسجلين"
              : "Latest Registered Patients"}

          </h3>

          <button
            type="button"
            onClick={() => {
              navigateTo(
                "staff-patients"
              );
            }}
            className="
              text-xs
              font-bold
              text-emerald-600
              dark:text-emerald-400
              hover:underline
            "
          >
            {lang === "ar"
              ? "عرض جميع المرضى ➔"
              : "View All Patients ➔"}
          </button>

        </div>

        {latestPatients.length === 0 ? (

          <div className="text-center py-10">

            <Users
              className="
                w-10
                h-10
                mx-auto
                text-slate-300
                dark:text-slate-600
                mb-3
              "
            />

            <p
              className="
                text-sm
                font-bold
                text-slate-400
                dark:text-slate-500
              "
            >
              {lang === "ar"
                ? "لا يوجد مرضى مسجلون"
                : "No patients registered"}
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-right text-xs">

              <thead>

                <tr
                  className="
                    border-b
                    border-slate-200
                    dark:border-slate-700
                    bg-slate-50
                    dark:bg-slate-700/50
                  "
                >

                  <th className="p-3 text-slate-700 dark:text-slate-200">
                    {lang === "ar"
                      ? "المريض"
                      : "Patient"}
                  </th>

                  <th className="p-3 text-slate-700 dark:text-slate-200">
                    {lang === "ar"
                      ? "العمر"
                      : "Age"}
                  </th>

                  <th className="p-3 text-slate-700 dark:text-slate-200">
                    {lang === "ar"
                      ? "الوزن"
                      : "Weight"}
                  </th>

                  <th className="p-3 text-slate-700 dark:text-slate-200">
                    {lang === "ar"
                      ? "الحالة"
                      : "Status"}
                  </th>

                  <th className="p-3 text-slate-700 dark:text-slate-200">
                    {lang === "ar"
                      ? "الإجراء"
                      : "Action"}
                  </th>

                </tr>

              </thead>

              <tbody
                className="
                  divide-y
                  divide-slate-100
                  dark:divide-slate-700
                "
              >

                {latestPatients.map(
                  (patient) => (

                    <tr
                      key={patient.id}
                      className="
                        hover:bg-slate-50
                        dark:hover:bg-slate-700/50
                      "
                    >

                      <td
                        className="
                          p-3
                          font-bold
                          text-slate-800
                          dark:text-slate-200
                        "
                      >
                        {patient.name}
                      </td>

                      <td
                        className="
                          p-3
                          text-slate-600
                          dark:text-slate-300
                        "
                      >
                        {patient.age || "—"}
                      </td>

                      <td
                        className="
                          p-3
                          text-slate-600
                          dark:text-slate-300
                        "
                      >
                        {patient.weight
                          ? `${patient.weight} kg`
                          : "—"}
                      </td>

                      <td className="p-3">

                        <span
                          className="
                            px-2.5
                            py-1
                            rounded-full
                            bg-amber-50
                            dark:bg-amber-900/20
                            text-amber-700
                            dark:text-amber-300
                            font-bold
                            text-[10px]
                          "
                        >

                          {patient.evaluation_status ===
                          "completed"
                            ? lang === "ar"
                              ? "تم التقييم"
                              : "Evaluated"
                            : lang === "ar"
                            ? "بانتظار التقييم"
                            : "Pending"}

                        </span>

                      </td>

                      <td className="p-3">

                        <button
                          type="button"
                          onClick={() => {
                            openPatientFile(
                              patient.id
                            );
                          }}
                          className="
                            px-3
                            py-1.5
                            rounded-xl
                            bg-slate-100
                            dark:bg-slate-700
                            text-slate-700
                            dark:text-slate-200
                            font-bold
                            text-[10px]
                            hover:bg-emerald-500
                            hover:text-white
                            transition-all
                          "
                        >

                          <span
                            className="
                              inline-flex
                              items-center
                              gap-1
                            "
                          >

                            <FileText className="w-3 h-3" />

                            {lang === "ar"
                              ? "فتح الملف"
                              : "Open File"}

                          </span>

                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* ======================================
          Notifications
      ======================================= */}

      <div
        className="
          bg-white
          dark:bg-slate-800
          rounded-3xl
          p-6
          border
          shadow-xl
        "
      >

        <h3
          className="
            font-bold
            text-slate-900
            dark:text-white
            flex
            items-center
            gap-2
            border-b
            border-slate-200
            dark:border-slate-700
            pb-3
          "
        >

          <Bell className="w-4 h-4 text-emerald-500" />

          {lang === "ar"
            ? "الإشعارات"
            : "Notifications"}

        </h3>

        {notifications.length === 0 ? (

          <div className="text-center py-8">

            <Bell
              className="
                w-8
                h-8
                mx-auto
                text-slate-300
                dark:text-slate-600
                mb-2
              "
            />

            <p
              className="
                text-sm
                text-slate-400
                dark:text-slate-500
              "
            >
              {lang === "ar"
                ? "لا توجد إشعارات جديدة"
                : "No new notifications"}
            </p>

          </div>

        ) : (

          <div className="space-y-3 mt-4">

            {notifications.map(
              (
                notification,
                index
              ) => (

                <div
                  key={
                    notification.id ||
                    index
                  }
                  className="
                    p-3
                    rounded-2xl
                    bg-slate-50
                    dark:bg-slate-700
                  "
                >

                  <p
                    className="
                      text-xs
                      font-bold
                      text-slate-700
                      dark:text-slate-200
                    "
                  >
                    {notification.message ||
                      notification.text}
                  </p>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </div>
  );
};

