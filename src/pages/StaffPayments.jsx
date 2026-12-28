
import React, { useEffect, useMemo, useState } from "react";
import { useApp } from "../context/AppContext";

import {
  Receipt,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock3,
  WalletCards,
  ShieldCheck,
  ShieldOff,
  UserRound,
  Search,
  CircleDollarSign,
  AlertCircle,
} from "lucide-react";

export const StaffPayments = () => {
  const {
    lang,
  } = useApp();

  // =====================================================
  // Current User
  // =====================================================

  const [currentUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("currentUser") || "null"
      );
    } catch {
      return null;
    }
  });

  const currentRole = String(
    currentUser?.role || ""
  )
    .trim()
    .toLowerCase();

  const isAdmin =
    currentRole === "admin";

  // =====================================================
  // Payments
  // =====================================================

  const [payments, setPayments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [updatingId, setUpdatingId] =
    useState(null);

  // =====================================================
  // Patients
  // =====================================================

  const [patients, setPatients] =
    useState([]);

  const [patientsLoading, setPatientsLoading] =
    useState(true);

  const [patientSearch, setPatientSearch] =
    useState("");

  // =====================================================
  // Payment Settings
  // =====================================================

  const [paymentSettings, setPaymentSettings] =
    useState({});

  const [settingsLoading, setSettingsLoading] =
    useState(false);

  // =====================================================
  // Exemption Modal
  // =====================================================

  const [showExemptionModal, setShowExemptionModal] =
    useState(false);

  const [selectedPatient, setSelectedPatient] =
    useState(null);

  const [exemptionReason, setExemptionReason] =
    useState("");

  const [isCurrentlyExempt, setIsCurrentlyExempt] =
    useState(false);

  const [savingExemption, setSavingExemption] =
    useState(false);

  // =====================================================
  // Load Payments
  // =====================================================

  const loadPayments = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/payments"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to load payments"
        );
      }

      setPayments(
        data.payments || []
      );

    } catch (error) {
      console.error(
        "❌ Staff payments error:",
        error
      );

      alert(
        lang === "ar"
          ? "تعذر تحميل المدفوعات."
          : "Failed to load payments."
      );

    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // Load Patients
  // =====================================================

  const loadPatients = async () => {
    try {
      setPatientsLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/patients"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to load patients"
        );
      }

      setPatients(
        Array.isArray(data)
          ? data
          : data.patients || []
      );

    } catch (error) {
      console.error(
        "❌ Staff patients error:",
        error
      );

      alert(
        lang === "ar"
          ? "تعذر تحميل المرضى."
          : "Failed to load patients."
      );

    } finally {
      setPatientsLoading(false);
    }
  };

  // =====================================================
  // Load Patient Payment Settings
  // =====================================================

  const loadPaymentSettings = async (
    patientList
  ) => {
    if (!patientList.length) {
      setPaymentSettings({});
      return;
    }

    try {
      setSettingsLoading(true);

      const results =
        await Promise.all(
          patientList.map(
            async (patient) => {
              try {
                const response =
                  await fetch(
                    `http://localhost:5000/api/payments/patient/${patient.id}/settings`
                  );

                if (!response.ok) {
                  return {
                    patientId:
                      patient.id,
                    settings: {
                      patient_id:
                        Number(patient.id),
                      payment_required: 1,
                      exemption_reason:
                        null,
                      exempted_by:
                        null,
                      exempted_at:
                        null,
                    },
                  };
                }

                const data =
                  await response.json();

                return {
                  patientId:
                    patient.id,
                  settings:
                    data.settings || {
                      patient_id:
                        Number(patient.id),
                      payment_required: 1,
                      exemption_reason:
                        null,
                      exempted_by:
                        null,
                      exempted_at:
                        null,
                    },
                };

              } catch {
                return {
                  patientId:
                    patient.id,
                  settings: {
                    patient_id:
                      Number(patient.id),
                    payment_required: 1,
                    exemption_reason:
                      null,
                    exempted_by:
                      null,
                    exempted_at:
                      null,
                  },
                };
              }
            }
          )
        );

      const settingsMap = {};

      results.forEach(
        ({
          patientId,
          settings,
        }) => {
          settingsMap[
            String(patientId)
          ] = settings;
        }
      );

      setPaymentSettings(
        settingsMap
      );

    } catch (error) {
      console.error(
        "❌ Payment settings error:",
        error
      );

    } finally {
      setSettingsLoading(false);
    }
  };

  // =====================================================
  // Initial Load
  // =====================================================

  useEffect(() => {
    loadPayments();
    loadPatients();
  }, []);

  // =====================================================
  // Load Settings After Patients
  // =====================================================

  useEffect(() => {
    if (patients.length > 0) {
      loadPaymentSettings(
        patients
      );
    }
  }, [patients]);

  // =====================================================
  // Refresh Everything
  // =====================================================

  const refreshAll = async () => {
    await loadPayments();
    await loadPatients();
  };

  // =====================================================
  // Update Payment Status
  // =====================================================

  const updateStatus = async (
    id,
    status
  ) => {
    try {
      setUpdatingId(id);

      const response = await fetch(
        `http://localhost:5000/api/payments/${id}/status`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            payment_status:
              status,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to update payment"
        );
      }

      setPayments((prev) =>
        prev.map((payment) =>
          payment.id === id
            ? {
                ...payment,
                payment_status:
                  status,
              }
            : payment
        )
      );

    } catch (error) {
      console.error(
        "❌ Update payment error:",
        error
      );

      alert(
        error.message ||
          (lang === "ar"
            ? "تعذر تحديث حالة الدفع."
            : "Failed to update payment.")
      );

    } finally {
      setUpdatingId(null);
    }
  };

  // =====================================================
  // Open Exemption Modal
  // =====================================================

  const openExemptionModal = (
    patient
  ) => {
    const settings =
      paymentSettings[
        String(patient.id)
      ] || {
        payment_required: 1,
        exemption_reason:
          null,
      };

    const exempt =
      Number(
        settings.payment_required
      ) === 0;

    setSelectedPatient(
      patient
    );

    setIsCurrentlyExempt(
      exempt
    );

    setExemptionReason(
      settings.exemption_reason ||
        ""
    );

    setShowExemptionModal(
      true
    );
  };

  // =====================================================
  // Close Exemption Modal
  // =====================================================

  const closeExemptionModal = () => {
    if (savingExemption) {
      return;
    }

    setShowExemptionModal(
      false
    );

    setSelectedPatient(
      null
    );

    setExemptionReason(
      ""
    );

    setIsCurrentlyExempt(
      false
    );
  };

  // =====================================================
  // Save Exemption
  // =====================================================

  const saveExemption = async () => {
    if (!selectedPatient) {
      return;
    }

    if (!isAdmin) {
      alert(
        lang === "ar"
          ? "هذه العملية متاحة للمدير فقط."
          : "Only the administrator can manage exemptions."
      );

      return;
    }

    if (
      !isCurrentlyExempt &&
      !exemptionReason.trim()
    ) {
      alert(
        lang === "ar"
          ? "يرجى كتابة سبب الإعفاء."
          : "Please enter an exemption reason."
      );

      return;
    }

    try {
      setSavingExemption(true);

      const response = await fetch(
        `http://localhost:5000/api/payments/patient/${selectedPatient.id}/exemption`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            exempt:
              !isCurrentlyExempt,

            exemption_reason:
              !isCurrentlyExempt
                ? exemptionReason.trim()
                : "",

            user_id:
              currentUser?.id,

            user_role:
              currentUser?.role,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            data.message ||
            "Failed to update exemption"
        );
      }

      // Update local settings
      setPaymentSettings(
        (prev) => ({
          ...prev,

          [String(
            selectedPatient.id
          )]: {
            patient_id:
              Number(
                selectedPatient.id
              ),

            payment_required:
              !isCurrentlyExempt
                ? 0
                : 1,

            exemption_reason:
              !isCurrentlyExempt
                ? exemptionReason.trim()
                : null,

            exempted_by:
              !isCurrentlyExempt
                ? currentUser?.id ||
                  null
                : null,

            exempted_at:
              !isCurrentlyExempt
                ? new Date().toISOString()
                : null,
          },
        })
      );

      alert(
        lang === "ar"
          ? !isCurrentlyExempt
            ? "تم تفعيل إعفاء المريض من الدفع بنجاح."
            : "تم إلغاء إعفاء المريض وأصبح الدفع مطلوبًا."
          : !isCurrentlyExempt
          ? "Payment exemption enabled successfully."
          : "Payment exemption disabled. Payment is now required."
      );

      closeExemptionModal();

    } catch (error) {
      console.error(
        "❌ Exemption update error:",
        error
      );

      alert(
        error.message ||
          (lang === "ar"
            ? "تعذر تحديث حالة الإعفاء."
            : "Failed to update exemption.")
      );

    } finally {
      setSavingExemption(
        false
      );
    }
  };

  // =====================================================
  // Statistics
  // =====================================================

  const paidPayments =
    payments.filter(
      (p) =>
        p.payment_status ===
        "Paid"
    );

  const pendingPayments =
    payments.filter(
      (p) =>
        p.payment_status ===
        "Pending"
    );

  const cancelledPayments =
    payments.filter(
      (p) =>
        p.payment_status ===
        "Cancelled"
    );

  const totalRevenue =
    paidPayments.reduce(
      (sum, payment) =>
        sum +
        Number(
          payment.amount || 0
        ),
      0
    );

  const exemptPatients =
    patients.filter(
      (patient) =>
        Number(
          paymentSettings[
            String(patient.id)
          ]?.payment_required ?? 1
        ) === 0
    );

  // =====================================================
  // Filtered Patients
  // =====================================================

  const filteredPatients =
    useMemo(() => {
      const query =
        patientSearch
          .trim()
          .toLowerCase();

      if (!query) {
        return patients;
      }

      return patients.filter(
        (patient) => {
          const name =
            String(
              patient.name || ""
            ).toLowerCase();

          const email =
            String(
              patient.email || ""
            ).toLowerCase();

          const phone =
            String(
              patient.phone || ""
            ).toLowerCase();

          const id =
            String(
              patient.id || ""
            ).toLowerCase();

          return (
            name.includes(query) ||
            email.includes(query) ||
            phone.includes(query) ||
            id.includes(query)
          );
        }
      );
    }, [
      patients,
      patientSearch,
    ]);

  // =====================================================
  // Status Label
  // =====================================================

  const statusLabel = (
    status
  ) => {
    if (lang === "ar") {
      if (status === "Paid")
        return "مدفوع";

      if (status === "Pending")
        return "معلّق";

      if (status === "Failed")
        return "فشل";

      if (status === "Cancelled")
        return "ملغي";
    }

    return status;
  };

  // =====================================================
  // Status Classes
  // =====================================================

  const statusClasses = (
    status
  ) => {
    if (status === "Paid") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-200";
    }

    if (status === "Pending") {
      return "bg-amber-50 text-amber-700 border border-amber-200";
    }

    if (status === "Failed") {
      return "bg-rose-50 text-rose-700 border border-rose-200";
    }

    return "bg-slate-100 text-slate-600 border border-slate-200";
  };

  // =====================================================
  // Payment Requirement Label
  // =====================================================

  const getPatientPaymentState = (
    patientId
  ) => {
    const settings =
      paymentSettings[
        String(patientId)
      ];

    if (
      Number(
        settings?.payment_required ?? 1
      ) === 0
    ) {
      return {
        exempt: true,
        label:
          lang === "ar"
            ? "معفى من الدفع"
            : "Payment Exempt",
      };
    }

    return {
      exempt: false,
      label:
        lang === "ar"
          ? "الدفع مطلوب"
          : "Payment Required",
    };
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
      dir={
        lang === "ar"
          ? "rtl"
          : "ltr"
      }
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <div
        className="
          bg-gradient-to-r
          from-slate-900
          to-teal-900
          rounded-3xl
          p-6
          sm:p-8
          text-white
          shadow-xl
        "
      >
        <div
          className="
            flex
            flex-col
            sm:flex-row
            justify-between
            items-start
            sm:items-center
            gap-5
          "
        >
          <div>
            <span className="text-xs font-bold text-emerald-300">
              {lang === "ar"
                ? "الإدارة المالية"
                : "Financial Management"}
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
              {lang === "ar"
                ? "إدارة المدفوعات"
                : "Payment Management"}
            </h1>

            <p className="text-xs text-slate-300 mt-2">
              {lang === "ar"
                ? "إدارة المدفوعات والاستثناءات المالية للمرضى."
                : "Manage patient payments and payment exemptions."}
            </p>
          </div>

          <button
            type="button"
            onClick={refreshAll}
            disabled={
              loading ||
              patientsLoading
            }
            className="
              px-4
              py-2.5
              rounded-xl
              bg-white/10
              border
              border-white/20
              hover:bg-emerald-500
              transition-colors
              flex
              items-center
              gap-2
              text-xs
              font-bold
            "
          >
            <RefreshCw
              className={`
                w-4
                h-4
                ${
                  loading ||
                  patientsLoading
                    ? "animate-spin"
                    : ""
                }
              `}
            />

            {lang === "ar"
              ? "تحديث"
              : "Refresh"}
          </button>
        </div>
      </div>

      {/* =================================================
          STATS
      ================================================= */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
          gap-4
        "
      >

        {/* Total Payments */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-5
            border
            shadow-md
          "
        >
          <div className="flex justify-between">
            <span className="text-xs font-bold text-slate-500">
              {lang === "ar"
                ? "إجمالي العمليات"
                : "Total Payments"}
            </span>

            <Receipt className="w-5 h-5 text-emerald-500" />
          </div>

          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
            {payments.length}
          </div>
        </div>

        {/* Revenue */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-5
            border
            shadow-md
          "
        >
          <div className="flex justify-between">
            <span className="text-xs font-bold text-slate-500">
              {lang === "ar"
                ? "الإيرادات المدفوعة"
                : "Paid Revenue"}
            </span>

            <WalletCards className="w-5 h-5 text-emerald-500" />
          </div>

          <div className="text-3xl font-extrabold text-emerald-600 mt-3">
            {totalRevenue.toFixed(2)}

            <span className="text-xs mr-1">
              ر.س
            </span>
          </div>
        </div>

        {/* Pending */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-5
            border
            shadow-md
          "
        >
          <div className="flex justify-between">
            <span className="text-xs font-bold text-slate-500">
              {lang === "ar"
                ? "مدفوعات معلقة"
                : "Pending Payments"}
            </span>

            <Clock3 className="w-5 h-5 text-amber-500" />
          </div>

          <div className="text-3xl font-extrabold text-amber-600 mt-3">
            {pendingPayments.length}
          </div>
        </div>

        {/* Exempt Patients */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-5
            border
            shadow-md
          "
        >
          <div className="flex justify-between">
            <span className="text-xs font-bold text-slate-500">
              {lang === "ar"
                ? "المرضى المعفون"
                : "Exempt Patients"}
            </span>

            <ShieldCheck className="w-5 h-5 text-blue-500" />
          </div>

          <div className="text-3xl font-extrabold text-blue-600 mt-3">
            {exemptPatients.length}
          </div>
        </div>
      </div>

      {/* =================================================
          PAYMENT EXEMPTIONS
      ================================================= */}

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
        <div
          className="
            p-6
            border-b
            border-slate-200
            dark:border-slate-700
          "
        >
          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-between
              gap-4
              sm:items-center
            "
          >
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />

                <h2
                  className="
                    text-lg
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {lang === "ar"
                    ? "إعفاءات المرضى من الدفع"
                    : "Patient Payment Exemptions"}
                </h2>
              </div>

              <p className="text-xs text-slate-400 mt-2">
                {lang === "ar"
                  ? "يمكن للمدير فقط تحديد ما إذا كان المريض مطالبًا بالدفع."
                  : "Only the administrator can control whether a patient must pay."}
              </p>
            </div>

            <div
              className="
                relative
                w-full
                sm:w-72
              "
            >
              <Search
                className="
                  absolute
                  right-3
                  top-3
                  w-4
                  h-4
                  text-slate-400
                "
              />

              <input
                type="text"
                value={patientSearch}
                onChange={(e) =>
                  setPatientSearch(
                    e.target.value
                  )
                }
                placeholder={
                  lang === "ar"
                    ? "ابحث عن مريض..."
                    : "Search patient..."
                }
                className="
                  w-full
                  px-4
                  py-2.5
                  pr-10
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
                  text-sm
                "
              />
            </div>
          </div>
        </div>

        {patientsLoading ||
        settingsLoading ? (
          <div className="p-12 text-center">
            <RefreshCw className="w-8 h-8 mx-auto text-emerald-500 animate-spin mb-3" />

            <p className="text-sm text-slate-400">
              {lang === "ar"
                ? "جاري تحميل المرضى وحالات الدفع..."
                : "Loading patients and payment settings..."}
            </p>
          </div>
        ) : filteredPatients.length === 0 ? (
          <div className="p-12 text-center">
            <UserRound className="w-12 h-12 mx-auto text-slate-300 mb-4" />

            <p className="text-sm font-bold text-slate-500">
              {lang === "ar"
                ? "لا توجد نتائج"
                : "No results"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead>
                <tr
                  className="
                    bg-slate-50
                    dark:bg-slate-700/50
                    border-b
                    border-slate-200
                    dark:border-slate-700
                  "
                >
                  <th className="p-4">
                    {lang === "ar"
                      ? "المريض"
                      : "Patient"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "رقم الملف"
                      : "Patient ID"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "حالة الدفع"
                      : "Payment State"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "سبب الإعفاء"
                      : "Exemption Reason"}
                  </th>

                  <th className="p-4">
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
                {filteredPatients.map(
                  (patient) => {
                    const state =
                      getPatientPaymentState(
                        patient.id
                      );

                    const settings =
                      paymentSettings[
                        String(
                          patient.id
                        )
                      ];

                    return (
                      <tr
                        key={
                          patient.id
                        }
                        className="
                          hover:bg-slate-50
                          dark:hover:bg-slate-700/50
                          transition
                        "
                      >
                        <td className="p-4">
                          <div className="font-extrabold text-slate-900 dark:text-white">
                            {patient.name ||
                              "—"}
                          </div>

                          <div className="text-[10px] text-slate-400 mt-1">
                            {patient.email ||
                              patient.phone ||
                              ""}
                          </div>
                        </td>

                        <td className="p-4">
                          <span className="font-mono font-bold text-emerald-600">
                            {patient.id}
                          </span>
                        </td>

                        <td className="p-4">
                          <span
                            className={`
                              inline-flex
                              items-center
                              gap-1
                              px-2.5
                              py-1
                              rounded-full
                              text-[10px]
                              font-bold
                              ${
                                state.exempt
                                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              }
                            `}
                          >
                            {state.exempt ? (
                              <ShieldCheck className="w-3.5 h-3.5" />
                            ) : (
                              <CircleDollarSign className="w-3.5 h-3.5" />
                            )}

                            {state.label}
                          </span>
                        </td>

                        <td className="p-4">
                          {state.exempt &&
                          settings?.exemption_reason ? (
                            <span className="text-slate-600 dark:text-slate-300">
                              {
                                settings.exemption_reason
                              }
                            </span>
                          ) : (
                            <span className="text-slate-400">
                              —
                            </span>
                          )}
                        </td>

                        <td className="p-4">
                          {isAdmin ? (
                            <button
                              type="button"
                              onClick={() =>
                                openExemptionModal(
                                  patient
                                )
                              }
                              className={`
                                inline-flex
                                items-center
                                gap-2
                                px-3
                                py-2
                                rounded-xl
                                text-[10px]
                                font-extrabold
                                transition
                                ${
                                  state.exempt
                                    ? "bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white"
                                    : "bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white"
                                }
                              `}
                            >
                              {state.exempt ? (
                                <>
                                  <ShieldOff className="w-3.5 h-3.5" />

                                  {lang === "ar"
                                    ? "إلغاء الإعفاء"
                                    : "Remove Exemption"}
                                </>
                              ) : (
                                <>
                                  <ShieldCheck className="w-3.5 h-3.5" />

                                  {lang === "ar"
                                    ? "إعفاء من الدفع"
                                    : "Exempt"}
                                </>
                              )}
                            </button>
                          ) : (
                            <span className="text-[10px] text-slate-400">
                              {lang === "ar"
                                ? "المدير فقط"
                                : "Admin only"}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* =================================================
          PAYMENTS TABLE
      ================================================= */}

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
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-emerald-500" />

            <h2
              className="
                text-lg
                font-extrabold
                text-slate-900
                dark:text-white
              "
            >
              {lang === "ar"
                ? "سجل المدفوعات"
                : "Payment Transactions"}
            </h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-12 text-center">
              <RefreshCw className="w-8 h-8 mx-auto text-emerald-500 animate-spin mb-3" />

              <p className="text-sm text-slate-400">
                {lang === "ar"
                  ? "جاري تحميل المدفوعات..."
                  : "Loading payments..."}
              </p>
            </div>
          ) : payments.length === 0 ? (
            <div className="p-12 text-center">
              <Receipt className="w-12 h-12 mx-auto text-slate-300 mb-4" />

              <p className="text-sm font-bold text-slate-500">
                {lang === "ar"
                  ? "لا توجد عمليات دفع"
                  : "No payments found"}
              </p>
            </div>
          ) : (
            <table className="w-full text-right text-xs">
              <thead>
                <tr
                  className="
                    bg-slate-50
                    dark:bg-slate-700/50
                    border-b
                    border-slate-200
                    dark:border-slate-700
                  "
                >
                  <th className="p-4">
                    {lang === "ar"
                      ? "رقم العملية"
                      : "Transaction"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "المريض"
                      : "Patient"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "الخدمة"
                      : "Service"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "المبلغ"
                      : "Amount"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "طريقة الدفع"
                      : "Method"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "التاريخ"
                      : "Date"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "حالة الدفع"
                      : "Status"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "الإعفاء"
                      : "Exemption"}
                  </th>

                  <th className="p-4">
                    {lang === "ar"
                      ? "إجراءات"
                      : "Actions"}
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
                {payments.map(
                  (payment) => {
                    const state =
                      getPatientPaymentState(
                        payment.patient_id
                      );

                    return (
                      <tr
                        key={
                          payment.id
                        }
                        className="
                          hover:bg-slate-50
                          dark:hover:bg-slate-700/50
                        "
                      >
                        <td className="p-4">
                          <span className="font-mono font-extrabold text-emerald-600">
                            {payment.transaction_reference ||
                              `PAY-${payment.id}`}
                          </span>
                        </td>

                        <td className="p-4">
                          <div className="font-extrabold text-slate-900 dark:text-white">
                            {payment.patient_name ||
                              "—"}
                          </div>

                          <div className="text-[10px] text-slate-400 mt-1">
                            ID:{" "}
                            {
                              payment.patient_id
                            }
                          </div>
                        </td>

                        <td className="p-4 font-bold text-slate-700 dark:text-slate-300">
                          {
                            payment.service_type
                          }
                        </td>

                        <td className="p-4">
                          <span className="font-extrabold text-emerald-600">
                            {Number(
                              payment.amount
                            ).toFixed(2)}
                          </span>

                          <span className="text-[10px] text-slate-400 mr-1">
                            ر.س
                          </span>
                        </td>

                        <td className="p-4 text-slate-600 dark:text-slate-300">
                          {
                            payment.payment_method
                          }
                        </td>

                        <td className="p-4 text-slate-500">
                          {payment.payment_date
                            ? new Date(
                                payment.payment_date
                              ).toLocaleString(
                                "ar-SA"
                              )
                            : "—"}
                        </td>

                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${statusClasses(
                              payment.payment_status
                            )}`}
                          >
                            {statusLabel(
                              payment.payment_status
                            )}
                          </span>
                        </td>

                        <td className="p-4">
                          <span
                            className={`
                              inline-flex
                              items-center
                              gap-1
                              px-2.5
                              py-1
                              rounded-full
                              text-[10px]
                              font-bold
                              ${
                                state.exempt
                                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                                  : "bg-slate-50 text-slate-500 border border-slate-200"
                              }
                            `}
                          >
                            {state.exempt ? (
                              <ShieldCheck className="w-3 h-3" />
                            ) : (
                              <CircleDollarSign className="w-3 h-3" />
                            )}

                            {state.exempt
                              ? lang === "ar"
                                ? "معفى"
                                : "Exempt"
                              : lang === "ar"
                              ? "عادي"
                              : "Normal"}
                          </span>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-2">

                            {/* Paid */}

                            <button
                              type="button"
                              onClick={() =>
                                updateStatus(
                                  payment.id,
                                  "Paid"
                                )
                              }
                              disabled={
                                updatingId ===
                                  payment.id ||
                                payment.payment_status ===
                                  "Paid"
                              }
                              title={
                                lang === "ar"
                                  ? "تأكيد الدفع"
                                  : "Mark as paid"
                              }
                              className="
                                p-2
                                rounded-xl
                                bg-emerald-50
                                text-emerald-600
                                hover:bg-emerald-500
                                hover:text-white
                                disabled:opacity-40
                                transition-colors
                              "
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>

                            {/* Pending */}

                            <button
                              type="button"
                              onClick={() =>
                                updateStatus(
                                  payment.id,
                                  "Pending"
                                )
                              }
                              disabled={
                                updatingId ===
                                  payment.id ||
                                payment.payment_status ===
                                  "Pending"
                              }
                              title={
                                lang === "ar"
                                  ? "معلّق"
                                  : "Pending"
                              }
                              className="
                                p-2
                                rounded-xl
                                bg-amber-50
                                text-amber-600
                                hover:bg-amber-500
                                hover:text-white
                                disabled:opacity-40
                                transition-colors
                              "
                            >
                              <Clock3 className="w-4 h-4" />
                            </button>

                            {/* Cancel */}

                            <button
                              type="button"
                              onClick={() =>
                                updateStatus(
                                  payment.id,
                                  "Cancelled"
                                )
                              }
                              disabled={
                                updatingId ===
                                  payment.id ||
                                payment.payment_status ===
                                  "Cancelled"
                              }
                              title={
                                lang === "ar"
                                  ? "إلغاء"
                                  : "Cancel"
                              }
                              className="
                                p-2
                                rounded-xl
                                bg-rose-50
                                text-rose-600
                                hover:bg-rose-500
                                hover:text-white
                                disabled:opacity-40
                                transition-colors
                              "
                            >
                              <XCircle className="w-4 h-4" />
                            </button>

                          </div>
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* =================================================
          EXEMPTION MODAL
      ================================================= */}

      {showExemptionModal &&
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
              w-full
              max-w-lg
              bg-white
              dark:bg-slate-800
              rounded-3xl
              shadow-2xl
              border
              border-slate-200
              dark:border-slate-700
              p-6
            "
          >
            {/* Modal Header */}

            <div
              className="
                flex
                items-start
                justify-between
                gap-4
                mb-6
              "
            >
              <div>
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    text-emerald-600
                    mb-2
                  "
                >
                  {isCurrentlyExempt ? (
                    <ShieldOff className="w-5 h-5" />
                  ) : (
                    <ShieldCheck className="w-5 h-5" />
                  )}

                  <span className="text-xs font-bold">
                    {lang === "ar"
                      ? "إدارة حالة الدفع"
                      : "Payment Status Management"}
                  </span>
                </div>

                <h3
                  className="
                    text-xl
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {selectedPatient.name ||
                    "—"}
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  ID:{" "}
                  {
                    selectedPatient.id
                  }
                </p>
              </div>

              <button
                type="button"
                onClick={
                  closeExemptionModal
                }
                disabled={
                  savingExemption
                }
                className="
                  w-9
                  h-9
                  rounded-xl
                  bg-slate-100
                  dark:bg-slate-700
                  text-slate-500
                  hover:text-red-500
                  transition
                "
              >
                <XCircle className="w-5 h-5 mx-auto" />
              </button>
            </div>

            {/* Current State */}

            <div
              className={`
                p-4
                rounded-2xl
                mb-5
                border
                ${
                  isCurrentlyExempt
                    ? "bg-blue-50 border-blue-200"
                    : "bg-emerald-50 border-emerald-200"
                }
              `}
            >
              <div className="flex items-start gap-3">
                {isCurrentlyExempt ? (
                  <ShieldCheck className="w-6 h-6 text-blue-600 mt-0.5" />
                ) : (
                  <CircleDollarSign className="w-6 h-6 text-emerald-600 mt-0.5" />
                )}

                <div>
                  <p
                    className={`
                      text-sm
                      font-extrabold
                      ${
                        isCurrentlyExempt
                          ? "text-blue-700"
                          : "text-emerald-700"
                      }
                    `}
                  >
                    {isCurrentlyExempt
                      ? lang === "ar"
                        ? "المريض معفى حاليًا من الدفع"
                        : "Patient is currently payment exempt"
                      : lang === "ar"
                      ? "المريض مطالب بالدفع"
                      : "Patient is required to pay"}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    {isCurrentlyExempt
                      ? lang === "ar"
                        ? "لن يسمح النظام بإنشاء عملية دفع جديدة لهذا المريض."
                        : "The system will block new payment creation for this patient."
                      : lang === "ar"
                      ? "سيطلب النظام من المريض دفع رسوم الخدمة."
                      : "The system will require payment for services."}
                  </p>
                </div>
              </div>
            </div>

            {/* Reason */}

            {!isCurrentlyExempt && (
              <div className="mb-6">
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    text-slate-700
                    dark:text-slate-200
                    mb-2
                  "
                >
                  {lang === "ar"
                    ? "سبب الإعفاء"
                    : "Exemption Reason"}
                </label>

                <textarea
                  value={
                    exemptionReason
                  }
                  onChange={(e) =>
                    setExemptionReason(
                      e.target.value
                    )
                  }
                  rows={4}
                  placeholder={
                    lang === "ar"
                      ? "مثال: حالة اجتماعية، منحة، قرار إداري..."
                      : "Example: Social case, scholarship, administrative decision..."
                  }
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-2xl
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
                    resize-none
                    text-sm
                  "
                />
              </div>
            )}

            {/* Warning */}

            <div
              className="
                flex
                items-start
                gap-2
                p-3
                rounded-xl
                bg-amber-50
                border
                border-amber-200
                text-amber-700
                text-xs
                mb-6
              "
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />

              <span>
                {lang === "ar"
                  ? "هذا القرار سيتم حفظه في قاعدة البيانات وسيؤثر مباشرة على إمكانية إنشاء دفعات لهذا المريض."
                  : "This decision is saved in the database and directly affects whether new payments can be created for this patient."}
              </span>
            </div>

            {/* Actions */}

            <div
              className="
                flex
                flex-col
                sm:flex-row
                gap-3
                justify-end
              "
            >
              <button
                type="button"
                onClick={
                  closeExemptionModal
                }
                disabled={
                  savingExemption
                }
                className="
                  px-5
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
                "
              >
                {lang === "ar"
                  ? "إلغاء"
                  : "Cancel"}
              </button>

              <button
                type="button"
                onClick={
                  saveExemption
                }
                disabled={
                  savingExemption
                }
                className={`
                  px-5
                  py-3
                  rounded-xl
                  text-white
                  font-extrabold
                  text-sm
                  transition
                  flex
                  items-center
                  justify-center
                  gap-2
                  ${
                    isCurrentlyExempt
                      ? "bg-rose-500 hover:bg-rose-600"
                      : "bg-emerald-500 hover:bg-emerald-600"
                  }
                  disabled:opacity-50
                `}
              >
                {savingExemption ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />

                    {lang === "ar"
                      ? "جاري الحفظ..."
                      : "Saving..."}
                  </>
                ) : isCurrentlyExempt ? (
                  <>
                    <ShieldOff className="w-4 h-4" />

                    {lang === "ar"
                      ? "إلغاء الإعفاء"
                      : "Remove Exemption"}
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />

                    {lang === "ar"
                      ? "تأكيد الإعفاء"
                      : "Confirm Exemption"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

