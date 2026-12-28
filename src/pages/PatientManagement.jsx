
import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useApp } from "../context/AppContext";

import {
  Search,
  Plus,
  Trash2,
  FileText,
  X,
  Edit,
  RefreshCw,
  Users,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export const PatientManagement = () => {
  const {
    lang,
    patients,
    setPatients,
    navigateTo,
    selectPatient,
  } = useApp();

  // ==========================================
  // Search
  // ==========================================

  const [searchQuery, setSearchQuery] =
    useState("");

  // ==========================================
  // Add Modal
  // ==========================================

  const [showAddModal, setShowAddModal] =
    useState(false);

  // ==========================================
  // Edit Modal
  // ==========================================

  const [showEditModal, setShowEditModal] =
    useState(false);

  const [selectedPatient, setSelectedPatient] =
    useState(null);

  // ==========================================
  // Loading
  // ==========================================

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  // ==========================================
  // Messages
  // ==========================================

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // ==========================================
  // Empty Patient
  // ==========================================

  const emptyPatient = {
    name: "",
    gender: "ذكر",
    age: "",
    weight: "",
    height: "",
    health_condition: "",
    phone: "",
    email: "",
    password: "",
  };

  const [newPatient, setNewPatient] =
    useState(emptyPatient);

  // ==========================================
  // Load Patients
  // ==========================================

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/patients"
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to fetch patients"
        );
      }

      if (!Array.isArray(data)) {
        throw new Error(
          "Invalid patients response"
        );
      }

      const formattedPatients =
        data.map((patient) => {

          const weight =
            Number(patient.weight);

          const height =
            Number(patient.height);

          const bmi =
            weight > 0 &&
            height > 0
              ? (
                  weight /
                  Math.pow(
                    height / 100,
                    2
                  )
                ).toFixed(1)
              : null;

          return {
            ...patient,

            id: String(
              patient.id
            ),

            age:
              Number(
                patient.age || 0
              ),

            weight:
              Number(
                patient.weight || 0
              ),

            height:
              Number(
                patient.height || 0
              ),

            bmi,

            evaluation_status:
              patient.evaluation_status ||
              "pending",

            adherence:
              patient.adherence ??
              null,

            assignedDoctor:
              patient.assignedDoctor ||
              patient.assigned_doctor ||
              "غير محدد",
          };
        });

      setPatients(
        formattedPatients
      );

    } catch (error) {

      console.error(
        "❌ Fetch patients error:",
        error
      );

      setError(
        lang === "ar"
          ? "تعذر تحميل المرضى من قاعدة البيانات"
          : "Failed to load patients from database"
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Initial Load
  // ==========================================

  useEffect(() => {
    fetchPatients();
  }, []);

  // ==========================================
  // Clear Messages
  // ==========================================

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  // ==========================================
  // Open Add
  // ==========================================

  const openAddModal = () => {
    clearMessages();

    setNewPatient({
      ...emptyPatient,
    });

    setShowAddModal(true);
  };

  // ==========================================
  // Open Edit
  // ==========================================

  const openEditModal = (patient) => {
    clearMessages();

    setSelectedPatient({
      ...patient,

      id: String(
        patient.id
      ),

      age:
        patient.age || "",

      weight:
        patient.weight || "",

      height:
        patient.height || "",

      gender:
        patient.gender || "ذكر",

      health_condition:
        patient.health_condition ||
        "",

      phone:
        patient.phone || "",

      email:
        patient.email || "",
    });

    setShowEditModal(true);
  };

  // ==========================================
  // Close Add
  // ==========================================

  const closeAddModal = () => {
    if (saving) {
      return;
    }

    setShowAddModal(false);

    setNewPatient({
      ...emptyPatient,
    });
  };

  // ==========================================
  // Close Edit
  // ==========================================

  const closeEditModal = () => {
    if (saving) {
      return;
    }

    setShowEditModal(false);

    setSelectedPatient(null);
  };

  // ==========================================
  // Add Patient
  // ==========================================

  const handleAddPatient = async (e) => {
    e.preventDefault();

    clearMessages();

    // ------------------------------------------
    // Validation
    // ------------------------------------------

    if (
      !newPatient.name.trim() ||
      !newPatient.age ||
      !newPatient.gender ||
      !newPatient.weight ||
      !newPatient.height ||
      !newPatient.phone.trim() ||
      !newPatient.email.trim() ||
      !newPatient.password.trim()
    ) {
      setError(
        lang === "ar"
          ? "يرجى تعبئة جميع الحقول المطلوبة"
          : "Please fill all required fields"
      );

      return;
    }

    if (
      newPatient.password.length <
      6
    ) {
      setError(
        lang === "ar"
          ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل"
          : "Password must be at least 6 characters"
      );

      return;
    }

    try {
      setSaving(true);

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
              newPatient.name.trim(),

            age:
              Number(
                newPatient.age
              ),

            gender:
              newPatient.gender,

            weight:
              Number(
                newPatient.weight
              ),

            height:
              Number(
                newPatient.height
              ),

            health_condition:
              newPatient.health_condition.trim() ||
              null,

            phone:
              newPatient.phone.trim(),

            email:
              newPatient.email
                .trim()
                .toLowerCase(),

            password:
              newPatient.password,

            evaluation_status:
              "pending",
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to add patient"
        );
      }

      const patient = {
        ...data,

        id: String(
          data.id
        ),

        age:
          Number(
            data.age || 0
          ),

        weight:
          Number(
            data.weight || 0
          ),

        height:
          Number(
            data.height || 0
          ),

        bmi: null,

        evaluation_status:
          data.evaluation_status ||
          "pending",

        adherence: null,

        assignedDoctor:
          "غير محدد",
      };

      // ------------------------------------------
      // Update State
      // ------------------------------------------

      setPatients(
        (prevPatients) => [
          patient,
          ...prevPatients,
        ]
      );

      // ------------------------------------------
      // Success
      // ------------------------------------------

      setSuccess(
        lang === "ar"
          ? "تم إضافة المريض بنجاح"
          : "Patient added successfully"
      );

      closeAddModal();

      // إعادة تحميل للتأكد من MySQL
      await fetchPatients();

    } catch (error) {

      console.error(
        "❌ Add patient error:",
        error
      );

      setError(
        error.message ||
          (lang === "ar"
            ? "حدث خطأ أثناء إضافة المريض"
            : "An error occurred while adding the patient")
      );

    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // Edit Patient
  // ==========================================

  const handleEditPatient = async (e) => {
    e.preventDefault();

    clearMessages();

    if (!selectedPatient) {
      return;
    }

    // ------------------------------------------
    // Validation
    // ------------------------------------------

    if (
      !selectedPatient.name?.trim() ||
      !selectedPatient.age ||
      !selectedPatient.gender ||
      !selectedPatient.weight ||
      !selectedPatient.height ||
      !selectedPatient.phone?.trim() ||
      !selectedPatient.email?.trim()
    ) {
      setError(
        lang === "ar"
          ? "يرجى تعبئة جميع الحقول المطلوبة"
          : "Please fill all required fields"
      );

      return;
    }

    try {
      setSaving(true);

      const response =
        await fetch(
          `http://localhost:5000/api/patients/${selectedPatient.id}`,
          {
            method: "PUT",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              name:
                selectedPatient.name.trim(),

              age:
                Number(
                  selectedPatient.age
                ),

              gender:
                selectedPatient.gender,

              weight:
                Number(
                  selectedPatient.weight
                ),

              height:
                Number(
                  selectedPatient.height
                ),

              health_condition:
                selectedPatient.health_condition?.trim() ||
                null,

              phone:
                selectedPatient.phone.trim(),

              email:
                selectedPatient.email
                  .trim()
                  .toLowerCase(),
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to update patient"
        );
      }

      const updatedPatient =
        {
          ...selectedPatient,

          age:
            Number(
              selectedPatient.age
            ),

          weight:
            Number(
              selectedPatient.weight
            ),

          height:
            Number(
              selectedPatient.height
            ),

          bmi:
            selectedPatient.weight &&
            selectedPatient.height
              ? (
                  Number(
                    selectedPatient.weight
                  ) /
                  Math.pow(
                    Number(
                      selectedPatient.height
                    ) / 100,
                    2
                  )
                ).toFixed(1)
              : null,
        };

      setPatients(
        (prevPatients) =>
          prevPatients.map(
            (patient) =>
              String(
                patient.id
              ) ===
              String(
                selectedPatient.id
              )
                ? {
                    ...patient,
                    ...updatedPatient,
                  }
                : patient
          )
      );

      setSuccess(
        lang === "ar"
          ? "تم تعديل بيانات المريض بنجاح"
          : "Patient updated successfully"
      );

      closeEditModal();

      await fetchPatients();

    } catch (error) {

      console.error(
        "❌ Edit patient error:",
        error
      );

      setError(
        error.message ||
          (lang === "ar"
            ? "حدث خطأ أثناء تعديل بيانات المريض"
            : "An error occurred while updating the patient")
      );

    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // Delete Patient
  // ==========================================

  const handleDeletePatient = async (
    patientId
  ) => {

    clearMessages();

    const patient =
      patients.find(
        (item) =>
          String(item.id) ===
          String(patientId)
      );

    const confirmed =
      window.confirm(
        lang === "ar"
          ? `هل أنت متأكد من حذف ملف المريض "${patient?.name || ""}"؟`
          : `Are you sure you want to delete "${patient?.name || ""}"?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setLoading(true);

      const response =
        await fetch(
          `http://localhost:5000/api/patients/${patientId}`,
          {
            method: "DELETE",
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to delete patient"
        );
      }

      setPatients(
        (prevPatients) =>
          prevPatients.filter(
            (item) =>
              String(item.id) !==
              String(patientId)
          )
      );

      setSuccess(
        lang === "ar"
          ? "تم حذف المريض بنجاح"
          : "Patient deleted successfully"
      );

    } catch (error) {

      console.error(
        "❌ Delete patient error:",
        error
      );

      setError(
        error.message ||
          (lang === "ar"
            ? "حدث خطأ أثناء حذف المريض"
            : "An error occurred while deleting the patient")
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Open Patient File
  // ==========================================

  const openPatientFile = (
    patient
  ) => {

    selectPatient(
      patient.id
    );

    navigateTo(
      "staff-patient-file",
      "staff"
    );
  };

  // ==========================================
  // Search
  // ==========================================

  const filteredPatients =
    useMemo(() => {

      const query =
        searchQuery
          .trim()
          .toLowerCase();

      if (!query) {
        return patients;
      }

      return patients.filter(
        (patient) =>
          String(
            patient.name || ""
          )
            .toLowerCase()
            .includes(query) ||

          String(
            patient.id || ""
          )
            .toLowerCase()
            .includes(query) ||

          String(
            patient.phone || ""
          )
            .toLowerCase()
            .includes(query) ||

          String(
            patient.email || ""
          )
            .toLowerCase()
            .includes(query)
      );
    }, [
      patients,
      searchQuery,
    ]);

  // ==========================================
  // Status
  // ==========================================

  const getStatus = (
    patient
  ) => {

    if (
      patient.dietPlan?.status ===
        "active" ||
      patient.diet_plan?.status ===
        "active"
    ) {
      return {
        text:
          lang === "ar"
            ? "تم إعداد الخطة الغذائية"
            : "Diet Plan Ready",

        className:
          "bg-emerald-100 text-emerald-700",
      };
    }

    if (
      patient.evaluation_status ===
        "completed" ||
      patient.evaluation_status ===
        "approved"
    ) {
      return {
        text:
          lang === "ar"
            ? "تم التقييم"
            : "Evaluated",

        className:
          "bg-blue-100 text-blue-700",
      };
    }

    return {
      text:
        lang === "ar"
          ? "بانتظار تقييم الطبيب"
          : "Waiting for Evaluation",

      className:
        "bg-yellow-100 text-yellow-700",
    };
  };

  // ==========================================
  // Render
  // ==========================================

  return (
    <div
      className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        py-8
        space-y-6
      "
      dir={
        lang === "ar"
          ? "rtl"
          : "ltr"
      }
    >

      {/* ======================================
          Header
      ======================================= */}

      <div
        className="
          bg-white
          dark:bg-slate-800
          rounded-3xl
          p-6
          sm:p-8
          border
          border-slate-100
          dark:border-slate-700
          shadow-xl
          flex
          flex-col
          sm:flex-row
          items-start
          sm:items-center
          justify-between
          gap-5
        "
      >

        <div>

          <div
            className="
              inline-flex
              items-center
              gap-2
              text-xs
              font-bold
              text-emerald-600
              bg-emerald-50
              px-3
              py-1.5
              rounded-full
              border
              border-emerald-200
            "
          >
            <Users className="w-4 h-4" />

            {lang === "ar"
              ? "سجل مرضى العيادة"
              : "Clinic Patient Roster"}
          </div>

          <h1
            className="
              text-2xl
              sm:text-3xl
              font-extrabold
              text-slate-900
              dark:text-white
              mt-3
            "
          >
            {lang === "ar"
              ? "إدارة المرضى"
              : "Patient Management"}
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
              ? "إدارة سجلات المرضى وبياناتهم الصحية"
              : "Manage patient records and health information"}
          </p>

        </div>

        <div className="flex gap-2">

          <button
            type="button"
            onClick={fetchPatients}
            disabled={loading}
            className="
              inline-flex
              items-center
              gap-2
              px-4
              py-3
              rounded-xl
              bg-slate-100
              dark:bg-slate-700
              text-slate-700
              dark:text-slate-200
              font-bold
              text-sm
              hover:bg-slate-200
              dark:hover:bg-slate-600
              transition
              disabled:opacity-50
            "
          >
            <RefreshCw
              className={`
                w-4 h-4
                ${loading ? "animate-spin" : ""}
              `}
            />

            {lang === "ar"
              ? "تحديث"
              : "Refresh"}
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="
              inline-flex
              items-center
              gap-2
              px-5
              py-3
              rounded-xl
              bg-emerald-500
              hover:bg-emerald-600
              text-white
              font-bold
              text-sm
              shadow-lg
              transition
            "
          >
            <Plus className="w-4 h-4" />

            {lang === "ar"
              ? "إضافة مريض"
              : "Add Patient"}
          </button>

        </div>

      </div>

      {/* ======================================
          Messages
      ======================================= */}

      {error && (
        <div
          className="
            flex
            items-center
            gap-3
            p-4
            rounded-2xl
            bg-red-50
            border
            border-red-200
            text-red-700
            font-bold
            text-sm
          "
        >
          <AlertCircle className="w-5 h-5 shrink-0" />

          {error}
        </div>
      )}

      {success && (
        <div
          className="
            flex
            items-center
            gap-3
            p-4
            rounded-2xl
            bg-emerald-50
            border
            border-emerald-200
            text-emerald-700
            font-bold
            text-sm
          "
        >
          <CheckCircle className="w-5 h-5 shrink-0" />

          {success}
        </div>
      )}

      {/* ======================================
          Search
      ======================================= */}

      <div
        className="
          bg-white
          dark:bg-slate-800
          p-4
          rounded-2xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-md
        "
      >

        <div className="relative">

          <Search
            className={`
              absolute
              top-1/2
              -translate-y-1/2
              w-5
              h-5
              text-slate-400
              ${
                lang === "ar"
                  ? "right-4"
                  : "left-4"
              }
            `}
          />

          <input
            type="text"
            value={
              searchQuery
            }
            onChange={(e) =>
              setSearchQuery(
                e.target.value
              )
            }
            placeholder={
              lang === "ar"
                ? "البحث بالاسم أو رقم المريض أو الهاتف أو البريد..."
                : "Search by name, patient ID, phone or email..."
            }
            className={`
              w-full
              p-3
              rounded-xl
              border
              border-slate-200
              dark:border-slate-600
              bg-slate-50
              dark:bg-slate-700
              text-slate-900
              dark:text-white
              outline-none
              focus:ring-2
              focus:ring-emerald-500
              ${
                lang === "ar"
                  ? "pr-12"
                  : "pl-12"
              }
            `}
          />

        </div>

        <div
          className="
            text-xs
            font-bold
            text-slate-500
            dark:text-slate-400
            mt-3
          "
        >
          {lang === "ar"
            ? `عدد النتائج: ${filteredPatients.length}`
            : `Results: ${filteredPatients.length}`}
        </div>

      </div>

      {/* ======================================
          Table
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
          overflow-hidden
        "
      >

        {loading ? (

          <div
            className="
              flex
              flex-col
              items-center
              justify-center
              py-20
              text-slate-500
            "
          >
            <RefreshCw
              className="
                w-8
                h-8
                animate-spin
                text-emerald-500
                mb-4
              "
            />

            <p className="font-bold">
              {lang === "ar"
                ? "جاري تحميل المرضى..."
                : "Loading patients..."}
            </p>
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table
              className="
                w-full
                text-sm
                text-right
              "
            >

              <thead
                className="
                  bg-slate-50
                  dark:bg-slate-700/50
                "
              >

                <tr>

                  <th className="p-4">
                    {lang === "ar"
                      ? "رقم المريض"
                      : "Patient ID"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "اسم المريض"
                      : "Patient Name"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "الهاتف"
                      : "Phone"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "العمر / الجنس"
                      : "Age / Gender"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "الوزن / BMI"
                      : "Weight / BMI"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "الحالة"
                      : "Status"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "الإجراءات"
                      : "Actions"}
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredPatients.length ===
                0 ? (

                  <tr>

                    <td
                      colSpan="7"
                      className="
                        p-12
                        text-center
                        text-slate-400
                      "
                    >
                      <Users
                        className="
                          w-12
                          h-12
                          mx-auto
                          mb-3
                          text-slate-300
                        "
                      />

                      <p className="font-bold">
                        {lang === "ar"
                          ? "لا يوجد مرضى"
                          : "No patients found"}
                      </p>

                    </td>

                  </tr>

                ) : (

                  filteredPatients.map(
                    (patient) => {

                      const status =
                        getStatus(
                          patient
                        );

                      return (
                        <tr
                          key={
                            patient.id
                          }
                          className="
                            border-t
                            border-slate-100
                            dark:border-slate-700
                            hover:bg-slate-50
                            dark:hover:bg-slate-700/40
                            transition
                          "
                        >

                          {/* ID */}

                          <td
                            className="
                              p-4
                              font-mono
                              font-bold
                              text-emerald-600
                            "
                          >
                            {patient.id}
                          </td>

                          {/* Name */}

                          <td className="p-4">

                            <div>

                              <p
                                className="
                                  font-extrabold
                                  text-slate-900
                                  dark:text-white
                                "
                              >
                                {patient.name}
                              </p>

                              <p
                                className="
                                  text-xs
                                  text-slate-400
                                  mt-1
                                "
                              >
                                {patient.email}
                              </p>

                            </div>

                          </td>

                          {/* Phone */}

                          <td
                            className="
                              p-4
                              text-slate-600
                              dark:text-slate-300
                            "
                          >
                            {patient.phone ||
                              "-"}
                          </td>

                          {/* Age / Gender */}

                          <td
                            className="
                              p-4
                              text-slate-700
                              dark:text-slate-300
                              font-bold
                            "
                          >
                            {patient.age ||
                              "—"}

                            {" / "}

                            {patient.gender ||
                              "—"}
                          </td>

                          {/* Weight / BMI */}

                          <td className="p-4">

                            <p
                              className="
                                font-extrabold
                                text-slate-900
                                dark:text-white
                              "
                            >
                              {patient.weight
                                ? `${patient.weight} kg`
                                : "—"}
                            </p>

                            <p
                              className="
                                text-xs
                                font-bold
                                text-emerald-600
                                mt-1
                              "
                            >
                              BMI:{" "}
                              {patient.bmi ||
                                "غير متاح"}
                            </p>

                          </td>

                          {/* Status */}

                          <td className="p-4">

                            <span
                              className={`
                                inline-flex
                                px-3
                                py-1.5
                                rounded-full
                                text-xs
                                font-extrabold
                                ${status.className}
                              `}
                            >
                              {status.text}
                            </span>

                          </td>

                          {/* Actions */}

                          <td className="p-4">

                            <div
                              className="
                                flex
                                items-center
                                gap-2
                              "
                            >

                              {/* File */}

                              <button
                                type="button"
                                onClick={() =>
                                  openPatientFile(
                                    patient
                                  )
                                }
                                className="
                                  p-2.5
                                  rounded-xl
                                  bg-emerald-500
                                  hover:bg-emerald-600
                                  text-white
                                  transition
                                "
                                title={
                                  lang === "ar"
                                    ? "فتح الملف"
                                    : "Open File"
                                }
                              >
                                <FileText className="w-4 h-4" />
                              </button>

                              {/* Edit */}

                              <button
                                type="button"
                                onClick={() =>
                                  openEditModal(
                                    patient
                                  )
                                }
                                className="
                                  p-2.5
                                  rounded-xl
                                  bg-blue-50
                                  text-blue-600
                                  hover:bg-blue-100
                                  transition
                                "
                                title={
                                  lang === "ar"
                                    ? "تعديل"
                                    : "Edit"
                                }
                              >
                                <Edit className="w-4 h-4" />
                              </button>

                              {/* Delete */}

                              <button
                                type="button"
                                onClick={() =>
                                  handleDeletePatient(
                                    patient.id
                                  )
                                }
                                className="
                                  p-2.5
                                  rounded-xl
                                  bg-red-50
                                  text-red-600
                                  hover:bg-red-100
                                  transition
                                "
                                title={
                                  lang === "ar"
                                    ? "حذف"
                                    : "Delete"
                                }
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>

                            </div>

                          </td>

                        </tr>
                      );
                    }
                  )

                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* ======================================
          Add Modal
      ======================================= */}

      {showAddModal && (
        <div
          className="
            fixed
            inset-0
            z-50
            bg-black/60
            backdrop-blur-sm
            flex
            items-center
            justify-center
            p-4
          "
        >

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              p-6
              sm:p-8
              max-w-2xl
              w-full
              max-h-[90vh]
              overflow-y-auto
              shadow-2xl
            "
          >

            <div
              className="
                flex
                items-center
                justify-between
                mb-6
              "
            >

              <div>

                <h2
                  className="
                    text-xl
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {lang === "ar"
                    ? "إضافة مريض جديد"
                    : "Add New Patient"}
                </h2>

                <p
                  className="
                    text-sm
                    text-slate-500
                    mt-1
                  "
                >
                  {lang === "ar"
                    ? "سيتم حفظ بيانات المريض مباشرة في قاعدة البيانات"
                    : "Patient data will be saved directly to the database"}
                </p>

              </div>

              <button
                type="button"
                onClick={
                  closeAddModal
                }
                className="
                  p-2
                  rounded-xl
                  bg-slate-100
                  dark:bg-slate-700
                "
              >
                <X className="w-5 h-5" />
              </button>

            </div>

            <form
              onSubmit={
                handleAddPatient
              }
              className="space-y-4"
            >

              <input
                required
                type="text"
                value={
                  newPatient.name
                }
                onChange={(e) =>
                  setNewPatient({
                    ...newPatient,
                    name:
                      e.target.value,
                  })
                }
                placeholder={
                  lang === "ar"
                    ? "اسم المريض *"
                    : "Patient Name *"
                }
                className="
                  w-full
                  p-3
                  rounded-xl
                  border
                  bg-slate-50
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              />

              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  gap-4
                "
              >

                <input
                  required
                  type="number"
                  min="1"
                  value={
                    newPatient.age
                  }
                  onChange={(e) =>
                    setNewPatient({
                      ...newPatient,
                      age:
                        e.target.value,
                    })
                  }
                  placeholder={
                    lang === "ar"
                      ? "العمر *"
                      : "Age *"
                  }
                  className="
                    w-full
                    p-3
                    rounded-xl
                    border
                    bg-slate-50
                    dark:bg-slate-700
                    dark:border-slate-600
                  "
                />

                <select
                  required
                  value={
                    newPatient.gender
                  }
                  onChange={(e) =>
                    setNewPatient({
                      ...newPatient,
                      gender:
                        e.target.value,
                    })
                  }
                  className="
                    w-full
                    p-3
                    rounded-xl
                    border
                    bg-slate-50
                    dark:bg-slate-700
                    dark:border-slate-600
                  "
                >
                  <option value="ذكر">
                    {lang === "ar"
                      ? "ذكر"
                      : "Male"}
                  </option>

                  <option value="أنثى">
                    {lang === "ar"
                      ? "أنثى"
                      : "Female"}
                  </option>
                </select>

              </div>

              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  gap-4
                "
              >

                <input
                  required
                  type="number"
                  min="1"
                  step="0.1"
                  value={
                    newPatient.weight
                  }
                  onChange={(e) =>
                    setNewPatient({
                      ...newPatient,
                      weight:
                        e.target.value,
                    })
                  }
                  placeholder={
                    lang === "ar"
                      ? "الوزن (كجم) *"
                      : "Weight (kg) *"
                  }
                  className="
                    w-full
                    p-3
                    rounded-xl
                    border
                    bg-slate-50
                    dark:bg-slate-700
                    dark:border-slate-600
                  "
                />

                <input
                  required
                  type="number"
                  min="1"
                  step="0.1"
                  value={
                    newPatient.height
                  }
                  onChange={(e) =>
                    setNewPatient({
                      ...newPatient,
                      height:
                        e.target.value,
                    })
                  }
                  placeholder={
                    lang === "ar"
                      ? "الطول (سم) *"
                      : "Height (cm) *"
                  }
                  className="
                    w-full
                    p-3
                    rounded-xl
                    border
                    bg-slate-50
                    dark:bg-slate-700
                    dark:border-slate-600
                  "
                />

              </div>

              <input
                type="text"
                value={
                  newPatient.health_condition
                }
                onChange={(e) =>
                  setNewPatient({
                    ...newPatient,
                    health_condition:
                      e.target.value,
                  })
                }
                placeholder={
                  lang === "ar"
                    ? "الحالة الصحية"
                    : "Health Condition"
                }
                className="
                  w-full
                  p-3
                  rounded-xl
                  border
                  bg-slate-50
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              />

              <input
                required
                type="tel"
                value={
                  newPatient.phone
                }
                onChange={(e) =>
                  setNewPatient({
                    ...newPatient,
                    phone:
                      e.target.value,
                  })
                }
                placeholder={
                  lang === "ar"
                    ? "رقم الهاتف *"
                    : "Phone *"
                }
                className="
                  w-full
                  p-3
                  rounded-xl
                  border
                  bg-slate-50
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              />

              <input
                required
                type="email"
                value={
                  newPatient.email
                }
                onChange={(e) =>
                  setNewPatient({
                    ...newPatient,
                    email:
                      e.target.value,
                  })
                }
                placeholder={
                  lang === "ar"
                    ? "البريد الإلكتروني *"
                    : "Email *"
                }
                className="
                  w-full
                  p-3
                  rounded-xl
                  border
                  bg-slate-50
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              />

              <input
                required
                type="password"
                value={
                  newPatient.password
                }
                onChange={(e) =>
                  setNewPatient({
                    ...newPatient,
                    password:
                      e.target.value,
                  })
                }
                placeholder={
                  lang === "ar"
                    ? "كلمة المرور *"
                    : "Password *"
                }
                className="
                  w-full
                  p-3
                  rounded-xl
                  border
                  bg-slate-50
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              />

              <button
                type="submit"
                disabled={saving}
                className="
                  w-full
                  py-3.5
                  rounded-xl
                  bg-emerald-500
                  hover:bg-emerald-600
                  disabled:bg-emerald-300
                  text-white
                  font-bold
                  transition
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >

                {saving ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />

                    {lang === "ar"
                      ? "جاري الحفظ..."
                      : "Saving..."}
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />

                    {lang === "ar"
                      ? "حفظ المريض"
                      : "Save Patient"}
                  </>
                )}

              </button>

            </form>

          </div>

        </div>
      )}

      {/* ======================================
          Edit Modal
      ======================================= */}

      {showEditModal &&
        selectedPatient && (
          <div
            className="
              fixed
              inset-0
              z-50
              bg-black/60
              backdrop-blur-sm
              flex
              items-center
              justify-center
              p-4
            "
          >

            <div
              className="
                bg-white
                dark:bg-slate-800
                rounded-3xl
                p-6
                sm:p-8
                max-w-2xl
                w-full
                max-h-[90vh]
                overflow-y-auto
                shadow-2xl
              "
            >

              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-6
                "
              >

                <div>

                  <h2
                    className="
                      text-xl
                      font-extrabold
                      text-slate-900
                      dark:text-white
                    "
                  >
                    {lang === "ar"
                      ? "تعديل بيانات المريض"
                      : "Edit Patient"}
                  </h2>

                  <p
                    className="
                      text-sm
                      text-slate-500
                      mt-1
                    "
                  >
                    ID:{" "}
                    {selectedPatient.id}
                  </p>

                </div>

                <button
                  type="button"
                  onClick={
                    closeEditModal
                  }
                  className="
                    p-2
                    rounded-xl
                    bg-slate-100
                    dark:bg-slate-700
                  "
                >
                  <X className="w-5 h-5" />
                </button>

              </div>

              <form
                onSubmit={
                  handleEditPatient
                }
                className="space-y-4"
              >

                <input
                  required
                  type="text"
                  value={
                    selectedPatient.name ||
                    ""
                  }
                  onChange={(e) =>
                    setSelectedPatient({
                      ...selectedPatient,
                      name:
                        e.target.value,
                    })
                  }
                  placeholder={
                    lang === "ar"
                      ? "اسم المريض *"
                      : "Patient Name *"
                  }
                  className="
                    w-full
                    p-3
                    rounded-xl
                    border
                    bg-slate-50
                    dark:bg-slate-700
                    dark:border-slate-600
                  "
                />

                <div
                  className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    gap-4
                  "
                >

                  <input
                    required
                    type="number"
                    min="1"
                    value={
                      selectedPatient.age ||
                      ""
                    }
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        age:
                          e.target.value,
                      })
                    }
                    placeholder={
                      lang === "ar"
                        ? "العمر *"
                        : "Age *"
                    }
                    className="
                      w-full
                      p-3
                      rounded-xl
                      border
                      bg-slate-50
                      dark:bg-slate-700
                      dark:border-slate-600
                    "
                  />

                  <select
                    required
                    value={
                      selectedPatient.gender ||
                      "ذكر"
                    }
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        gender:
                          e.target.value,
                      })
                    }
                    className="
                      w-full
                      p-3
                      rounded-xl
                      border
                      bg-slate-50
                      dark:bg-slate-700
                      dark:border-slate-600
                    "
                  >
                    <option value="ذكر">
                      {lang === "ar"
                        ? "ذكر"
                        : "Male"}
                    </option>

                    <option value="أنثى">
                      {lang === "ar"
                        ? "أنثى"
                        : "Female"}
                    </option>
                  </select>

                </div>

                <div
                  className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    gap-4
                  "
                >

                  <input
                    required
                    type="number"
                    min="1"
                    step="0.1"
                    value={
                      selectedPatient.weight ||
                      ""
                    }
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        weight:
                          e.target.value,
                      })
                    }
                    placeholder={
                      lang === "ar"
                        ? "الوزن (كجم) *"
                        : "Weight (kg) *"
                    }
                    className="
                      w-full
                      p-3
                      rounded-xl
                      border
                      bg-slate-50
                      dark:bg-slate-700
                      dark:border-slate-600
                    "
                  />

                  <input
                    required
                    type="number"
                    min="1"
                    step="0.1"
                    value={
                      selectedPatient.height ||
                      ""
                    }
                    onChange={(e) =>
                      setSelectedPatient({
                        ...selectedPatient,
                        height:
                          e.target.value,
                      })
                    }
                    placeholder={
                      lang === "ar"
                        ? "الطول (سم) *"
                        : "Height (cm) *"
                    }
                    className="
                      w-full
                      p-3
                      rounded-xl
                      border
                      bg-slate-50
                      dark:bg-slate-700
                      dark:border-slate-600
                    "
                  />

                </div>

                <input
                  type="text"
                  value={
                    selectedPatient.health_condition ||
                    ""
                  }
                  onChange={(e) =>
                    setSelectedPatient({
                      ...selectedPatient,
                      health_condition:
                        e.target.value,
                    })
                  }
                  placeholder={
                    lang === "ar"
                      ? "الحالة الصحية"
                      : "Health Condition"
                  }
                  className="
                    w-full
                    p-3
                    rounded-xl
                    border
                    bg-slate-50
                    dark:bg-slate-700
                    dark:border-slate-600
                  "
                />

                <input
                  required
                  type="tel"
                  value={
                    selectedPatient.phone ||
                    ""
                  }
                  onChange={(e) =>
                    setSelectedPatient({
                      ...selectedPatient,
                      phone:
                        e.target.value,
                    })
                  }
                  placeholder={
                    lang === "ar"
                      ? "رقم الهاتف *"
                      : "Phone *"
                  }
                  className="
                    w-full
                    p-3
                    rounded-xl
                    border
                    bg-slate-50
                    dark:bg-slate-700
                    dark:border-slate-600
                  "
                />

                <input
                  required
                  type="email"
                  value={
                    selectedPatient.email ||
                    ""
                  }
                  onChange={(e) =>
                    setSelectedPatient({
                      ...selectedPatient,
                      email:
                        e.target.value,
                    })
                  }
                  placeholder={
                    lang === "ar"
                      ? "البريد الإلكتروني *"
                      : "Email *"
                  }
                  className="
                    w-full
                    p-3
                    rounded-xl
                    border
                    bg-slate-50
                    dark:bg-slate-700
                    dark:border-slate-600
                  "
                />

                <div
                  className="
                    p-3
                    rounded-xl
                    bg-slate-50
                    dark:bg-slate-700
                    text-xs
                    text-slate-500
                    dark:text-slate-300
                  "
                >
                  {lang === "ar"
                    ? "كلمة مرور المريض لا يتم تغييرها من هذه النافذة."
                    : "The patient's password is not changed from this window."}
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="
                    w-full
                    py-3.5
                    rounded-xl
                    bg-blue-500
                    hover:bg-blue-600
                    disabled:bg-blue-300
                    text-white
                    font-bold
                    transition
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                >

                  {saving ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />

                      {lang === "ar"
                        ? "جاري الحفظ..."
                        : "Saving..."}
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />

                      {lang === "ar"
                        ? "حفظ التعديلات"
                        : "Save Changes"}
                    </>
                  )}

                </button>

              </form>

            </div>

          </div>
        )}

    </div>
  );
};
