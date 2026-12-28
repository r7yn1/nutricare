
import React, { useState } from "react";
import { useApp } from "../context/AppContext";

import {
  HeartPulse,
  Globe,
  Moon,
  Sun,
  User,
  Stethoscope,
  BookOpen,
  LogOut,
  Menu,
  X,
  Bell,
  Home,
  Utensils,
} from "lucide-react";

export const Navbar = () => {
  const {
    currentView,
    navigateTo,
    lang,
    setLang,
    isDarkMode,
    setIsDarkMode,

    userRole,
    setUserRole,

    // Staff Authentication
    staffAuthenticated,
    logoutStaff,

    notifications,
    activePatient,
    setActivePatientId,
    setActivePatientData,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [showNotifsDropdown, setShowNotifsDropdown] =
    useState(false);

  // ==========================================
  // Notifications
  // ==========================================

  const unreadNotifs =
    notifications.filter(
      (n) => !n.read
    ).length;

  // ==========================================
  // Current User
  // ==========================================

  const currentUser = (() => {
    try {
      return JSON.parse(
        localStorage.getItem("currentUser")
      );
    } catch {
      return null;
    }
  })();

  // الدور الحقيقي من المستخدم المسجل
  const actualRole =
    currentUser?.role || null;

  const isAdmin =
    actualRole === "Admin";

  const isNutritionist =
    actualRole === "Nutritionist";

  const isReceptionist =
    actualRole === "Receptionist";

  // ==========================================
  // Staff Is Logged In
  // ==========================================

  const isStaffLoggedIn =
    staffAuthenticated === true;

  // ==========================================
  // Language
  // ==========================================

  const toggleLang = () => {
    setLang(
      lang === "ar"
        ? "en"
        : "ar"
    );
  };

  // ==========================================
  // Logout
  // ==========================================

  const handleLogout = () => {

    // ========================================
    // Staff Logout
    // ========================================

    if (
      userRole === "staff" ||
      staffAuthenticated
    ) {
      logoutStaff();

      localStorage.removeItem(
        "currentUser"
      );

      localStorage.removeItem(
        "userRole"
      );

      localStorage.removeItem(
        "userId"
      );

      localStorage.removeItem(
        "staffEmail"
      );

    } else {

      // ======================================
      // Patient Logout
      // ======================================

      setUserRole("guest");

      setActivePatientId(null);
      setActivePatientData(null);

      localStorage.removeItem(
        "activePatientId"
      );

      localStorage.removeItem(
        "currentPatient"
      );

      localStorage.removeItem(
        "currentUser"
      );

      localStorage.removeItem(
        "userRole"
      );

      localStorage.removeItem(
        "userId"
      );

      navigateTo("landing");
    }

    // ========================================
    // Close Menus
    // ========================================

    setMobileMenuOpen(false);
    setShowNotifsDropdown(false);
  };

  // ==========================================
  // Staff Login
  // ==========================================

  const handleStaffLogin = () => {
    navigateTo(
      "login",
      "staff"
    );

    setMobileMenuOpen(false);
  };

  // ==========================================
  // Patient Login
  // ==========================================

  const handlePatientLogin = () => {
    navigateTo(
      "login",
      "patient"
    );

    setMobileMenuOpen(false);
  };

  // ==========================================
  // Staff Dashboard Navigation
  // ==========================================

  const handleStaffDashboard = () => {

    navigateTo(
      isAdmin
        ? "admin-dashboard"
        : "staff-dash",
      "staff"
    );

    setMobileMenuOpen(false);
  };

  // ==========================================
  // User Display Name
  // ==========================================

  const getStaffDisplayName = () => {

    if (isAdmin) {
      return lang === "ar"
        ? "مدير النظام"
        : "System Administrator";
    }

    if (isNutritionist) {
      return lang === "ar"
        ? "أخصائي التغذية"
        : "Nutritionist";
    }

    if (isReceptionist) {
      return lang === "ar"
        ? "موظف الاستقبال"
        : "Receptionist";
    }

    return lang === "ar"
      ? "الموظف"
      : "Staff";
  };

  // ==========================================
  // Render
  // ==========================================

  return (
    <header
      className="
        sticky
        top-0
        z-50
        bg-white/90
        dark:bg-navy-900/90
        backdrop-blur-md
        border-b
        border-slate-200
        dark:border-slate-800
        transition-colors
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* =====================================
              Logo
          ====================================== */}

          <div
            onClick={() =>
              navigateTo("landing")
            }
            className="
              flex
              items-center
              gap-3
              cursor-pointer
              group
            "
          >
            <div
              className="
                w-11
                h-11
                rounded-2xl
                bg-gradient-to-tr
                from-emerald-600
                to-emerald-500
                flex
                items-center
                justify-center
                text-white
                shadow-md
              "
            >
              <HeartPulse
                className="
                  w-6
                  h-6
                  animate-pulse
                "
              />
            </div>

            <div>
              <span
                className="
                  text-2xl
                  font-extrabold
                  tracking-tight
                  bg-gradient-to-r
                  from-emerald-600
                  via-emerald-500
                  to-teal-700
                  bg-clip-text
                  text-transparent
                "
              >
                NutriCare
              </span>

              <p
                className="
                  text-[10px]
                  font-semibold
                  text-slate-500
                  dark:text-slate-400
                  -mt-1
                  tracking-wider
                  uppercase
                "
              >
                {lang === "ar"
                  ? "عيادة التغذية العلاجية"
                  : "Therapeutic Nutrition"}
              </p>
            </div>
          </div>

          {/* =====================================
              Desktop Navigation
          ====================================== */}

          <nav
            className="
              hidden
              md:flex
              items-center
              gap-1
              bg-slate-100/80
              dark:bg-slate-800/60
              p-1.5
              rounded-2xl
              border
            "
          >

            {/* Home */}

            <button
              onClick={() =>
                navigateTo("landing")
              }
              className={`
                flex
                items-center
                gap-2
                px-4
                py-2
                rounded-xl
                text-sm
                font-bold
                transition-all

                ${
                  currentView === "landing"
                    ? "bg-white dark:bg-slate-700 text-emerald-600 shadow-sm"
                    : "text-slate-600 dark:text-slate-300"
                }
              `}
            >
              <Home className="w-4 h-4" />

              <span>
                {lang === "ar"
                  ? "الرئيسية"
                  : "Home"}
              </span>
            </button>

            {/* =================================
                Patient Navigation
            ================================== */}

            {userRole === "patient" && (
              <>
                <button
                  onClick={() =>
                    navigateTo(
                      "patient-dashboard"
                    )
                  }
                  className={`
                    flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                    font-bold

                    ${
                      currentView.startsWith(
                        "patient-"
                      )
                        ? "bg-emerald-500 text-white"
                        : "text-slate-600 dark:text-slate-300"
                    }
                  `}
                >
                  <User className="w-4 h-4" />

                  <span>
                    {lang === "ar"
                      ? "لوحة المريض"
                      : "Patient Portal"}
                  </span>
                </button>

                <button
                  onClick={() =>
                    navigateTo(
                      "patient-diet"
                    )
                  }
                  className="
                    flex
                    items-center
                    gap-3
                    px-3
                    py-2
                    rounded-xl
                    text-sm
                    text-slate-600
                    dark:text-slate-300
                  "
                >
                  <Utensils className="w-4 h-4" />

                  <span>
                    {lang === "ar"
                      ? "خطتي"
                      : "Diet Plan"}
                  </span>
                </button>
              </>
            )}

            {/* =================================
                Staff Navigation
            ================================== */}

            {isStaffLoggedIn && (
              <button
                onClick={
                  handleStaffDashboard
                }
                className={`
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-xl
                  text-sm
                  font-bold

                  ${
                    currentView.startsWith(
                      "staff-"
                    ) ||
                    currentView ===
                      "patients" ||
                    currentView ===
                      "settings" ||
                    currentView ===
                      "admin-dashboard"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 dark:text-slate-300"
                  }
                `}
              >
                <Stethoscope className="w-4 h-4" />

                <span>
                  {isAdmin
                    ? lang === "ar"
                      ? "لوحة المدير"
                      : "Admin Dashboard"
                    : lang === "ar"
                    ? "لوحة الموظف"
                    : "Staff Portal"}
                </span>
              </button>
            )}

            {/* Health Library */}

            <button
              onClick={() =>
                navigateTo(
                  "patient-library"
                )
              }
              className="
                flex
                items-center
                gap-2
                px-3
                py-2
                rounded-xl
                text-sm
                text-slate-600
                dark:text-slate-300
              "
            >
              <BookOpen className="w-4 h-4" />

              <span>
                {lang === "ar"
                  ? "المكتبة الصحية"
                  : "Health Library"}
              </span>
            </button>
          </nav>

          {/* =====================================
              Quick Actions
          ====================================== */}

          <div className="hidden sm:flex items-center gap-3">

            {/* Language */}

            <button
              onClick={toggleLang}
              className="
                flex
                items-center
                gap-1.5
                px-3
                py-2
                rounded-xl
                text-xs
                font-bold
                bg-slate-100
                dark:bg-slate-800
                text-slate-700
                dark:text-slate-200
                border
              "
            >
              <Globe
                className="
                  w-4
                  h-4
                  text-emerald-600
                "
              />

              <span>
                {lang === "ar"
                  ? "English"
                  : "العربية"}
              </span>
            </button>

            {/* Dark Mode */}

            <button
              onClick={() =>
                setIsDarkMode(
                  !isDarkMode
                )
              }
              className="
                p-2
                rounded-xl
                bg-slate-100
                dark:bg-slate-800
              "
            >
              {isDarkMode ? (
                <Sun
                  className="
                    w-4
                    h-4
                    text-amber-400
                  "
                />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Notifications */}

            {userRole !== "guest" && (
              <div className="relative">

                <button
                  onClick={() =>
                    setShowNotifsDropdown(
                      !showNotifsDropdown
                    )
                  }
                  className="
                    p-2
                    rounded-xl
                    bg-slate-100
                    dark:bg-slate-800
                    relative
                  "
                >
                  <Bell className="w-4 h-4" />

                  {unreadNotifs > 0 && (
                    <span
                      className="
                        absolute
                        -top-1
                        -right-1
                        w-4
                        h-4
                        rounded-full
                        bg-red-500
                        text-white
                        text-[10px]
                        flex
                        items-center
                        justify-center
                      "
                    >
                      {unreadNotifs}
                    </span>
                  )}
                </button>

                {showNotifsDropdown && (
                  <div
                    className="
                      absolute
                      left-0
                      mt-2
                      w-80
                      bg-white
                      dark:bg-slate-800
                      rounded-2xl
                      shadow-xl
                      border
                      p-4
                    "
                  >
                    <h4 className="font-bold text-sm mb-3">
                      {lang === "ar"
                        ? "الإشعارات"
                        : "Notifications"}
                    </h4>

                    {notifications.length ===
                    0 ? (
                      <p className="text-sm text-slate-500">
                        {lang === "ar"
                          ? "لا توجد إشعارات"
                          : "No notifications"}
                      </p>
                    ) : (
                      notifications.map(
                        (n) => (
                          <div
                            key={n.id}
                            className="
                              p-2
                              rounded-xl
                              bg-slate-50
                              dark:bg-slate-700
                              mb-2
                            "
                          >
                            <p className="text-xs font-bold">
                              {lang === "ar"
                                ? n.title
                                : n.titleEn}
                            </p>

                            <p className="text-[11px]">
                              {n.desc}
                            </p>
                          </div>
                        )
                      )
                    )}
                  </div>
                )}
              </div>
            )}

            {/* =================================
                Guest
            ================================== */}

            {userRole === "guest" &&
            !isStaffLoggedIn ? (
              <div className="flex gap-2">

                <button
                  onClick={
                    handlePatientLogin
                  }
                  className="
                    px-4
                    py-2
                    rounded-xl
                    font-bold
                    text-sm
                  "
                >
                  {lang === "ar"
                    ? "تسجيل الدخول"
                    : "Sign In"}
                </button>

                <button
                  onClick={() =>
                    navigateTo(
                      "register"
                    )
                  }
                  className="
                    px-5
                    py-2
                    rounded-xl
                    bg-emerald-500
                    text-white
                    font-bold
                    text-sm
                  "
                >
                  {lang === "ar"
                    ? "حساب جديد"
                    : "Register"}
                </button>

              </div>
            ) : (

              /* =================================
                 Logged User
              ================================= */

              <div className="flex items-center gap-2">

                <button
                  onClick={() =>
                    navigateTo(
                      isStaffLoggedIn
                        ? isAdmin
                          ? "admin-dashboard"
                          : "settings"
                        : "patient-profile"
                    )
                  }
                  className="
                    flex
                    items-center
                    gap-2
                    px-3
                    py-2
                    rounded-xl
                    bg-emerald-50
                    dark:bg-slate-800
                    border
                  "
                >

                  <div
                    className="
                      w-6
                      h-6
                      rounded-full
                      bg-emerald-500
                      text-white
                      flex
                      items-center
                      justify-center
                      text-xs
                    "
                  >
                    {userRole ===
                    "patient"
                      ? (
                          activePatient?.name
                            ? activePatient.name.charAt(
                                0
                              )
                            : "م"
                        )
                      : isAdmin
                      ? "م"
                      : "و"}
                  </div>

                  <span>
                    {userRole ===
                    "patient"
                      ? (
                          lang === "ar"
                            ? activePatient?.name ||
                              "مريض"
                            : activePatient?.nameEn ||
                              "Patient"
                        )
                      : getStaffDisplayName()}
                  </span>

                </button>

                {/* Logout */}

                <button
                  onClick={
                    handleLogout
                  }
                  className="
                    p-2
                    text-slate-400
                    hover:text-red-500
                    transition
                  "
                  title={
                    lang === "ar"
                      ? "تسجيل الخروج"
                      : "Logout"
                  }
                >
                  <LogOut className="w-4 h-4" />
                </button>

              </div>
            )}
          </div>

          {/* =====================================
              Mobile Menu Button
          ====================================== */}

          <div className="flex sm:hidden">

            <button
              onClick={() =>
                setMobileMenuOpen(
                  !mobileMenuOpen
                )
              }
              className="p-2"
            >
              {mobileMenuOpen ? (
                <X />
              ) : (
                <Menu />
              )}
            </button>

          </div>

        </div>
      </div>

      {/* =========================================
          Mobile Menu
      ========================================== */}

      {mobileMenuOpen && (
        <div
          className="
            sm:hidden
            p-4
            bg-white
            dark:bg-slate-900
            border-t
            border-slate-200
            dark:border-slate-800
          "
        >

          {/* Home */}

          <button
            onClick={() => {
              navigateTo("landing");
              setMobileMenuOpen(false);
            }}
            className="
              w-full
              text-right
              py-3
              font-bold
            "
          >
            {lang === "ar"
              ? "الرئيسية"
              : "Home"}
          </button>

          {/* Patient */}

          {userRole === "patient" && (
            <>
              <button
                onClick={() => {
                  navigateTo(
                    "patient-dashboard"
                  );
                  setMobileMenuOpen(
                    false
                  );
                }}
                className="
                  w-full
                  text-right
                  py-3
                  font-bold
                "
              >
                👤{" "}
                {lang === "ar"
                  ? "لوحة المريض"
                  : "Patient Portal"}
              </button>

              <button
                onClick={() => {
                  navigateTo(
                    "patient-diet"
                  );
                  setMobileMenuOpen(
                    false
                  );
                }}
                className="
                  w-full
                  text-right
                  py-3
                "
              >
                🍽️{" "}
                {lang === "ar"
                  ? "خطتي الغذائية"
                  : "Diet Plan"}
              </button>
            </>
          )}

          {/* =================================
              Staff
          ================================== */}

          {isStaffLoggedIn && (
            <button
              onClick={
                handleStaffDashboard
              }
              className="
                w-full
                text-right
                py-3
                font-bold
              "
            >
              🩺{" "}
              {isAdmin
                ? lang === "ar"
                  ? "لوحة المدير"
                  : "Admin Dashboard"
                : lang === "ar"
                ? "لوحة الموظف"
                : "Staff Portal"}
            </button>
          )}

          {/* Library */}

          <button
            onClick={() => {
              navigateTo(
                "patient-library"
              );
              setMobileMenuOpen(false);
            }}
            className="
              w-full
              text-right
              py-3
            "
          >
            📚{" "}
            {lang === "ar"
              ? "المكتبة الصحية"
              : "Health Library"}
          </button>

          {/* Staff Login */}

          {userRole === "guest" &&
          !isStaffLoggedIn && (
            <button
              onClick={
                handleStaffLogin
              }
              className="
                w-full
                text-right
                py-3
                font-bold
                text-emerald-600
              "
            >
              🩺{" "}
              {lang === "ar"
                ? "دخول الكادر الطبي"
                : "Staff Login"}
            </button>
          )}

          {/* Logout */}

          {(userRole !== "guest" ||
            isStaffLoggedIn) && (
            <button
              onClick={
                handleLogout
              }
              className="
                w-full
                text-right
                py-3
                font-bold
                text-red-500
              "
            >
              🚪{" "}
              {lang === "ar"
                ? "تسجيل الخروج"
                : "Logout"}
            </button>
          )}

        </div>
      )}
    </header>
  );
};