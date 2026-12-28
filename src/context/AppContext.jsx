import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AppContext = createContext();

export const initialMockPatients = [];
export const initialAppointments = [];

// ======================================================
// LocalStorage Helper
// ======================================================

const getStorage = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.error(`Storage error for ${key}:`, error);

    return fallback;
  }
};

// ======================================================
// Provider
// ======================================================

export const AppProvider = ({ children }) => {

  // ====================================================
  // Navigation
  // ====================================================

  const [currentView, setCurrentView] =
    useState("landing");

  // نوع صفحة تسجيل الدخول
  const [loginType, setLoginType] =
    useState("patient");

  // ====================================================
  // Language
  // ====================================================

  const [lang, setLang] =
    useState("ar");

  // ====================================================
  // Dark Mode
  // ====================================================

  const [isDarkMode, setIsDarkMode] =
    useState(false);

  // ====================================================
  // User Role
  // ====================================================

  const [userRole, setUserRoleState] =
    useState("guest");

  // ====================================================
  // Staff Authentication
  // ====================================================

  const [staffAuthenticated, setStaffAuthenticated] =
    useState(() => {
      return (
        localStorage.getItem(
          "staffAuthenticated"
        ) === "true"
      );
    });

  // ====================================================
  // Patients
  // ====================================================

  const [patients, setPatients] = useState(() =>
    getStorage(
      "patients",
      initialMockPatients
    )
  );

  // ====================================================
  // Active Patient ID
  // ====================================================

  const [activePatientId, setActivePatientId] =
    useState(() =>
      localStorage.getItem(
        "activePatientId"
      )
    );

  // ====================================================
  // Active Patient Data
  // ====================================================

  const [activePatientData, setActivePatientData] =
    useState(() =>
      getStorage(
        "currentPatient",
        null
      )
    );

  // ====================================================
  // Appointments
  // ====================================================

  const [appointments, setAppointments] =
    useState(() =>
      getStorage(
        "appointments",
        initialAppointments
      )
    );

  // ====================================================
  // Labs
  // ====================================================

  const [uploadedLabs, setUploadedLabs] =
    useState(() =>
      getStorage(
        "uploadedLabs",
        []
      )
    );

  // ====================================================
  // Notifications
  // ====================================================

  const [notifications, setNotifications] =
    useState(() =>
      getStorage(
        "notifications",
        []
      )
    );

  // ====================================================
  // Water
  // ====================================================

  const [waterIntake, setWaterIntake] =
    useState(1750);

  // ====================================================
  // Sleep
  // ====================================================

  const [sleepHours, setSleepHours] =
    useState(7.5);

  // ====================================================
  // Meals
  // ====================================================

  const [mealsChecked, setMealsChecked] =
    useState([
      "breakfast",
      "lunch-snack",
    ]);

  // ====================================================
  // Active Patient
  // ====================================================

  const patientFromList = patients.find(
    (patient) =>
      String(patient.id) ===
      String(activePatientId)
  );

  const activePatient =
    patientFromList &&
    activePatientData
      ? {
          ...patientFromList,
          ...activePatientData,
        }
      : patientFromList ||
        (
          activePatientData &&
          String(activePatientData.id) ===
            String(activePatientId)
            ? activePatientData
            : null
        );

  // ====================================================
  // Save Patients
  // ====================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        "patients",
        JSON.stringify(patients)
      );
    } catch (error) {
      console.error(
        "Failed to save patients:",
        error
      );
    }
  }, [patients]);

  // ====================================================
  // Save Appointments
  // ====================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
      );
    } catch (error) {
      console.error(
        "Failed to save appointments:",
        error
      );
    }
  }, [appointments]);

  // ====================================================
  // Save Labs
  // ====================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        "uploadedLabs",
        JSON.stringify(uploadedLabs)
      );
    } catch (error) {
      console.error(
        "Failed to save labs:",
        error
      );
    }
  }, [uploadedLabs]);

  // ====================================================
  // Save Notifications
  // ====================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        "notifications",
        JSON.stringify(notifications)
      );
    } catch (error) {
      console.error(
        "Failed to save notifications:",
        error
      );
    }
  }, [notifications]);

  // ====================================================
  // Save Active Patient ID
  // ====================================================

  useEffect(() => {

    if (
      activePatientId !== null &&
      activePatientId !== undefined
    ) {
      localStorage.setItem(
        "activePatientId",
        String(activePatientId)
      );
    } else {
      localStorage.removeItem(
        "activePatientId"
      );
    }

  }, [activePatientId]);

  // ====================================================
  // Save Active Patient Data
  // ====================================================

  useEffect(() => {

    if (activePatientData) {
      localStorage.setItem(
        "currentPatient",
        JSON.stringify(activePatientData)
      );
    } else {
      localStorage.removeItem(
        "currentPatient"
      );
    }

  }, [activePatientData]);

  // ====================================================
  // Save Staff Authentication
  // ====================================================

  useEffect(() => {

    if (staffAuthenticated) {
      localStorage.setItem(
        "staffAuthenticated",
        "true"
      );
    } else {
      localStorage.removeItem(
        "staffAuthenticated"
      );
    }

  }, [staffAuthenticated]);

  // ====================================================
  // Language Direction
  // ====================================================

  useEffect(() => {

    document.documentElement.dir =
      lang === "ar"
        ? "rtl"
        : "ltr";

    document.documentElement.lang =
      lang;

  }, [lang]);

  // ====================================================
  // Dark Mode
  // ====================================================

  useEffect(() => {

    if (isDarkMode) {
      document.documentElement.classList.add(
        "dark"
      );
    } else {
      document.documentElement.classList.remove(
        "dark"
      );
    }

  }, [isDarkMode]);

  // ====================================================
  // Select Patient
  // ====================================================

  const selectPatient = (id) => {

    if (
      id === null ||
      id === undefined
    ) {
      setActivePatientId(null);
      setActivePatientData(null);
      return;
    }

    const selectedPatient =
      patients.find(
        (patient) =>
          String(patient.id) ===
          String(id)
      );

    setActivePatientId(
      String(id)
    );

    if (selectedPatient) {
      setActivePatientData(
        selectedPatient
      );
    }
  };

  // ====================================================
  // Set Active Patient
  // ====================================================

  const setActivePatient = (patient) => {

    if (!patient) {
      setActivePatientId(null);
      setActivePatientData(null);
      return;
    }

    const normalizedPatient = {
      ...patient,
      id: String(patient.id),
    };

    setActivePatientId(
      String(normalizedPatient.id)
    );

    setActivePatientData(
      normalizedPatient
    );

    setPatients((prevPatients) => {

      const exists =
        prevPatients.some(
          (p) =>
            String(p.id) ===
            String(normalizedPatient.id)
        );

      if (exists) {

        return prevPatients.map((p) =>
          String(p.id) ===
          String(normalizedPatient.id)
            ? {
                ...p,
                ...normalizedPatient,
              }
            : p
        );
      }

      return [
        normalizedPatient,
        ...prevPatients,
      ];
    });
  };

  // ====================================================
  // Update Patient
  // ====================================================

  const updatePatient = (
    patientId,
    updates
  ) => {

    if (
      patientId === null ||
      patientId === undefined
    ) {
      return null;
    }

    let updatedPatient = null;

    setPatients((prevPatients) => {

      return prevPatients.map((patient) => {

        if (
          String(patient.id) !==
          String(patientId)
        ) {
          return patient;
        }

        updatedPatient = {
          ...patient,
          ...updates,
          id: String(patient.id),
        };

        return updatedPatient;
      });
    });

    setActivePatientData((prev) => {

      if (
        !prev ||
        String(prev.id) !==
          String(patientId)
      ) {
        return prev;
      }

      return {
        ...prev,
        ...updates,
        id: String(patientId),
      };
    });

    return updatedPatient;
  };

  // ====================================================
  // Update Patient Diet Plan
  // ====================================================

  const updatePatientDietPlan = async (
    patientId,
    dietPlan
  ) => {

    if (
      patientId === null ||
      patientId === undefined
    ) {

      console.error(
        "❌ Cannot save diet plan: patient ID is missing."
      );

      return;
    }

    if (!dietPlan) {

      console.error(
        "❌ Cannot save diet plan: diet plan is empty."
      );

      return;
    }

    const normalizedPatientId =
      String(patientId);

    const normalizedDietPlan = {

      ...dietPlan,

      status:
        dietPlan.status ||
        "active",

      createdAt:
        dietPlan.createdAt ||
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString(),

      meals:
        Array.isArray(dietPlan.meals)
          ? dietPlan.meals
          : [],
    };

    try {

      const response = await fetch(
        `http://localhost:5000/api/patients/${normalizedPatientId}/diet-plan`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            plan_name:
              normalizedDietPlan.plan_name ||
              normalizedDietPlan.planName ||
              "Nutrition Plan",

            status:
              normalizedDietPlan.status,

            calories:
              normalizedDietPlan.calories ||
              null,

            notes:
              normalizedDietPlan.notes ||
              null,

            meals:
              normalizedDietPlan.meals,
          }),
        }
      );

      const data =
        await response.json();

      console.log(
        "📥 Diet plan server response:",
        data
      );

      if (!response.ok) {

        throw new Error(
          data.error ||
          "Failed to save diet plan"
        );
      }

      console.log(
        "✅ Diet plan saved to MySQL:",
        data
      );

      setPatients((prevPatients) => {

        return prevPatients.map(
          (patient) => {

            if (
              String(patient.id) !==
              normalizedPatientId
            ) {
              return patient;
            }

            return {

              ...patient,

              dietPlan:
                normalizedDietPlan,

              diet_plan:
                normalizedDietPlan,

              status:
                "active",

              evaluation_status:
                patient.evaluation_status ===
                "pending"
                  ? "approved"
                  : patient.evaluation_status,
            };
          }
        );
      });

      setActivePatientData((prev) => {

        if (
          !prev ||
          String(prev.id) !==
            normalizedPatientId
        ) {
          return prev;
        }

        return {

          ...prev,

          dietPlan:
            normalizedDietPlan,

          diet_plan:
            normalizedDietPlan,

          status:
            "active",

          evaluation_status:
            prev.evaluation_status ===
            "pending"
              ? "approved"
              : prev.evaluation_status,
        };
      });

      console.log(
        "✅ Diet plan saved successfully for patient:",
        normalizedPatientId
      );

      console.log(
        "📋 Saved diet plan:",
        normalizedDietPlan
      );

      return normalizedDietPlan;

    } catch (error) {

      console.error(
        "❌ updatePatientDietPlan error:",
        error
      );

      throw error;
    }
  };

  // ====================================================
  // Add Patient
  // ====================================================

  const addPatient = async (patientData) => {

    try {

      console.log(
        "📤 Sending patient data:",
        patientData
      );

      const response = await fetch(
        "http://localhost:5000/api/patients",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            name:
              patientData.name,

            age:
              Number(
                patientData.age
              ),

            gender:
              patientData.gender,

            weight:
              Number(
                patientData.weight
              ),

            height:
              Number(
                patientData.height
              ),

            health_condition:
              patientData.healthCondition ||
              null,

            phone:
              patientData.phone,

            email:
              String(
                patientData.email || ""
              )
                .trim()
                .toLowerCase(),

            password:
              patientData.password,

            evaluation_status:
              "pending",
          }),
        }
      );

      const data =
        await response.json();

      console.log(
        "📥 Server response:",
        data
      );

      if (!response.ok) {

        throw new Error(
          data.error ||
          "Failed to create patient"
        );
      }

      const newPatient = {

        ...data,

        id:
          String(data.id),

        name:
          data.name || "",

        age:
          Number(data.age || 0),

        gender:
          data.gender || "",

        weight:
          Number(data.weight || 0),

        height:
          Number(data.height || 0),

        phone:
          data.phone || "",

        email:
          data.email || "",

        targetWeight:
          null,

        healthCondition:
          data.health_condition ||
          null,

        healthConditionEn:
          null,

        goal:
          patientData.goal ||
          null,

        goalEn:
          patientData.goalEn ||
          null,

        assignedDoctor:
          null,

        assignedDoctorEn:
          null,

        adherence:
          0,

        progress:
          0,

        visitsCount:
          0,

        dietPlan:
          null,

        diet_plan:
          null,

        nextAppointment:
          null,

        status:
          "pending",

        evaluation_status:
          data.evaluation_status ||
          "pending",

        joinDate:
          new Date()
            .toISOString()
            .split("T")[0],
      };

      setPatients((prev) => [
        newPatient,
        ...prev,
      ]);

      setActivePatient(
        newPatient
      );

      console.log(
        "✅ Patient created:",
        newPatient
      );

      return newPatient;

    } catch (error) {

      console.error(
        "❌ addPatient error:",
        error
      );

      throw error;
    }
  };

  // ====================================================
  // Delete Patient
  // ====================================================

  const deletePatient = async (id) => {

    try {

      const response = await fetch(
        `http://localhost:5000/api/patients/${id}`,
        {
          method: "DELETE",
        }
      );

      const data =
        await response.json();

      if (!response.ok) {

        throw new Error(
          data.error ||
          "Failed to delete patient"
        );
      }

      setPatients((prev) =>
        prev.filter(
          (patient) =>
            String(patient.id) !==
            String(id)
        )
      );

      if (
        String(activePatientId) ===
        String(id)
      ) {

        setActivePatientId(null);
        setActivePatientData(null);
      }

    } catch (error) {

      console.error(
        "❌ deletePatient error:",
        error
      );

      throw error;
    }
  };

  // ====================================================
  // Water
  // ====================================================

  const addWater = (
    amount = 250
  ) => {

    setWaterIntake((prev) =>
      Math.min(
        prev + amount,
        4000
      )
    );
  };

  // ====================================================
  // Meals
  // ====================================================

  const toggleMealCheck = (
    mealId
  ) => {

    setMealsChecked((prev) =>
      prev.includes(mealId)
        ? prev.filter(
            (item) =>
              item !== mealId
          )
        : [
            ...prev,
            mealId,
          ]
    );
  };

  // ====================================================
  // Staff Login
  // ====================================================

  const loginStaff = (user) => {
  setStaffAuthenticated(true);

  if (user) {
    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    localStorage.setItem(
      "userRole",
      user.role
    );

    localStorage.setItem(
      "userId",
      String(user.id)
    );
  }

  setUserRoleState("staff");

  if (user?.role === "Admin") {
    setCurrentView("admin-dashboard");
  } else {
    setCurrentView("staff-dash");
  }
};

  // ====================================================
  // Staff Logout
  // ====================================================

  const logoutStaff = () => {

    setStaffAuthenticated(false);

    setUserRoleState("guest");

    setCurrentView(
      "landing"
    );
  };

  // ====================================================
  // User Role
  // ====================================================

  const setUserRole = (
    role
  ) => {

    if (role === "staff") {

      if (staffAuthenticated) {
        setUserRoleState(
          "staff"
        );
      }

      return;
    }

    setUserRoleState(
      role
    );
  };

  // ====================================================
  // Protected Staff Views
  // ====================================================

  const staffViews = [

    "staff-dash",

    "staff-patients",

    "patients",

    "staff-patient-file",

    "staff-patient-evaluation",

    "staff-appointments",

    "staff-chat",
    "staff-payments",

    "staff-diet-builder",

    "staff-users",

    "staff-reports",

    "staff-analytics",

    "settings",

  ];

  // ====================================================
  // Navigation
  // ====================================================

  const navigateTo = (
    view,
    role = null
  ) => {

    // ----------------------------------------------
    // تحديد نوع صفحة تسجيل الدخول
    // ----------------------------------------------

    if (view === "login") {

      if (role === "staff") {
        setLoginType("staff");
      } else {
        setLoginType("patient");
      }

    }

    // ----------------------------------------------
    // Staff protection
    // ----------------------------------------------

    if (
      staffViews.includes(view) &&
      !staffAuthenticated
    ) {

      setUserRoleState(
        "guest"
      );

      setLoginType("staff");

      setCurrentView(
        "login"
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    // ----------------------------------------------
    // Staff role protection
    // ----------------------------------------------

    if (
      role === "staff" &&
      !staffAuthenticated
    ) {

      setUserRoleState(
        "guest"
      );

      setLoginType("staff");

      setCurrentView(
        "login"
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    // ----------------------------------------------
    // Patient Role
    // ----------------------------------------------

    if (
      role === "patient"
    ) {

      setLoginType("patient");

      if (view !== "login") {

        if (!activePatient) {

          setCurrentView(
            "login"
          );

          setLoginType("patient");

          setUserRoleState(
            "guest"
          );

          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });

          return;
        }

        setUserRoleState(
          "patient"
        );
      }
    }

    // ----------------------------------------------
    // Staff Role
    // ----------------------------------------------

    if (
      role === "staff" &&
      staffAuthenticated
    ) {

      setUserRoleState(
        "staff"
      );
    }

    // ----------------------------------------------
    // Navigate
    // ----------------------------------------------

    setCurrentView(
      view
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ====================================================
  // Provider
  // ====================================================

  return (

    <AppContext.Provider
      value={{

        // --------------------------------------------
        // Navigation
        // --------------------------------------------

        currentView,

        setCurrentView,

        navigateTo,

        loginType,

        setLoginType,

        // --------------------------------------------
        // Language
        // --------------------------------------------

        lang,

        setLang,

        // --------------------------------------------
        // Dark Mode
        // --------------------------------------------

        isDarkMode,

        setIsDarkMode,

        // --------------------------------------------
        // User Role
        // --------------------------------------------

        userRole,

        setUserRole,

        // --------------------------------------------
        // Staff Authentication
        // --------------------------------------------

        staffAuthenticated,

        loginStaff,

        logoutStaff,

        // --------------------------------------------
        // Patients
        // --------------------------------------------

        patients,

        setPatients,

        addPatient,

        deletePatient,

        updatePatient,

        // --------------------------------------------
        // Diet Plan
        // --------------------------------------------

        updatePatientDietPlan,

        // --------------------------------------------
        // Active Patient
        // --------------------------------------------

        activePatient,

        activePatientId,

        setActivePatientId,

        setActivePatientData,

        setActivePatient,

        selectPatient,

        // --------------------------------------------
        // Appointments
        // --------------------------------------------

        appointments,

        setAppointments,

        // --------------------------------------------
        // Labs
        // --------------------------------------------

        uploadedLabs,

        setUploadedLabs,

        // --------------------------------------------
        // Notifications
        // --------------------------------------------

        notifications,

        setNotifications,

        // --------------------------------------------
        // Water
        // --------------------------------------------

        waterIntake,

        addWater,

        // --------------------------------------------
        // Sleep
        // --------------------------------------------

        sleepHours,

        setSleepHours,

        // --------------------------------------------
        // Meals
        // --------------------------------------------

        mealsChecked,

        toggleMealCheck,

      }}
    >

      {children}

    </AppContext.Provider>
  );
};

// ======================================================
// useApp
// ======================================================

export const useApp = () =>
  useContext(AppContext);