import React from "react";

import {
  AppProvider,
  useApp,
} from "./context/AppContext";

// ==============================
// Components
// ==============================
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// ==============================
// Public Pages
// ==============================
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { StaffLoginPage } from "./pages/StaffLoginPage";
import { RegistrationPage } from "./pages/RegistrationPage";

// ==============================
// Patient Pages
// ==============================
import { PatientDashboard } from "./pages/PatientDashboard";
import { PatientProfile } from "./pages/PatientProfile";
import { PatientDietPlan } from "./pages/PatientDietPlan";
import { PatientProgress } from "./pages/PatientProgress";
import { PatientAppointments } from "./pages/PatientAppointments";
import { PatientChat } from "./pages/PatientChat";
import { HealthLibrary } from "./pages/HealthLibrary";
import { PatientEvaluation } from "./pages/PatientEvaluation";
import { PatientPayments } from "./pages/PatientPayments";

// ==============================
// Staff Pages
// ==============================
import { StaffDashboard } from "./pages/StaffDashboard";
import { PatientManagement } from "./pages/PatientManagement";
import Patients from "./pages/Patients";
import { PatientMedicalFile } from "./pages/PatientMedicalFile";
import { StaffAppointments } from "./pages/StaffAppointments";
import { DietPlanBuilder } from "./pages/DietPlanBuilder";
import { StaffUserManagement } from "./pages/StaffUserManagement";
import { StaffReports } from "./pages/StaffReports";
import { StaffAnalytics } from "./pages/StaffAnalytics";
import { ClinicSettings } from "./pages/ClinicSettings";
import { StaffChat } from "./pages/StaffChat";
import { StaffPayments } from "./pages/StaffPayments";

// ==============================
// Admin
// ==============================
import { AdminDashboard } from "./pages/AdminDashboard";

// =====================================================
// Main Content
// =====================================================

const MainContent = () => {
  const {
    currentView,
    activePatient,
    userRole,
    navigateTo,
    loginType,
  } = useApp();

  // ===================================================
  // Get Current User
  // ===================================================

  const getCurrentUser = () => {
    try {
      const storedUser =
        localStorage.getItem("currentUser");

      return storedUser
        ? JSON.parse(storedUser)
        : null;
    } catch (error) {
      console.error(
        "❌ Error reading currentUser:",
        error
      );

      return null;
    }
  };

  // ===================================================
  // Get Real Role
  // ===================================================

  const getCurrentRole = () => {
    const user = getCurrentUser();

    return user?.role || null;
  };

  // ===================================================
  // Staff Access
  // ===================================================

  const requireStaffAccess = (page) => {
    const role = getCurrentRole();

    if (
      userRole !== "staff" ||
      !role
    ) {
      navigateTo(
        "login",
        "staff"
      );

      return null;
    }

    return page;
  };

  // ===================================================
  // Admin Access
  // ===================================================

  const requireAdminAccess = (page) => {
    const role = getCurrentRole();

    if (
      userRole !== "staff" ||
      role !== "Admin"
    ) {
      navigateTo(
        "staff-dash",
        "staff"
      );

      return null;
    }

    return page;
  };

  // ===================================================
  // Nutritionist Access
  // ===================================================

  const requireNutritionistAccess = (page) => {
    const role = getCurrentRole();

    if (
      userRole !== "staff" ||
      !role
    ) {
      navigateTo(
        "login",
        "staff"
      );

      return null;
    }

    // المدير يستطيع الوصول لكل شيء
    if (role === "Admin") {
      return page;
    }

    // أخصائي التغذية
    if (role === "Nutritionist") {
      return page;
    }

    // الاستقبال لا يسمح له
    navigateTo(
      "staff-dash",
      "staff"
    );

    return null;
  };

  // ===================================================
  // Receptionist Access
  // ===================================================

  const requireReceptionistAccess = (page) => {
    const role = getCurrentRole();

    if (
      userRole !== "staff" ||
      !role
    ) {
      navigateTo(
        "login",
        "staff"
      );

      return null;
    }

    // المدير
    if (role === "Admin") {
      return page;
    }

    // أخصائي التغذية
    if (role === "Nutritionist") {
      return page;
    }

    // موظف الاستقبال
    if (role === "Receptionist") {
      return page;
    }

    navigateTo(
      "staff-dash",
      "staff"
    );

    return null;
  };

  // ===================================================
  // Patient Access
  // ===================================================

  const requirePatientAccess = (page) => {
    if (
      userRole !== "patient" ||
      !activePatient
    ) {
      navigateTo(
        "login",
        "patient"
      );

      return null;
    }

    return page;
  };

  // ===================================================
  // Patient Management Access
  // ===================================================

  const requirePatientManagementAccess = (page) => {
    const role = getCurrentRole();

    if (
      userRole !== "staff" ||
      !role
    ) {
      navigateTo(
        "login",
        "staff"
      );

      return null;
    }

    // Admin
    if (role === "Admin") {
      return page;
    }

    // Nutritionist
    if (role === "Nutritionist") {
      return page;
    }

    // Receptionist
    if (role === "Receptionist") {
      return page;
    }

    navigateTo(
      "staff-dash",
      "staff"
    );

    return null;
  };

  // ===================================================
  // Medical Access
  // ===================================================

  const requireMedicalAccess = (page) => {
    const role = getCurrentRole();

    if (
      userRole !== "staff" ||
      !role
    ) {
      navigateTo(
        "login",
        "staff"
      );

      return null;
    }

    // Admin
    if (role === "Admin") {
      return page;
    }

    // Nutritionist
    if (role === "Nutritionist") {
      return page;
    }

    // Receptionist ممنوع
    navigateTo(
      "staff-dash",
      "staff"
    );

    return null;
  };

  // ===================================================
  // Staff Dashboard
  // ===================================================

  const renderStaffDashboard = () => {
    const role = getCurrentRole();

    if (
      userRole !== "staff" ||
      !role
    ) {
      navigateTo(
        "login",
        "staff"
      );

      return null;
    }

    return <StaffDashboard />;
  };

  // ===================================================
  // Render View
  // ===================================================

  const renderView = () => {
    switch (currentView) {

      // =================================================
      // Public
      // =================================================

      case "landing":
        return <LandingPage />;

      case "login":
        return loginType === "staff"
          ? <StaffLoginPage />
          : <LoginPage />;

      case "register":
        return <RegistrationPage />;

      case "patient-library":
        return <HealthLibrary />;

      // =================================================
      // Patient
      // =================================================

      case "patient-dashboard":
        return requirePatientAccess(
          <PatientDashboard />
        );

      case "patient-profile":
        return requirePatientAccess(
          <PatientProfile />
        );

      case "patient-diet":
        return requirePatientAccess(
          <PatientDietPlan />
        );

      case "patient-progress":
        return requirePatientAccess(
          <PatientProgress />
        );

      case "patient-appointments":
        return requirePatientAccess(
          <PatientAppointments />
        );

      case "patient-chat":
        return requirePatientAccess(
          <PatientChat />
        );

      // =================================================
      // Patient Payments
      // =================================================

      case "patient-payments":
        return requirePatientAccess(
          <PatientPayments />
        );

      // =================================================
      // Admin Dashboard
      // =================================================

      case "admin-dashboard":
        return requireAdminAccess(
          <AdminDashboard />
        );

      // =================================================
      // Staff Dashboard
      // =================================================

      case "staff-dash":
        return renderStaffDashboard();

      // =================================================
      // Patient Management
      // Admin + Nutritionist + Receptionist
      // =================================================

      case "staff-patients":
        return requirePatientManagementAccess(
          <PatientManagement />
        );

      case "patients":
        return requirePatientManagementAccess(
          <Patients />
        );

      // =================================================
      // Patient Medical File
      // Admin + Nutritionist
      // =================================================

      case "staff-patient-file":
        return requireMedicalAccess(
          activePatient ? (
            <PatientMedicalFile />
          ) : (
            <PatientManagement />
          )
        );

      // =================================================
      // Patient Evaluation
      // Admin + Nutritionist
      // =================================================

      case "staff-patient-evaluation":
        return requireMedicalAccess(
          activePatient ? (
            <PatientEvaluation />
          ) : (
            <PatientManagement />
          )
        );

      // =================================================
      // Appointments
      // Admin + Nutritionist + Receptionist
      // =================================================

      case "staff-appointments":
        return requireReceptionistAccess(
          <StaffAppointments />
        );

      // =================================================
      // Payments
      // Admin + Nutritionist + Receptionist
      // =================================================

      case "staff-payments":
        return requireReceptionistAccess(
          <StaffPayments />
        );

      // =================================================
      // Chat
      // Admin + Nutritionist + Receptionist
      // =================================================

      case "staff-chat":
        return requireReceptionistAccess(
          <StaffChat />
        );

      // =================================================
      // Diet Plan
      // Admin + Nutritionist
      // =================================================

      case "staff-diet-builder":
        return requireNutritionistAccess(
          <DietPlanBuilder />
        );

      // =================================================
      // Users Management
      // Admin Only
      // =================================================

      case "staff-users":
        return requireAdminAccess(
          <StaffUserManagement />
        );

      // =================================================
      // Reports
      // Admin + Nutritionist
      // =================================================

      case "staff-reports":
        return requireNutritionistAccess(
          <StaffReports />
        );

      // =================================================
      // Analytics
      // Admin + Nutritionist
      // =================================================

      case "staff-analytics":
        return requireNutritionistAccess(
          <StaffAnalytics />
        );

      // =================================================
      // Clinic Settings
      // Admin Only
      // =================================================

      case "settings":
        return requireAdminAccess(
          <ClinicSettings />
        );

      // =================================================
      // Default
      // =================================================

      default:
        return <LandingPage />;
    }
  };

  // =====================================================
  // Main Layout
  // =====================================================

  return (
    <div
      className="
        min-h-screen
        flex
        flex-col
        justify-between
        bg-slate-50
        dark:bg-slate-950
      "
    >
      <div className="flex-1">

        <Navbar />

        <main className="w-full">
          {renderView()}
        </main>

      </div>

      <Footer />
    </div>
  );
};

// =====================================================
// App
// =====================================================

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
