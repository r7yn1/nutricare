import React, { useMemo } from "react";
import { useApp } from "../context/AppContext";

import {
  BarChart3,
  TrendingUp,
  Users,
  PieChart,
  Award,
  CheckCircle,
  Activity,
  CalendarCheck,
  Utensils,
} from "lucide-react";

export const StaffAnalytics = () => {
  const {
    lang,
    patients,
    appointments,
  } = useApp();

  const isArabic = lang === "ar";

  // ==================================================
  // البيانات الأساسية
  // ==================================================

  const patientList = Array.isArray(patients)
    ? patients
    : [];

  const appointmentList = Array.isArray(appointments)
    ? appointments
    : [];

  const totalPatients = patientList.length;

  // ==================================================
  // الذكور والإناث
  // ==================================================

  const femaleCount = useMemo(() => {
    return patientList.filter((patient) => {
      const gender = String(
        patient.gender || ""
      ).trim().toLowerCase();

      return (
        gender === "أنثى" ||
        gender === "female" ||
        gender === "f"
      );
    }).length;
  }, [patientList]);

  const maleCount = useMemo(() => {
    return patientList.filter((patient) => {
      const gender = String(
        patient.gender || ""
      ).trim().toLowerCase();

      return (
        gender === "ذكر" ||
        gender === "male" ||
        gender === "m"
      );
    }).length;
  }, [patientList]);

  const femalePercentage =
    totalPatients > 0
      ? Math.round(
          (femaleCount / totalPatients) * 100
        )
      : 0;

  const malePercentage =
    totalPatients > 0
      ? Math.round(
          (maleCount / totalPatients) * 100
        )
      : 0;

  // ==================================================
  // الالتزام بالخطة
  // ==================================================
  // نحسبه فقط للمرضى الذين لديهم قيمة adherence فعلية
  // ==================================================

  const adherencePatients = useMemo(() => {
    return patientList.filter(
      (patient) =>
        patient.adherence !== null &&
        patient.adherence !== undefined &&
        !Number.isNaN(
          Number(patient.adherence)
        )
    );
  }, [patientList]);

  const averageAdherence = useMemo(() => {
    if (adherencePatients.length === 0) {
      return null;
    }

    const total = adherencePatients.reduce(
      (sum, patient) =>
        sum + Number(patient.adherence || 0),
      0
    );

    return Math.round(
      (total / adherencePatients.length) * 10
    ) / 10;
  }, [adherencePatients]);

  // ==================================================
  // المواعيد
  // ==================================================
  // نعتمد الحالات الشائعة:
  // completed / attended / present
  // ==================================================

  const attendanceData = useMemo(() => {
    if (appointmentList.length === 0) {
      return {
        total: 0,
        attended: 0,
        percentage: null,
      };
    }

    const attended = appointmentList.filter(
      (appointment) => {
        const status = String(
          appointment.status || ""
        ).trim().toLowerCase();

        return (
          status === "completed" ||
          status === "attended" ||
          status === "present" ||
          status === "حضر" ||
          status === "مكتمل"
        );
      }
    ).length;

    return {
      total: appointmentList.length,
      attended,
      percentage: Math.round(
        (attended / appointmentList.length) * 100
      ),
    };
  }, [appointmentList]);

  // ==================================================
  // الخطط الغذائية
  // ==================================================

  const activePlansCount = useMemo(() => {
    return patientList.filter((patient) => {
      const plan =
        patient.dietPlan ||
        patient.diet_plan;

      return (
        plan &&
        (
          plan.status === "active" ||
          plan.status === "approved" ||
          plan.status === "completed"
        )
      );
    }).length;
  }, [patientList]);

  const patientsWithoutPlans = useMemo(() => {
    return patientList.filter((patient) => {
      const plan =
        patient.dietPlan ||
        patient.diet_plan;

      return !(
        plan &&
        (
          plan.status === "active" ||
          plan.status === "approved" ||
          plan.status === "completed"
        )
      );
    }).length;
  }, [patientList]);

  // ==================================================
  // متوسط الفرق عن الوزن المستهدف
  // ==================================================
  // ملاحظة:
  // هذا ليس "نزول الوزن خلال شهرين".
  // لا يمكن حساب نزول تاريخي بدون سجلات زيارات/أوزان سابقة.
  // نحسب الفرق فقط عندما يوجد targetWeight.
  // ==================================================

  const weightTargetData = useMemo(() => {
    const validPatients = patientList.filter(
      (patient) => {
        const weight = Number(
          patient.weight
        );

        const targetWeight = Number(
          patient.targetWeight ??
          patient.target_weight
        );

        return (
          weight > 0 &&
          targetWeight > 0
        );
      }
    );

    if (validPatients.length === 0) {
      return null;
    }

    const totalDifference =
      validPatients.reduce(
        (sum, patient) => {
          const weight = Number(
            patient.weight
          );

          const targetWeight = Number(
            patient.targetWeight ??
            patient.target_weight
          );

          return (
            sum +
            (weight - targetWeight)
          );
        },
        0
      );

    return (
      Math.round(
        (totalDifference /
          validPatients.length) *
          10
      ) / 10
    );
  }, [patientList]);

  // ==================================================
  // توزيع الأعمار
  // ==================================================

  const ageGroups = useMemo(() => {
    const groups = {
      young: 0,
      adult: 0,
      middle: 0,
      senior: 0,
    };

    patientList.forEach((patient) => {
      const age = Number(
        patient.age
      );

      if (!Number.isFinite(age)) {
        return;
      }

      if (age >= 18 && age <= 29) {
        groups.young++;
      } else if (
        age >= 30 &&
        age <= 45
      ) {
        groups.adult++;
      } else if (
        age >= 46 &&
        age <= 60
      ) {
        groups.middle++;
      } else if (age > 60) {
        groups.senior++;
      }
    });

    return [
      {
        key: "young",
        labelAr: "18 - 29 سنة",
        labelEn: "18 - 29 years",
        count: groups.young,
        color: "emerald",
      },
      {
        key: "adult",
        labelAr: "30 - 45 سنة",
        labelEn: "30 - 45 years",
        count: groups.adult,
        color: "blue",
      },
      {
        key: "middle",
        labelAr: "46 - 60 سنة",
        labelEn: "46 - 60 years",
        count: groups.middle,
        color: "purple",
      },
      {
        key: "senior",
        labelAr: "أكبر من 60 سنة",
        labelEn: "Over 60 years",
        count: groups.senior,
        color: "amber",
      },
    ].map((group) => ({
      ...group,
      percentage:
        totalPatients > 0
          ? Math.round(
              (group.count /
                totalPatients) *
                100
            )
          : 0,
    }));
  }, [patientList, totalPatients]);

  // ==================================================
  // حالات التقييم
  // ==================================================

  const completedEvaluationCount =
    patientList.filter(
      (patient) => {
        const status =
          patient.evaluation_status ||
          patient.evaluationStatus;

        return (
          status === "completed" ||
          status === "approved" ||
          status === "evaluated" ||
          status === "active"
        );
      }
    ).length;

  const pendingEvaluationCount =
    Math.max(
      totalPatients -
        completedEvaluationCount,
      0
    );

  // ==================================================
  // تنسيق النسب
  // ==================================================

  const formatPercentage = (
    value,
    unavailableText = "—"
  ) => {
    if (
      value === null ||
      value === undefined
    ) {
      return unavailableText;
    }

    return `${value}%`;
  };

  // ==================================================
  // تنسيق الأوزان
  // ==================================================

  const formatWeight = (value) => {
    if (
      value === null ||
      value === undefined
    ) {
      return "—";
    }

    return `${value} كجم`;
  };

  return (
    <div
      className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        py-8
        space-y-8
      "
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* ==================================================
          Header
      ================================================== */}

      <div className="
        bg-gradient-to-r
        from-slate-900
        via-slate-800
        to-teal-900
        rounded-3xl
        p-6
        sm:p-8
        text-white
        shadow-xl
        space-y-2
      ">
        <span className="
          text-xs
          font-bold
          text-emerald-400
          bg-emerald-500/20
          px-3
          py-1
          rounded-full
          border
          border-emerald-400/30
        ">
          {isArabic
            ? "تحليلات العيادة"
            : "Clinic Analytics"}
        </span>

        <h1 className="
          text-2xl
          sm:text-4xl
          font-extrabold
          tracking-tight
        ">
          {isArabic
            ? "تحليل بيانات المرضى ونتائج الخطط العلاجية"
            : "Clinic Outcome Analytics & Insights"}
        </h1>

        <p className="
          text-xs
          sm:text-sm
          text-slate-300
        ">
          {isArabic
            ? "تعرض هذه الصفحة المؤشرات المتوفرة فعليًا من بيانات المرضى والمواعيد."
            : "This dashboard displays metrics based on the actual patient and appointment data."}
        </p>
      </div>

      {/* ==================================================
          Main Stats
      ================================================== */}

      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-6
        gap-4
      ">
        {/* Total Patients */}

        <div className="
          bg-white
          dark:bg-slate-800
          p-5
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-md
          space-y-2
        ">
          <div className="
            flex
            items-center
            justify-between
          ">
            <span className="
              text-[11px]
              font-bold
              text-slate-500
            ">
              {isArabic
                ? "إجمالي المرضى"
                : "Total Patients"}
            </span>

            <Users className="
              w-4
              h-4
              text-emerald-500
            " />
          </div>

          <h3 className="
            text-2xl
            font-extrabold
            text-slate-900
            dark:text-white
          ">
            {totalPatients}
          </h3>

          <p className="
            text-[10px]
            text-slate-400
          ">
            {isArabic
              ? "مرضى مسجلون حاليًا"
              : "Currently registered patients"}
          </p>
        </div>

        {/* Average Target Difference */}

        <div className="
          bg-white
          dark:bg-slate-800
          p-5
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-md
          space-y-2
        ">
          <div className="
            flex
            items-center
            justify-between
          ">
            <span className="
              text-[11px]
              font-bold
              text-slate-500
            ">
              {isArabic
                ? "متوسط الفرق عن الوزن المستهدف"
                : "Avg. Weight-to-Target Gap"}
            </span>

            <TrendingUp className="
              w-4
              h-4
              text-emerald-500
            " />
          </div>

          <h3 className="
            text-2xl
            font-extrabold
            text-emerald-600
          ">
            {weightTargetData === null
              ? "—"
              : formatWeight(
                  weightTargetData
                )}
          </h3>

          <p className="
            text-[10px]
            text-slate-400
          ">
            {weightTargetData === null
              ? isArabic
                ? "لا توجد أوزان مستهدفة كافية"
                : "No target-weight data available"
              : isArabic
                ? "لا يمثل نزولًا تاريخيًا للوزن"
                : "Not a historical weight-loss measure"}
          </p>
        </div>

        {/* Adherence */}

        <div className="
          bg-white
          dark:bg-slate-800
          p-5
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-md
          space-y-2
        ">
          <span className="
            text-[11px]
            font-bold
            text-slate-500
          ">
            {isArabic
              ? "نسبة الالتزام العامة"
              : "Plan Adherence"}
          </span>

          <h3 className="
            text-2xl
            font-extrabold
            text-blue-600
          ">
            {formatPercentage(
              averageAdherence
            )}
          </h3>

          <p className="
            text-[10px]
            text-slate-400
          ">
            {adherencePatients.length > 0
              ? isArabic
                ? `${adherencePatients.length} مرضى لديهم بيانات التزام`
                : `${adherencePatients.length} patients with adherence data`
              : isArabic
                ? "لا توجد بيانات التزام بعد"
                : "No adherence data yet"}
          </p>
        </div>

        {/* Attendance */}

        <div className="
          bg-white
          dark:bg-slate-800
          p-5
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-md
          space-y-2
        ">
          <span className="
            text-[11px]
            font-bold
            text-slate-500
          ">
            {isArabic
              ? "معدل حضور المواعيد"
              : "Attendance Rate"}
          </span>

          <h3 className="
            text-2xl
            font-extrabold
            text-purple-600
          ">
            {formatPercentage(
              attendanceData.percentage
            )}
          </h3>

          <p className="
            text-[10px]
            text-slate-400
          ">
            {attendanceData.total > 0
              ? isArabic
                ? `${attendanceData.attended} من ${attendanceData.total} مواعيد`
                : `${attendanceData.attended} of ${attendanceData.total} appointments`
              : isArabic
                ? "لا توجد مواعيد مسجلة"
                : "No appointments recorded"}
          </p>
        </div>

        {/* Female */}

        <div className="
          bg-white
          dark:bg-slate-800
          p-5
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-md
          space-y-2
        ">
          <span className="
            text-[11px]
            font-bold
            text-slate-500
          ">
            {isArabic
              ? "نسبة الإناث"
              : "Female Patients"}
          </span>

          <h3 className="
            text-2xl
            font-extrabold
            text-rose-500
          ">
            {femalePercentage}%
          </h3>

          <p className="
            text-[10px]
            text-slate-400
          ">
            {isArabic
              ? `${femaleCount} مريضة`
              : `${femaleCount} patients`}
          </p>
        </div>

        {/* Male */}

        <div className="
          bg-white
          dark:bg-slate-800
          p-5
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-md
          space-y-2
        ">
          <span className="
            text-[11px]
            font-bold
            text-slate-500
          ">
            {isArabic
              ? "نسبة الذكور"
              : "Male Patients"}
          </span>

          <h3 className="
            text-2xl
            font-extrabold
            text-teal-600
          ">
            {malePercentage}%
          </h3>

          <p className="
            text-[10px]
            text-slate-400
          ">
            {isArabic
              ? `${maleCount} مرضى`
              : `${maleCount} patients`}
          </p>
        </div>
      </div>

      {/* ==================================================
          Secondary Information
      ================================================== */}

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        gap-8
      ">
        {/* Age Demographics */}

        <div className="
          bg-white
          dark:bg-slate-800
          p-6
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-xl
          space-y-4
        ">
          <div className="
            flex
            items-center
            gap-2
          ">
            <PieChart className="
              w-5
              h-5
              text-emerald-500
            " />

            <h3 className="
              text-base
              font-bold
              text-slate-900
              dark:text-white
            ">
              {isArabic
                ? "توزيع المرضى حسب الفئات العمرية"
                : "Patient Demographics by Age Group"}
            </h3>
          </div>

          <div className="space-y-4 pt-2">
            {ageGroups.map(
              (group) => (
                <div key={group.key}>
                  <div className="
                    flex
                    justify-between
                    text-xs
                    font-bold
                    mb-1
                  ">
                    <span>
                      {isArabic
                        ? group.labelAr
                        : group.labelEn}
                    </span>

                    <span className="
                      text-slate-500
                    ">
                      {group.percentage}% (
                      {group.count}
                      )
                    </span>
                  </div>

                  <div className="
                    w-full
                    bg-slate-100
                    dark:bg-slate-700
                    h-3
                    rounded-full
                    overflow-hidden
                  ">
                    <div
                      className={`
                        h-full
                        rounded-full
                        ${
                          group.color ===
                          "emerald"
                            ? "bg-emerald-500"
                            : group.color ===
                              "blue"
                            ? "bg-blue-500"
                            : group.color ===
                              "purple"
                            ? "bg-purple-500"
                            : "bg-amber-500"
                        }
                      `}
                      style={{
                        width: `${group.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}

            {totalPatients === 0 && (
              <p className="
                text-sm
                text-slate-400
                text-center
                py-6
              ">
                {isArabic
                  ? "لا توجد بيانات مرضى."
                  : "No patient data available."}
              </p>
            )}
          </div>
        </div>

        {/* Clinic Status */}

        <div className="
          bg-white
          dark:bg-slate-800
          p-6
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-xl
          space-y-4
        ">
          <div className="
            flex
            items-center
            gap-2
          ">
            <BarChart3 className="
              w-5
              h-5
              text-blue-500
            " />

            <h3 className="
              text-base
              font-bold
              text-slate-900
              dark:text-white
            ">
              {isArabic
                ? "حالة المرضى والخطط الغذائية"
                : "Patient & Diet Plan Status"}
            </h3>
          </div>

          <div className="space-y-3">
            {/* Evaluated */}

            <div className="
              p-4
              rounded-2xl
              bg-emerald-50
              dark:bg-slate-700/50
              flex
              items-center
              justify-between
              gap-4
            ">
              <div className="
                flex
                items-center
                gap-3
              ">
                <CheckCircle className="
                  w-5
                  h-5
                  text-emerald-500
                " />

                <div>
                  <h4 className="
                    font-bold
                    text-sm
                    text-slate-900
                    dark:text-white
                  ">
                    {isArabic
                      ? "مرضى تم اعتماد تقييمهم"
                      : "Evaluated Patients"}
                  </h4>

                  <p className="
                    text-[11px]
                    text-slate-500
                  ">
                    {isArabic
                      ? "تم اعتماد التقييم الطبي"
                      : "Medical evaluation approved"}
                  </p>
                </div>
              </div>

              <span className="
                text-xl
                font-extrabold
                text-emerald-600
              ">
                {completedEvaluationCount}
              </span>
            </div>

            {/* Pending */}

            <div className="
              p-4
              rounded-2xl
              bg-amber-50
              dark:bg-slate-700/50
              flex
              items-center
              justify-between
              gap-4
            ">
              <div className="
                flex
                items-center
                gap-3
              ">
                <Activity className="
                  w-5
                  h-5
                  text-amber-500
                " />

                <div>
                  <h4 className="
                    font-bold
                    text-sm
                    text-slate-900
                    dark:text-white
                  ">
                    {isArabic
                      ? "بانتظار التقييم"
                      : "Waiting for Evaluation"}
                  </h4>

                  <p className="
                    text-[11px]
                    text-slate-500
                  ">
                    {isArabic
                      ? "مرضى لم يكتمل تقييمهم"
                      : "Patients awaiting evaluation"}
                  </p>
                </div>
              </div>

              <span className="
                text-xl
                font-extrabold
                text-amber-600
              ">
                {pendingEvaluationCount}
              </span>
            </div>

            {/* Active Plans */}

            <div className="
              p-4
              rounded-2xl
              bg-blue-50
              dark:bg-slate-700/50
              flex
              items-center
              justify-between
              gap-4
            ">
              <div className="
                flex
                items-center
                gap-3
              ">
                <Utensils className="
                  w-5
                  h-5
                  text-blue-500
                " />

                <div>
                  <h4 className="
                    font-bold
                    text-sm
                    text-slate-900
                    dark:text-white
                  ">
                    {isArabic
                      ? "خطط غذائية معتمدة"
                      : "Active Diet Plans"}
                  </h4>

                  <p className="
                    text-[11px]
                    text-slate-500
                  ">
                    {isArabic
                      ? "مرضى لديهم خطة غذائية محفوظة"
                      : "Patients with a saved diet plan"}
                  </p>
                </div>
              </div>

              <span className="
                text-xl
                font-extrabold
                text-blue-600
              ">
                {activePlansCount}
              </span>
            </div>

            {/* No Plans */}

            <div className="
              p-4
              rounded-2xl
              bg-slate-50
              dark:bg-slate-700/50
              flex
              items-center
              justify-between
              gap-4
            ">
              <div className="
                flex
                items-center
                gap-3
              ">
                <Award className="
                  w-5
                  h-5
                  text-slate-400
                " />

                <div>
                  <h4 className="
                    font-bold
                    text-sm
                    text-slate-900
                    dark:text-white
                  ">
                    {isArabic
                      ? "بدون خطة غذائية"
                      : "Without Diet Plan"}
                  </h4>

                  <p className="
                    text-[11px]
                    text-slate-500
                  ">
                    {isArabic
                      ? "مرضى لم يتم إعداد خطة لهم"
                      : "Patients without a saved plan"}
                  </p>
                </div>
              </div>

              <span className="
                text-xl
                font-extrabold
                text-slate-500
              ">
                {patientsWithoutPlans}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================
          Data Limitations / Clinical Metrics
      ================================================== */}

      <div className="
        bg-white
        dark:bg-slate-800
        p-6
        rounded-3xl
        border
        border-slate-100
        dark:border-slate-700
        shadow-xl
      ">
        <div className="
          flex
          items-start
          gap-3
        ">
          <CalendarCheck className="
            w-5
            h-5
            text-emerald-500
            mt-0.5
          " />

          <div>
            <h3 className="
              text-base
              font-bold
              text-slate-900
              dark:text-white
            ">
              {isArabic
                ? "البيانات السريرية المتقدمة"
                : "Advanced Clinical Metrics"}
            </h3>

            <p className="
              text-sm
              text-slate-500
              mt-2
              leading-6
            ">
              {isArabic
                ? "لا يتم عرض نسب وهمية للسكر التراكمي أو نجاح نوع حمية محدد. ستظهر هذه المؤشرات عند إضافة سجلات المختبرات، الزيارات والأوزان السابقة، ونوع الخطة الغذائية ونتائجها."
                : "HbA1c, historical weight-loss, and diet-protocol success rates are not shown as fabricated numbers. These metrics can be calculated once laboratory results, previous visit weights, diet types and outcomes are recorded."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};