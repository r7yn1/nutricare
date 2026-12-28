import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

import {
CreditCard,
Banknote,
Building2,
CheckCircle2,
Receipt,
WalletCards,
Loader2,
ShieldCheck,
AlertCircle,
} from "lucide-react";

export const PatientPayments = () => {
const { lang, activePatient } = useApp();

const PAYMENT_CURRENCY = "YER";
const MIN_PAYMENT_AMOUNT = 1500;

const [visits, setVisits] = useState([]);
const [selectedVisit, setSelectedVisit] = useState("");
const [selectedService, setSelectedService] = useState("initial");

const [paymentMethod, setPaymentMethod] = useState("Cash");

const [loadingVisits, setLoadingVisits] = useState(true);
const [paymentLoading, setPaymentLoading] = useState(false);

const [payments, setPayments] = useState([]);

const [paymentSettings, setPaymentSettings] = useState({
payment_required: 1,
exemption_reason: null,
exempted_at: null,
exempted_by: null,
});

const [loadingPaymentSettings, setLoadingPaymentSettings] =
useState(true);

const [success, setSuccess] = useState(null);
const [error, setError] = useState("");

// =====================================================
// تنسيق العملة
// =====================================================

const formatYER = (amount) => {
return `${Number(amount || 0).toLocaleString("en-US")} ${PAYMENT_CURRENCY}`;
};

// =====================================================
// الخدمات
// =====================================================

const services = [
{
id: "initial",
name: "استشارة أولية",
nameEn: "Initial Consultation",
price: 5000,
},
{
id: "followup",
name: "جلسة متابعة",
nameEn: "Follow-up Session",
price: 3000,
},
{
id: "diet",
name: "إعداد خطة غذائية",
nameEn: "Nutrition Plan",
price: 7000,
},
{
id: "online",
name: "استشارة فيديو أونلاين",
nameEn: "Online Video Consultation",
price: 4500,
},
];

const selectedServiceData =
services.find(
(service) => service.id === selectedService
) || services[0];

// =====================================================
// طرق الدفع
// =====================================================

const paymentMethods = [
{
value: "Cash",
label: "الدفع نقدًا",
labelEn: "Cash",
icon: Banknote,
},
{
value: "Card",
label: "بطاقة بنكية",
labelEn: "Bank Card",
icon: CreditCard,
},
{
value: "Bank Transfer",
label: "تحويل بنكي",
labelEn: "Bank Transfer",
icon: Building2,
},
];

// =====================================================
// حالة الدفع
// =====================================================

const isPaymentRequired =
Number(paymentSettings?.payment_required ?? 1) === 1;

const isPaymentExempt = !isPaymentRequired;

// =====================================================
// جلب مواعيد المريض
// =====================================================

useEffect(() => {
const loadVisits = async () => {
if (!activePatient?.id) {
setVisits([]);
setLoadingVisits(false);
return;
}


  try {
    setLoadingVisits(true);

    const response = await fetch(
      `http://localhost:5000/api/visits/patient/${activePatient.id}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error ||
          data.message ||
          "Failed to load visits"
      );
    }

    const loadedVisits = data.appointments || [];

    setVisits(loadedVisits);

    if (loadedVisits.length > 0) {
      setSelectedVisit(
        String(
          loadedVisits[0].visitId ||
            loadedVisits[0].id
        )
      );
    } else {
      setSelectedVisit("");
    }
  } catch (err) {
    console.error(
      "❌ Payment visits error:",
      err
    );

    setVisits([]);
  } finally {
    setLoadingVisits(false);
  }
};

loadVisits();
 

}, [activePatient?.id]);

// =====================================================
// جلب المدفوعات وإعدادات الدفع
// =====================================================

useEffect(() => {
const loadPaymentData = async () => {
if (!activePatient?.id) {
setPayments([]);

    setPaymentSettings({
      payment_required: 1,
      exemption_reason: null,
      exempted_at: null,
      exempted_by: null,
    });

    setLoadingPaymentSettings(false);
    return;
  }

  try {
    setLoadingPaymentSettings(true);

    const response = await fetch(
      `http://localhost:5000/api/payments/patient/${activePatient.id}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error ||
          data.message ||
          "Failed to load payment data"
      );
    }

    setPayments(data.payments || []);

    setPaymentSettings(
      data.payment_settings || {
        payment_required: 1,
        exemption_reason: null,
        exempted_at: null,
        exempted_by: null,
      }
    );
  } catch (err) {
    console.error(
      "❌ Patient payment data error:",
      err
    );

    setPaymentSettings({
      payment_required: 1,
      exemption_reason: null,
      exempted_at: null,
      exempted_by: null,
    });
  } finally {
    setLoadingPaymentSettings(false);
  }
};

loadPaymentData();
 

}, [activePatient?.id, success]);

// =====================================================
// تنفيذ الدفع
// =====================================================

const handlePayment = async (e) => {
e.preventDefault();

 
setError("");
setSuccess(null);

if (!activePatient?.id) {
  setError(
    lang === "ar"
      ? "لا يوجد مريض نشط."
      : "No active patient found."
  );
  return;
}

if (isPaymentExempt) {
  setError(
    lang === "ar"
      ? "هذا المريض معفى من الدفع ولا يمكن تسجيل عملية دفع."
      : "This patient is exempt from payment and cannot create a payment."
  );
  return;
}

if (
  !Number.isFinite(
    Number(selectedServiceData.price)
  ) ||
  Number(selectedServiceData.price) <
    MIN_PAYMENT_AMOUNT
) {
  setError(
    lang === "ar"
      ? "الحد الأدنى لمبلغ الدفع هو 1,500 ريال يمني."
      : "The minimum payment amount is 1,500 Yemeni Riyals."
  );
  return;
}

setPaymentLoading(true);

try {
  const response = await fetch(
    "http://localhost:5000/api/payments",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        patient_id: Number(activePatient.id),

        visit_id: selectedVisit
          ? Number(selectedVisit)
          : null,

        amount: Number(
          selectedServiceData.price
        ),

        currency: PAYMENT_CURRENCY,

        payment_method: paymentMethod,

        payment_status: "Paid",

        service_type: selectedServiceData.name,

        notes:
          "Payment recorded from patient portal",
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    if (data.exempted) {
      setPaymentSettings((prev) => ({
        ...prev,
        payment_required: 0,
        exemption_reason:
          data.exemption_reason ||
          data.reason ||
          null,
      }));
    }

    if (
      data.minimum_amount
    ) {
      setError(
        lang === "ar"
          ? `الحد الأدنى للدفع هو ${Number(
              data.minimum_amount
            ).toLocaleString("ar-YE")} ريال يمني.`
          : `The minimum payment is ${Number(
              data.minimum_amount
            ).toLocaleString("en-US")} YER.`
      );

      return;
    }

    throw new Error(
      data.message_ar ||
        data.error ||
        data.message ||
        "Failed to create payment"
    );
  }

  setSuccess(data.payment);

  setTimeout(() => {
    setSuccess(null);
  }, 6000);
} catch (err) {
  console.error(
    "❌ Payment error:",
    err
  );

  setError(
    err.message ||
      (lang === "ar"
        ? "حدث خطأ أثناء تسجيل الدفع."
        : "Payment failed.")
  );
} finally {
  setPaymentLoading(false);
}
 

};

// =====================================================
// حالة الدفع
// =====================================================

const getStatusLabel = (status) => {
if (lang === "ar") {
if (status === "Paid") return "مدفوع";
if (status === "Pending") return "معلّق";
if (status === "Failed") return "فشل";
if (status === "Cancelled") return "ملغي";
}

 
return status;
 

};

// =====================================================
// ألوان حالة الدفع
// =====================================================

const getStatusClasses = (status) => {
if (status === "Paid") {
return "bg-emerald-50 text-emerald-700";
}

 
if (status === "Pending") {
  return "bg-amber-50 text-amber-700";
}

if (status === "Failed") {
  return "bg-rose-50 text-rose-700";
}

return "bg-slate-100 text-slate-600";
 

};

// =====================================================
// حماية
// =====================================================

if (!activePatient) {
return ( <div className="max-w-xl mx-auto p-8 mt-10 rounded-3xl bg-white dark:bg-slate-800 shadow text-center">

 
    <WalletCards className="w-12 h-12 mx-auto text-emerald-500 mb-4" />

    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
      {lang === "ar"
        ? "لا يوجد ملف مريض نشط"
        : "No active patient"}
    </h2>

  </div>
);
 
}

return ( <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">

 
  {/* =================================================
      HEADER
  ================================================= */}

  <div className="bg-gradient-to-r from-slate-900 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">

    <div className="flex items-center gap-3">

      <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center">

        <WalletCards className="w-6 h-6 text-emerald-300" />

      </div>

      <div>

        <span className="text-xs text-emerald-300 font-bold">

          {lang === "ar"
            ? "نظام الدفع"
            : "Payment System"}

        </span>

        <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">

          {lang === "ar"
            ? "المدفوعات"
            : "Payments"}

        </h1>

      </div>

    </div>

    <p className="text-xs text-slate-300 mt-4">

      {isPaymentExempt
        ? lang === "ar"
          ? "حسابك حاليًا معفى من الرسوم."
          : "Your account is currently exempt from payment fees."
        : lang === "ar"
        ? `العملة: ريال يمني (YER) — الحد الأدنى للدفع: ${MIN_PAYMENT_AMOUNT.toLocaleString(
            "ar-YE"
          )} ريال`
        : `Currency: Yemeni Riyal (YER) — Minimum payment: ${MIN_PAYMENT_AMOUNT.toLocaleString(
            "en-US"
          )} YER`}

    </p>

  </div>

  {/* =================================================
      التحقق من حالة الدفع
  ================================================= */}

  {loadingPaymentSettings && (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-lg flex items-center gap-3">

      <Loader2 className="w-5 h-5 text-emerald-500 animate-spin" />

      <span className="text-sm font-bold text-slate-600 dark:text-slate-300">

        {lang === "ar"
          ? "جاري التحقق من حالة الرسوم..."
          : "Checking your payment status..."}

      </span>

    </div>
  )}

  {/* =================================================
      إشعار الإعفاء
  ================================================= */}

  {!loadingPaymentSettings &&
    isPaymentExempt && (

      <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-3xl p-6 sm:p-8 border border-emerald-200 dark:border-emerald-800 shadow-lg">

        <div className="flex items-start gap-4">

          <div className="w-14 h-14 shrink-0 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">

            <ShieldCheck className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />

          </div>

          <div className="min-w-0">

            <h2 className="text-lg font-extrabold text-emerald-800 dark:text-emerald-300">

              {lang === "ar"
                ? "أنت معفى من الدفع"
                : "You Are Exempt From Payment"}

            </h2>

            <p className="text-sm text-emerald-700 dark:text-emerald-400 mt-2 leading-7">

              {lang === "ar"
                ? "تم تفعيل إعفاء الرسوم على حسابك من قبل إدارة العيادة، ولذلك لا يُطلب منك دفع رسوم الخدمات."
                : "The clinic administration has activated a payment exemption for your account, so you are not required to pay service fees."}

            </p>

            {paymentSettings?.exemption_reason && (

              <div className="mt-4 p-4 rounded-2xl bg-white/70 dark:bg-slate-900/30 border border-emerald-200 dark:border-emerald-800">

                <div className="flex items-center gap-2 mb-2">

                  <AlertCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />

                  <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">

                    {lang === "ar"
                      ? "سبب الإعفاء"
                      : "Exemption Reason"}

                  </span>

                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-6">

                  {paymentSettings.exemption_reason}

                </p>

              </div>
            )}

            {paymentSettings?.exempted_at && (

              <p className="text-[11px] text-emerald-700/70 dark:text-emerald-400/70 mt-3">

                {lang === "ar"
                  ? `تاريخ الإعفاء: ${new Date(
                      paymentSettings.exempted_at
                    ).toLocaleDateString("ar-YE")}`
                  : `Exemption date: ${new Date(
                      paymentSettings.exempted_at
                    ).toLocaleDateString("en-US")}`}

              </p>
            )}

          </div>

        </div>

      </div>
    )}

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

    {/* =================================================
        PAYMENT FORM
    ================================================= */}

    <div className="lg:col-span-2">

      {loadingPaymentSettings ? (

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-10 border border-slate-100 dark:border-slate-700 shadow-xl text-center">

          <Loader2 className="w-8 h-8 mx-auto text-emerald-500 animate-spin mb-3" />

          <p className="text-sm font-bold text-slate-500 dark:text-slate-300">

            {lang === "ar"
              ? "جاري تحميل بيانات الدفع..."
              : "Loading payment information..."}

          </p>

        </div>

      ) : isPaymentExempt ? (

        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-100 dark:border-slate-700 shadow-xl">

          <div className="text-center py-10">

            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto">

              <ShieldCheck className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />

            </div>

            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-5">

              {lang === "ar"
                ? "لا توجد دفعة مطلوبة"
                : "No Payment Required"}

            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 max-w-md mx-auto leading-7">

              {lang === "ar"
                ? "يمكنك الاستمرار في استخدام خدمات العيادة دون إجراء عملية دفع طالما أن الإعفاء مفعل على حسابك."
                : "You can continue using the clinic services without making a payment while your exemption is active."}

            </p>

          </div>

        </div>

      ) : (

        <form
          onSubmit={handlePayment}
          className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-xl space-y-7"
        >

          {/* =================================================
              الخدمات
          ================================================= */}

          <div>

            <div className="flex items-center justify-between gap-3 mb-4">

              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">

                {lang === "ar"
                  ? "1. اختر الخدمة"
                  : "1. Select Service"}

              </h2>

              <span className="text-[11px] font-bold text-emerald-600">

                YER

              </span>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {services.map((service) => (

                <button
                  type="button"
                  key={service.id}
                  onClick={() =>
                    setSelectedService(service.id)
                  }
                  className={`text-right p-5 rounded-2xl border-2 transition-all ${
                    selectedService === service.id
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                      : "border-slate-200 dark:border-slate-600 hover:border-emerald-300"
                  }`}
                >

                  <div className="flex justify-between items-start gap-3">

                    <div>

                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">

                        {lang === "ar"
                          ? service.name
                          : service.nameEn}

                      </h3>

                      <p className="text-xs text-slate-400 mt-1">

                        {lang === "ar"
                          ? "خدمة من خدمات العيادة"
                          : "Clinic service"}

                      </p>

                    </div>

                    <span className="text-sm font-extrabold text-emerald-600 whitespace-nowrap">

                      {formatYER(service.price)}

                    </span>

                  </div>

                </button>

              ))}

            </div>

          </div>

          {/* =================================================
              الموعد
          ================================================= */}

          <div>

            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4">

              {lang === "ar"
                ? "2. اربط الدفع بالموعد"
                : "2. Link Payment to Appointment"}

            </h2>

            {loadingVisits ? (

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700 text-xs text-slate-400">

                {lang === "ar"
                  ? "جاري تحميل المواعيد..."
                  : "Loading appointments..."}

              </div>

            ) : visits.length === 0 ? (

              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 text-xs">

                {lang === "ar"
                  ? "لا توجد مواعيد مسجلة حاليًا. يمكن تسجيل الدفع بدون ربطه بموعد."
                  : "No appointments found. Payment can be recorded without an appointment."}

              </div>

            ) : (

              <select
                value={selectedVisit}
                onChange={(e) =>
                  setSelectedVisit(e.target.value)
                }
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-sm font-bold text-slate-800 dark:text-white"
              >

                <option value="">
                  {lang === "ar"
                    ? "بدون موعد"
                    : "No appointment"}
                </option>

                {visits.map((visit) => (

                  <option
                    key={
                      visit.visitId ||
                      visit.id
                    }
                    value={
                      visit.visitId ||
                      visit.id
                    }
                  >

                    {visit.date ||
                      visit.visit_date ||
                      ""}

                    {" - "}

                    {visit.time ||
                      visit.visit_time ||
                      ""}

                    {" - "}

                    {visit.doctorName ||
                      visit.doctor_name ||
                      ""}

                  </option>

                ))}

              </select>

            )}

          </div>

          {/* =================================================
              طريقة الدفع
          ================================================= */}

          <div>

            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white mb-4">

              {lang === "ar"
                ? "3. اختر طريقة الدفع"
                : "3. Select Payment Method"}

            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

              {paymentMethods.map((method) => {

                const Icon = method.icon;

                return (

                  <button
                    type="button"
                    key={method.value}
                    onClick={() =>
                      setPaymentMethod(
                        method.value
                      )
                    }
                    className={`p-5 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-3 ${
                      paymentMethod === method.value
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-emerald-300"
                    }`}
                  >

                    <Icon className="w-7 h-7" />

                    <span className="text-xs font-extrabold">

                      {lang === "ar"
                        ? method.label
                        : method.labelEn}

                    </span>

                  </button>

                );
              })}

            </div>

          </div>

          {/* =================================================
              الملخص
          ================================================= */}

          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600">

            <div className="flex items-center justify-between">

              <span className="text-sm font-bold text-slate-500 dark:text-slate-300">

                {lang === "ar"
                  ? "المبلغ الإجمالي"
                  : "Total Amount"}

              </span>

              <span className="text-2xl font-extrabold text-emerald-600">

                {formatYER(
                  selectedServiceData.price
                )}

              </span>

            </div>

            <div className="flex justify-between mt-3 text-xs text-slate-400">

              <span>

                {lang === "ar"
                  ? "الخدمة"
                  : "Service"}

              </span>

              <span>

                {lang === "ar"
                  ? selectedServiceData.name
                  : selectedServiceData.nameEn}

              </span>

            </div>

            <div className="flex justify-between mt-2 text-xs text-slate-400">

              <span>

                {lang === "ar"
                  ? "العملة"
                  : "Currency"}

              </span>

              <span>
                YER — {lang === "ar"
                  ? "ريال يمني"
                  : "Yemeni Riyal"}
              </span>

            </div>

            <div className="flex justify-between mt-2 text-xs text-slate-400">

              <span>

                {lang === "ar"
                  ? "طريقة الدفع"
                  : "Payment Method"}

              </span>

              <span>

                {
                  paymentMethods.find(
                    (m) =>
                      m.value ===
                      paymentMethod
                  )?.[
                    lang === "ar"
                      ? "label"
                      : "labelEn"
                  ]
                }

              </span>

            </div>

            <div className="flex justify-between mt-2 text-xs text-slate-400">

              <span>

                {lang === "ar"
                  ? "الحد الأدنى"
                  : "Minimum Payment"}

              </span>

              <span>
                {formatYER(
                  MIN_PAYMENT_AMOUNT
                )}
              </span>

            </div>

          </div>

          {/* =================================================
              الخطأ
          ================================================= */}

          {error && (

            <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-400 text-xs font-bold">

              {error}

            </div>

          )}

          {/* =================================================
              زر الدفع
          ================================================= */}

          <button
            type="submit"
            disabled={paymentLoading}
            className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
          >

            {paymentLoading ? (

              <>

                <Loader2 className="w-5 h-5 animate-spin" />

                {lang === "ar"
                  ? "جاري تسجيل الدفع..."
                  : "Processing..."}

              </>

            ) : (

              <>

                <Receipt className="w-5 h-5" />

                {lang === "ar"
                  ? `دفع ${formatYER(
                      selectedServiceData.price
                    )}`
                  : `Pay ${formatYER(
                      selectedServiceData.price
                    )}`}

              </>

            )}

          </button>

        </form>

      )}

    </div>

    {/* =================================================
        PAYMENT HISTORY
    ================================================= */}

    <div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-xl">

        <div className="flex items-center justify-between gap-3 mb-5">

          <div className="flex items-center gap-2">

            <Receipt className="w-5 h-5 text-emerald-500" />

            <h2 className="font-extrabold text-slate-900 dark:text-white">

              {lang === "ar"
                ? "سجل المدفوعات"
                : "Payment History"}

            </h2>

          </div>

          <span className="text-[10px] font-extrabold text-emerald-600">
            YER
          </span>

        </div>

        {payments.length === 0 ? (

          <div className="text-center py-8">

            <WalletCards className="w-10 h-10 mx-auto text-slate-300 mb-3" />

            <p className="text-xs text-slate-400">

              {isPaymentExempt
                ? lang === "ar"
                  ? "لا توجد عمليات دفع لأن حسابك معفى من الرسوم."
                  : "No payments because your account is exempt."
                : lang === "ar"
                ? "لا توجد عمليات دفع"
                : "No payments yet"}

            </p>

          </div>

        ) : (

          <div className="space-y-3">

            {payments.map((payment) => (

              <div
                key={payment.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600"
              >

                <div className="flex justify-between items-center">

                  <span
                    className={`text-[10px] px-2 py-1 rounded-full font-bold ${getStatusClasses(
                      payment.payment_status
                    )}`}
                  >

                    {getStatusLabel(
                      payment.payment_status
                    )}

                  </span>

                  <span className="text-xs font-extrabold text-emerald-600">

                    {formatYER(
                      payment.amount
                    )}

                  </span>

                </div>

                <p className="text-xs font-extrabold text-slate-800 dark:text-white mt-3">

                  {payment.service_type}

                </p>

                <p className="text-[10px] text-slate-400 mt-1">

                  {payment.transaction_reference}

                </p>

                <p className="text-[10px] text-slate-400 mt-1">

                  {payment.payment_method}

                </p>

                <p className="text-[10px] text-slate-400 mt-1">

                  {payment.currency ||
                    PAYMENT_CURRENCY}

                </p>

                {payment.payment_date && (

                  <p className="text-[10px] text-slate-400 mt-1">

                    {new Date(
                      payment.payment_date
                    ).toLocaleString(
                      lang === "ar"
                        ? "ar-YE"
                        : "en-US"
                    )}

                  </p>

                )}

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  </div>

  {/* =================================================
      SUCCESS MODAL
  ================================================= */}

  {success && (

    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">

        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto">

          <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />

        </div>

        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-5">

          {lang === "ar"
            ? "تم تسجيل الدفع بنجاح! 🎉"
            : "Payment Recorded Successfully! 🎉"}

        </h2>

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">

          {lang === "ar"
            ? "رقم العملية"
            : "Transaction Reference"}

        </p>

        <p className="font-mono font-extrabold text-emerald-600 mt-1">

          {success.transaction_reference}

        </p>

        <p className="text-lg font-extrabold text-slate-800 dark:text-white mt-4">

          {formatYER(
            success.amount
          )}

        </p>

        <button
          type="button"
          onClick={() =>
            setSuccess(null)
          }
          className="w-full mt-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-colors"
        >

          {lang === "ar"
            ? "حسنًا"
            : "Done"}

        </button>

      </div>

    </div>

  )}

</div>


);
};
