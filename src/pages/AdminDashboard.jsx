
import React, { useEffect, useState } from "react";

import {
  ShieldCheck,
  Users,
  UserCog,
  CalendarDays,
  ClipboardList,
  BarChart3,
  Settings,
  FileText,
  RefreshCw,
  UserRound,
  DollarSign,
} from "lucide-react";

import { useApp } from "../context/AppContext";

export const AdminDashboard = () => {
  const {
    lang,
    navigateTo,
  } = useApp();

  // ==========================================
  // Current User
  // ==========================================

  const [currentUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("currentUser")
      );
    } catch {
      return null;
    }
  });

  // ==========================================
  // Statistics
  // ==========================================

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStaff: 0,
    totalPatients: 0,
    totalDietPlans: 0,
    totalVisits: 0,
    roleDistribution: [],
  });

  // ==========================================
  // Loading
  // ==========================================

  const [loading, setLoading] =
    useState(true);

  // ==========================================
  // Error
  // ==========================================

  const [error, setError] =
    useState("");

  // ==========================================
  // Admin Name
  // ==========================================

  const adminName =
    currentUser?.full_name ||
    (lang === "ar"
      ? "مدير النظام"
      : "System Administrator");

  // ==========================================
  // Load Statistics
  // ==========================================

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/admin/stats"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Failed to load statistics"
        );
      }

      if (
        data.success &&
        data.stats
      ) {
        setStats(data.stats);
      }

    } catch (error) {
      console.error(
        "❌ Admin statistics error:",
        error
      );

      setError(
        lang === "ar"
          ? "تعذر تحميل إحصائيات النظام"
          : "Failed to load system statistics"
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Initial Load
  // ==========================================

  useEffect(() => {
    fetchStats();
  }, []);

  // ==========================================
  // Dashboard Cards
  // ==========================================

  const cards = [
    {
      title:
        lang === "ar"
          ? "إدارة المستخدمين"
          : "User Management",

      description:
        lang === "ar"
          ? "إدارة الحسابات والأدوار والصلاحيات"
          : "Manage accounts, roles and permissions",

      icon: UserCog,

      view:
        "staff-users",
    },

    {
      title:
        lang === "ar"
          ? "إدارة المرضى"
          : "Patient Management",

      description:
        lang === "ar"
          ? "عرض وإدارة جميع بيانات المرضى"
          : "View and manage all patient data",

      icon: Users,

      view:
        "staff-patients",
    },

    {
      title:
        lang === "ar"
          ? "المواعيد"
          : "Appointments",

      description:
        lang === "ar"
          ? "متابعة مواعيد المرضى"
          : "Manage patient appointments",

      icon: CalendarDays,

      view:
        "staff-appointments",
    },

    // ==========================================
    // Payments
    // ==========================================

    {
      title:
        lang === "ar"
          ? "المدفوعات"
          : "Payments",

      description:
        lang === "ar"
          ? "متابعة وإدارة مدفوعات المرضى والإيرادات"
          : "Manage patient payments and clinic revenue",

      icon: DollarSign,

      view:
        "staff-payments",
    },

    {
      title:
        lang === "ar"
          ? "التقارير"
          : "Reports",

      description:
        lang === "ar"
          ? "عرض التقارير والإحصائيات"
          : "View reports and statistics",

      icon: FileText,

      view:
        "staff-reports",
    },

    {
      title:
        lang === "ar"
          ? "التحليلات"
          : "Analytics",

      description:
        lang === "ar"
          ? "تحليل أداء النظام والعيادة"
          : "Analyze clinic and system performance",

      icon: BarChart3,

      view:
        "staff-analytics",
    },

    {
      title:
        lang === "ar"
          ? "إدارة خطط التغذية"
          : "Diet Plans",

      description:
        lang === "ar"
          ? "متابعة وإدارة الخطط الغذائية"
          : "Manage nutrition plans",

      icon: ClipboardList,

      view:
        "staff-diet-builder",
    },

    {
      title:
        lang === "ar"
          ? "إعدادات النظام"
          : "System Settings",

      description:
        lang === "ar"
          ? "إدارة إعدادات العيادة والنظام"
          : "Manage clinic and system settings",

      icon: Settings,

      view:
        "settings",
    },
  ];

  // ==========================================
  // Role Distribution
  // ==========================================

  const getRoleCount = (role) => {
    const item =
      stats.roleDistribution?.find(
        (entry) =>
          entry.role === role
      );

    return item?.total || 0;
  };

  return (
    <div
      className="
        min-h-[80vh]
        px-4
        py-8
        sm:px-6
        lg:px-8
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* ======================================
            Header
        ======================================= */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            shadow-lg
            border
            border-slate-100
            dark:border-slate-700
            p-6
            sm:p-8
            mb-8
          "
        >
          <div
            className="
              flex
              flex-col
              md:flex-row
              md:items-center
              md:justify-between
              gap-6
            "
          >
            <div
              className="
                flex
                items-center
                gap-4
              "
            >
              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-emerald-50
                  dark:bg-emerald-900/30
                  text-emerald-600
                  dark:text-emerald-400
                  flex
                  items-center
                  justify-center
                "
              >
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div>
                <p
                  className="
                    text-sm
                    font-bold
                    text-emerald-600
                    dark:text-emerald-400
                    mb-1
                  "
                >
                  {lang === "ar"
                    ? "لوحة تحكم المدير"
                    : "Administrator Dashboard"}
                </p>

                <h1
                  className="
                    text-2xl
                    sm:text-3xl
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {lang === "ar"
                    ? `مرحبًا، ${adminName}`
                    : `Welcome, ${adminName}`}
                </h1>

                <p
                  className="
                    text-sm
                    text-slate-500
                    dark:text-slate-400
                    mt-2
                  "
                >
                  {lang === "ar"
                    ? "إدارة النظام ومتابعة أداء العيادة من مكان واحد."
                    : "Manage the system and monitor clinic performance from one place."}
                </p>
              </div>
            </div>

            <div
              className="
                flex
                items-center
                gap-3
              "
            >
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-xl
                  bg-slate-100
                  dark:bg-slate-700
                  text-slate-700
                  dark:text-slate-200
                  text-sm
                  font-bold
                "
              >
                <ShieldCheck className="w-5 h-5" />

                {lang === "ar"
                  ? "مدير النظام"
                  : "Administrator"}
              </div>

              <button
                type="button"
                onClick={fetchStats}
                disabled={loading}
                className="
                  p-2.5
                  rounded-xl
                  bg-slate-100
                  dark:bg-slate-700
                  text-slate-600
                  dark:text-slate-200
                  hover:bg-slate-200
                  dark:hover:bg-slate-600
                  transition
                  disabled:opacity-50
                "
                title={
                  lang === "ar"
                    ? "تحديث"
                    : "Refresh"
                }
              >
                <RefreshCw
                  className={`
                    w-5
                    h-5
                    ${loading ? "animate-spin" : ""}
                  `}
                />
              </button>
            </div>
          </div>
        </div>

        {/* ======================================
            Error
        ======================================= */}

        {error && (
          <div
            className="
              mb-6
              p-4
              rounded-2xl
              bg-red-50
              border
              border-red-200
              text-red-700
              text-sm
              font-bold
            "
          >
            {error}
          </div>
        )}

        {/* ======================================
            Statistics
        ======================================= */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-5
            gap-4
            mb-8
          "
        >
          {/* Patients */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
              p-5
            "
          >
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-xs
                  font-bold
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {lang === "ar"
                  ? "المرضى"
                  : "Patients"}
              </span>

              <Users className="w-5 h-5 text-emerald-500" />
            </div>

            <div
              className="
                text-3xl
                font-extrabold
                text-slate-900
                dark:text-white
                mt-3
              "
            >
              {loading
                ? "..."
                : stats.totalPatients}
            </div>
          </div>

          {/* Staff */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
              p-5
            "
          >
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-xs
                  font-bold
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {lang === "ar"
                  ? "الموظفون"
                  : "Staff"}
              </span>

              <UserCog className="w-5 h-5 text-blue-500" />
            </div>

            <div
              className="
                text-3xl
                font-extrabold
                text-slate-900
                dark:text-white
                mt-3
              "
            >
              {loading
                ? "..."
                : stats.totalStaff}
            </div>
          </div>

          {/* Users */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
              p-5
            "
          >
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-xs
                  font-bold
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {lang === "ar"
                  ? "المستخدمون"
                  : "Users"}
              </span>

              <UserRound className="w-5 h-5 text-purple-500" />
            </div>

            <div
              className="
                text-3xl
                font-extrabold
                text-slate-900
                dark:text-white
                mt-3
              "
            >
              {loading
                ? "..."
                : stats.totalUsers}
            </div>
          </div>

          {/* Diet Plans */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
              p-5
            "
          >
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-xs
                  font-bold
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {lang === "ar"
                  ? "الخطط الغذائية"
                  : "Diet Plans"}
              </span>

              <ClipboardList className="w-5 h-5 text-emerald-500" />
            </div>

            <div
              className="
                text-3xl
                font-extrabold
                text-slate-900
                dark:text-white
                mt-3
              "
            >
              {loading
                ? "..."
                : stats.totalDietPlans}
            </div>
          </div>

          {/* Visits */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
              p-5
            "
          >
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-xs
                  font-bold
                  text-slate-500
                  dark:text-slate-400
                "
              >
                {lang === "ar"
                  ? "الزيارات"
                  : "Visits"}
              </span>

              <CalendarDays className="w-5 h-5 text-amber-500" />
            </div>

            <div
              className="
                text-3xl
                font-extrabold
                text-slate-900
                dark:text-white
                mt-3
              "
            >
              {loading
                ? "..."
                : stats.totalVisits}
            </div>
          </div>
        </div>

        {/* ======================================
            Staff Distribution
        ======================================= */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            border
            border-slate-100
            dark:border-slate-700
            shadow-xl
            p-6
            mb-8
          "
        >
          <div className="flex items-center gap-2 mb-5">
            <BarChart3 className="w-5 h-5 text-emerald-500" />

            <h2
              className="
                font-extrabold
                text-slate-900
                dark:text-white
              "
            >
              {lang === "ar"
                ? "توزيع الموظفين"
                : "Staff Distribution"}
            </h2>
          </div>

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-3
              gap-4
            "
          >
            {/* Admin */}

            <div
              className="
                p-4
                rounded-2xl
                bg-purple-50
                dark:bg-purple-900/20
              "
            >
              <p className="text-xs text-purple-600 font-bold">
                {lang === "ar"
                  ? "مديرو النظام"
                  : "Administrators"}
              </p>

              <p
                className="
                  text-2xl
                  font-extrabold
                  text-purple-700
                  dark:text-purple-300
                  mt-2
                "
              >
                {loading
                  ? "..."
                  : getRoleCount("Admin")}
              </p>
            </div>

            {/* Nutritionists */}

            <div
              className="
                p-4
                rounded-2xl
                bg-emerald-50
                dark:bg-emerald-900/20
              "
            >
              <p className="text-xs text-emerald-600 font-bold">
                {lang === "ar"
                  ? "أخصائيو التغذية"
                  : "Nutritionists"}
              </p>

              <p
                className="
                  text-2xl
                  font-extrabold
                  text-emerald-700
                  dark:text-emerald-300
                  mt-2
                "
              >
                {loading
                  ? "..."
                  : getRoleCount(
                      "Nutritionist"
                    )}
              </p>
            </div>

            {/* Receptionists */}

            <div
              className="
                p-4
                rounded-2xl
                bg-blue-50
                dark:bg-blue-900/20
              "
            >
              <p className="text-xs text-blue-600 font-bold">
                {lang === "ar"
                  ? "موظفو الاستقبال"
                  : "Receptionists"}
              </p>

              <p
                className="
                  text-2xl
                  font-extrabold
                  text-blue-700
                  dark:text-blue-300
                  mt-2
                "
              >
                {loading
                  ? "..."
                  : getRoleCount(
                      "Receptionist"
                    )}
              </p>
            </div>
          </div>
        </div>

        {/* ======================================
            Management Cards
        ======================================= */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
          "
        >
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <button
                key={card.view}
                type="button"
                onClick={() =>
                  navigateTo(
                    card.view,
                    "staff"
                  )
                }
                className="
                  text-right
                  bg-white
                  dark:bg-slate-800
                  rounded-3xl
                  border
                  border-slate-100
                  dark:border-slate-700
                  shadow-sm
                  hover:shadow-xl
                  hover:border-emerald-300
                  dark:hover:border-emerald-700
                  transition-all
                  duration-200
                  p-6
                  group
                "
              >
                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-emerald-50
                    dark:bg-emerald-900/30
                    text-emerald-600
                    dark:text-emerald-400
                    flex
                    items-center
                    justify-center
                    mb-5
                    group-hover:scale-105
                    transition-transform
                  "
                >
                  <Icon className="w-7 h-7" />
                </div>

                <h2
                  className="
                    text-lg
                    font-extrabold
                    text-slate-900
                    dark:text-white
                    mb-2
                  "
                >
                  {card.title}
                </h2>

                <p
                  className="
                    text-sm
                    leading-6
                    text-slate-500
                    dark:text-slate-400
                  "
                >
                  {card.description}
                </p>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};

