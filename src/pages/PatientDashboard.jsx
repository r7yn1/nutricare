import React from "react";
import { useApp } from "../context/AppContext";

import { User, 
  Scale,
   Target, 
   Activity, 
   Award, 
   Droplet, 
   Moon,
    Calendar, 
    Utensils, 
    TrendingUp,
     MessageSquare,
     
     Plus,
      QrCode,
       BookOpen,
       
       Sparkles,
        WalletCards
       } from "lucide-react";

export const PatientDashboard = () => {
  const {
    lang,
    navigateTo,
    activePatient,
    waterIntake,
    addWater,
    sleepHours,
    setSleepHours,
    mealsChecked,
  } = useApp();

  // ==========================================
  // حماية الصفحة
  // ==========================================

  if (!activePatient) {
    return (
      <div
        className="
          min-h-[70vh]
          flex
          items-center
          justify-center
          px-4
          py-10
        "
      >
        <div
          className="
            w-full
            max-w-md
            bg-white
            dark:bg-slate-800
            rounded-3xl
            shadow-xl
            p-8
            text-center
          "
        >
          <User className="w-12 h-12 mx-auto text-slate-400" />

          <h2 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
            {lang === "ar"
              ? "لا يوجد ملف مريض نشط"
              : "No active patient"}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {lang === "ar"
              ? "يرجى تسجيل الدخول أولاً"
              : "Please login first"}
          </p>

          <button
            onClick={() => navigateTo("login")}
            className="
              mt-6
              px-6
              py-3
              rounded-xl
              bg-emerald-500
              hover:bg-emerald-600
              text-white
              font-bold
            "
          >
            {lang === "ar" ? "تسجيل الدخول" : "Login"}
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // بيانات المريض
  // ==========================================

  const patientName = activePatient.name || "مريض";

  const patientNameEn =
    activePatient.nameEn ||
    activePatient.name ||
    "Patient";

  const weight = Number(activePatient.weight) || 0;

  const height = Number(activePatient.height) || 0;

  const targetWeight =
    activePatient.targetWeight !== null &&
    activePatient.targetWeight !== undefined &&
    activePatient.targetWeight !== ""
      ? Number(activePatient.targetWeight)
      : null;

  const adherence = Number(activePatient.adherence) || 0;

  const doctor = activePatient.assignedDoctor || null;

  const doctorEn =
    activePatient.assignedDoctorEn ||
    doctor ||
    null;

  const goal = activePatient.goal || null;

  const goalEn =
    activePatient.goalEn ||
    goal ||
    null;

  // ==========================================
  // ⭐ حالة تقييم المريض
  // ==========================================

  const evaluationStatus =
    activePatient.evaluation_status ||
    activePatient.status ||
    "pending";

  // ==========================================
  // ⭐ هل تم اعتماد تقييم الطبيب؟
  // ==========================================

  const isEvaluationApproved =
    evaluationStatus === "approved" ||
    evaluationStatus === "completed" ||
    evaluationStatus === "evaluated";

  // ==========================================
  // ⭐ المريض بانتظار تقييم الطبيب
  // ==========================================

  if (!isEvaluationApproved) {
    return (
      <div
        className="
          min-h-[70vh]
          flex
          items-center
          justify-center
          px-4
          py-10
        "
      >
        <div
          className="
            w-full
            max-w-3xl
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-8
            sm:p-12
            shadow-xl
            border
            border-slate-100
            dark:border-slate-700
            text-center
          "
        >
          {/* ======================================
              Icon
          ====================================== */}

          <div
            className="
              w-20
              h-20
              mx-auto
              rounded-3xl
              bg-emerald-50
              dark:bg-emerald-900/20
              text-emerald-600
              flex
              items-center
              justify-center
            "
          >
            <StethoscopeIcon />
          </div>

          {/* ======================================
              Welcome
          ====================================== */}

          <h1
            className="
              text-2xl
              sm:text-3xl
              font-extrabold
              mt-6
              text-slate-900
              dark:text-white
            "
          >
            {lang === "ar"
              ? `مرحباً ${patientName} 👋`
              : `Welcome ${patientNameEn} 👋`}
          </h1>

          {/* ======================================
              Status
          ====================================== */}

          <div
            className="
              mt-6
              p-5
              rounded-2xl
              bg-amber-50
              dark:bg-amber-900/20
              border
              border-amber-200
              dark:border-amber-800
              text-amber-800
              dark:text-amber-200
            "
          >
            <h2 className="font-extrabold text-lg">
              {lang === "ar"
                ? "حسابك بانتظار تقييم الطبيب"
                : "Your account is awaiting doctor assessment"}
            </h2>

            <p className="text-sm mt-2 leading-7">
              {lang === "ar"
                ? "تم إنشاء حسابك بنجاح. سيقوم الطبيب بمراجعة بياناتك الصحية وإجراء التقييم، وبعد اعتماده ستظهر لك لوحة التحكم والخطة الغذائية."
                : "Your account has been created successfully. The doctor will review your health information and complete your assessment. Once approved, your dashboard and diet plan will become available."}
            </p>
          </div>

          {/* ======================================
              Patient Information
          ====================================== */}

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-3
              gap-4
              mt-6
            "
          >
            {/* Weight */}

            <div
              className="
                p-5
                rounded-2xl
                bg-slate-50
                dark:bg-slate-700
                text-center
              "
            >
              <Scale className="w-6 h-6 mx-auto text-emerald-500" />

              <p className="text-xs text-slate-400 mt-2">
                {lang === "ar"
                  ? "الوزن المسجل"
                  : "Registered Weight"}
              </p>

              <p
                className="
                  font-extrabold
                  text-xl
                  mt-1
                  text-slate-900
                  dark:text-white
                "
              >
                {weight} kg
              </p>
            </div>

            {/* Height */}

            <div
              className="
                p-5
                rounded-2xl
                bg-slate-50
                dark:bg-slate-700
                text-center
              "
            >
              <Activity className="w-6 h-6 mx-auto text-blue-500" />

              <p className="text-xs text-slate-400 mt-2">
                {lang === "ar"
                  ? "الطول"
                  : "Height"}
              </p>

              <p
                className="
                  font-extrabold
                  text-xl
                  mt-1
                  text-slate-900
                  dark:text-white
                "
              >
                {height} cm
              </p>
            </div>

            {/* Status */}

            <div
              className="
                p-5
                rounded-2xl
                bg-slate-50
                dark:bg-slate-700
                text-center
              "
            >
              <Sparkles className="w-6 h-6 mx-auto text-amber-500" />

              <p className="text-xs text-slate-400 mt-2">
                {lang === "ar"
                  ? "الحالة"
                  : "Status"}
              </p>

              <p
                className="
                  font-extrabold
                  text-lg
                  mt-1
                  text-amber-600
                "
              >
                {lang === "ar"
                  ? "بانتظار التقييم"
                  : "Pending"}
              </p>
            </div>
          </div>

          {/* ======================================
              Appointment
          ====================================== */}

          <div className="mt-8">
            <button
              onClick={() =>
                navigateTo("patient-appointments")
              }
              className="
                px-6
                py-3
                rounded-xl
                bg-emerald-600
                hover:bg-emerald-700
                text-white
                font-bold
                transition
              "
            >
              <Calendar className="w-4 h-4 inline-block ml-2" />

              {lang === "ar"
                ? "حجز موعد مع العيادة"
                : "Book an Appointment"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // حساب BMI
  // ==========================================

  let calculatedBMI = "--";

  if (height > 0 && weight > 0) {
    const heightMeter = height / 100;

    calculatedBMI = (
      weight /
      (heightMeter * heightMeter)
    ).toFixed(1);
  }

  // ==========================================
  // تصنيف BMI
  // ==========================================

  let bmiCategory = {
    label: "طبيعي",
    labelEn: "Normal",
    color: "text-emerald-600 bg-emerald-50",
  };

  if (calculatedBMI !== "--") {
    if (Number(calculatedBMI) >= 30) {
      bmiCategory = {
        label: "سمنة",
        labelEn: "Obese",
        color: "text-red-600 bg-red-50",
      };
    } else if (Number(calculatedBMI) >= 25) {
      bmiCategory = {
        label: "زيادة وزن",
        labelEn: "Overweight",
        color: "text-orange-600 bg-orange-50",
      };
    } else if (Number(calculatedBMI) < 18.5) {
      bmiCategory = {
        label: "نحافة",
        labelEn: "Underweight",
        color: "text-blue-600 bg-blue-50",
      };
    }
  }

  // ==========================================
  // الماء
  // ==========================================

  const currentWater =
    Number(waterIntake) || 0;

  const waterPercentage = Math.min(
    Math.round(
      (currentWater / 2500) * 100
    ),
    100
  );

  // ==========================================
  // الوجبات
  // ==========================================

  const meals = [
    {
      id: "breakfast",
      name: "الفطور",
      nameEn: "Breakfast",
      emoji: "🍳",
    },
    {
      id: "lunch",
      name: "الغداء",
      nameEn: "Lunch",
      emoji: "🥗",
    },
    {
      id: "dinner",
      name: "العشاء",
      nameEn: "Dinner",
      emoji: "🥑",
    },
  ];

  // ==========================================
  // القائمة السريعة
  // ==========================================

  const quickMenu = [
    {
      title: "خطتي الغذائية",
      en: "Diet Plan",
      icon: <Utensils className="w-6 h-6" />,
      page: "patient-diet",
    },
    {
      title: "التقدم",
      en: "Progress",
      icon: <TrendingUp className="w-6 h-6" />,
      page: "patient-progress",
    },
    {
      title: "المواعيد",
      en: "Appointments",
      icon: <Calendar className="w-6 h-6" />,
      page: "patient-appointments",
    },
    {
      title: "المحادثة",
      en: "Chat",
      icon: <MessageSquare className="w-6 h-6" />,
      page: "patient-chat",
    },
    {
      title: "المكتبة",
      en: "Library",
      icon: <BookOpen className="w-6 h-6" />,
      page: "patient-library",
    },
    {
      title: "الملف الشخصي",
      en: "Profile",
      icon: <User className="w-6 h-6" />,
      page: "patient-profile",
    },
    { title:"الدفع", en:"Payment", icon:<WalletCards/>, page:"patient-payments" }
  ];

  // ==========================================
  // Dashboard
  // ==========================================

  return (
    <div
      className="
        min-h-screen
        px-4
        py-6
        sm:px-6
        lg:px-8
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* ======================================
            Welcome Banner
        ====================================== */}

        <div
          className="
            rounded-3xl
            p-6
            sm:p-8
            bg-slate-900
            text-white
            shadow-xl
            mb-6
          "
        >
          <div
            className="
              flex
              flex-col
              lg:flex-row
              lg:items-center
              lg:justify-between
              gap-6
            "
          >
            <div>
              <p className="text-emerald-400 font-bold text-sm">
                {lang === "ar"
                  ? "الملف الطبي النشط"
                  : "Active Patient Portal"}
              </p>

              <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
                {lang === "ar"
                  ? `مرحباً ${patientName} 👋`
                  : `Welcome ${patientNameEn} 👋`}
              </h1>

              {goal || doctor ? (
                <p className="text-slate-300 mt-3 text-sm leading-7">
                  {lang === "ar"
                    ? `هدفك: ${goal || "متابعة التغذية"}${
                        doctor
                          ? ` بإشراف ${doctor}`
                          : ""
                      }`
                    : `Goal: ${
                        goalEn ||
                        "Nutrition follow-up"
                      }${
                        doctorEn
                          ? ` supervised by ${doctorEn}`
                          : ""
                      }`}
                </p>
              ) : (
                <p className="text-slate-300 mt-3 text-sm">
                  {lang === "ar"
                    ? "تابع حالتك الصحية وخطتك الغذائية"
                    : "Track your health and nutrition plan"}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={() =>
                  navigateTo("patient-profile")
                }
                className="
                  px-4
                  py-3
                  rounded-xl
                  bg-white/10
                  border
                  border-white/20
                  font-bold
                  text-sm
                  flex
                  items-center
                  gap-2
                  hover:bg-white/20
                  transition
                "
              >
                <QrCode className="w-4 h-4" />

                {lang === "ar"
                  ? "بطاقة QR"
                  : "QR Card"}
              </button>

              <button
                onClick={() =>
                  navigateTo(
                    "patient-appointments"
                  )
                }
                className="
                  px-4
                  py-3
                  rounded-xl
                  bg-emerald-500
                  hover:bg-emerald-600
                  font-bold
                  text-sm
                  flex
                  items-center
                  gap-2
                  transition
                "
              >
                <Calendar className="w-4 h-4" />

                {lang === "ar"
                  ? "حجز موعد"
                  : "Appointment"}
              </button>

            </div>
          </div>
        </div>

        {/* ======================================
            Quick Menu
        ====================================== */}

        <div
          className="
            grid
            grid-cols-2
            md:grid-cols-3
            lg:grid-cols-6
            gap-4
            mb-6
          "
        >
          {quickMenu.map(
            (item, index) => (
              <button
                key={index}
                onClick={() =>
                  navigateTo(item.page)
                }
                className="
                  p-4
                  rounded-2xl
                  bg-white
                  dark:bg-slate-800
                  border
                  border-slate-100
                  dark:border-slate-700
                  shadow-sm
                  hover:border-emerald-500
                  hover:shadow-md
                  transition
                  text-center
                "
              >
                <div
                  className="
                    w-10
                    h-10
                    mx-auto
                    rounded-xl
                    bg-emerald-50
                    dark:bg-emerald-900/20
                    text-emerald-600
                    flex
                    items-center
                    justify-center
                  "
                >
                  {item.icon}
                </div>

                <p
                  className="
                    mt-3
                    text-sm
                    font-bold
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? item.title
                    : item.en}
                </p>
              </button>
            )
          )}
        </div>

        {/* ======================================
            Statistics
        ====================================== */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-4
            mb-6
          "
        >

          {/* Weight */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-2xl
              p-5
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
            "
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs text-slate-400">
                  {lang === "ar"
                    ? "الوزن الحالي"
                    : "Current Weight"}
                </p>

                <p
                  className="
                    text-2xl
                    font-extrabold
                    mt-2
                    text-slate-900
                    dark:text-white
                  "
                >
                  {weight} kg
                </p>
              </div>

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-emerald-50
                  text-emerald-600
                  flex
                  items-center
                  justify-center
                "
              >
                <Scale className="w-5 h-5" />
              </div>

            </div>
          </div>

          {/* Target */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-2xl
              p-5
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
            "
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs text-slate-400">
                  {lang === "ar"
                    ? "الوزن المستهدف"
                    : "Target Weight"}
                </p>

                <p
                  className="
                    text-2xl
                    font-extrabold
                    mt-2
                    text-slate-900
                    dark:text-white
                  "
                >
                  {targetWeight !== null
                    ? `${targetWeight} kg`
                    : "--"}
                </p>
              </div>

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-blue-50
                  text-blue-600
                  flex
                  items-center
                  justify-center
                "
              >
                <Target className="w-5 h-5" />
              </div>

            </div>
          </div>

          {/* BMI */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-2xl
              p-5
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
            "
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs text-slate-400">
                  BMI
                </p>

                <p
                  className="
                    text-2xl
                    font-extrabold
                    mt-2
                    text-slate-900
                    dark:text-white
                  "
                >
                  {calculatedBMI}
                </p>
              </div>

              <Activity className="w-8 h-8 text-purple-500" />

            </div>

            <span
              className={`
                inline-block
                text-xs
                font-bold
                px-2
                py-1
                rounded-full
                mt-2
                ${bmiCategory.color}
              `}
            >
              {lang === "ar"
                ? bmiCategory.label
                : bmiCategory.labelEn}
            </span>
          </div>

          {/* Adherence */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-2xl
              p-5
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
            "
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs text-slate-400">
                  {lang === "ar"
                    ? "الالتزام"
                    : "Adherence"}
                </p>

                <p
                  className="
                    text-2xl
                    font-extrabold
                    mt-2
                    text-slate-900
                    dark:text-white
                  "
                >
                  {adherence}%
                </p>
              </div>

              <Award className="w-8 h-8 text-amber-500" />

            </div>

            <div
              className="
                w-full
                h-2
                bg-slate-100
                dark:bg-slate-700
                rounded-full
                mt-3
                overflow-hidden
              "
            >
              <div
                className="
                  h-full
                  bg-emerald-500
                  rounded-full
                  transition-all
                "
                style={{
                  width: `${Math.min(
                    adherence,
                    100
                  )}%`,
                }}
              />
            </div>
          </div>

        </div>

        {/* ======================================
            Health Trackers
        ====================================== */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-3
            gap-6
          "
        >

          {/* Water */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              p-6
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
            "
          >
            <div className="flex items-center gap-3">

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-blue-50
                  text-blue-600
                  flex
                  items-center
                  justify-center
                "
              >
                <Droplet className="w-5 h-5" />
              </div>

              <div>
                <h2
                  className="
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {lang === "ar"
                    ? "شرب الماء"
                    : "Water Intake"}
                </h2>

                <p className="text-xs text-slate-400">
                  {currentWater} / 2500 ml
                </p>
              </div>

            </div>

            <div
              className="
                w-full
                h-3
                bg-slate-100
                dark:bg-slate-700
                rounded-full
                mt-6
                overflow-hidden
              "
            >
              <div
                className="
                  h-full
                  bg-blue-500
                  rounded-full
                  transition-all
                "
                style={{
                  width: `${waterPercentage}%`,
                }}
              />
            </div>

            <p
              className="
                text-center
                text-sm
                font-bold
                text-slate-500
                mt-3
              "
            >
              {waterPercentage}%
            </p>

            <button
              onClick={() =>
                addWater(250)
              }
              className="
                mt-4
                w-full
                py-3
                rounded-xl
                bg-blue-50
                dark:bg-blue-900/20
                text-blue-700
                dark:text-blue-300
                font-bold
                flex
                justify-center
                items-center
                gap-2
                hover:bg-blue-100
                transition
              "
            >
              <Plus className="w-4 h-4" />

              {lang === "ar"
                ? "إضافة كوب ماء"
                : "Add Water"}
            </button>
          </div>

          {/* Sleep */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              p-6
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
            "
          >
            <div className="flex items-center gap-3">

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-purple-50
                  text-purple-600
                  flex
                  items-center
                  justify-center
                "
              >
                <Moon className="w-5 h-5" />
              </div>

              <div>
                <h2
                  className="
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {lang === "ar"
                    ? "النوم"
                    : "Sleep"}
                </h2>

                <p className="text-xs text-slate-400">
                  {sleepHours}{" "}
                  {lang === "ar"
                    ? "ساعة يومياً"
                    : "hours daily"}
                </p>
              </div>

            </div>

            <div className="mt-8">

              <input
                type="range"
                min="4"
                max="12"
                step="0.5"
                value={sleepHours}
                onChange={(e) =>
                  setSleepHours(
                    Number(e.target.value)
                  )
                }
                className="w-full accent-emerald-500"
              />

            </div>

            <div
              className="
                flex
                justify-between
                text-xs
                text-slate-400
                mt-2
              "
            >
              <span>4h</span>
              <span>12h</span>
            </div>
          </div>

          {/* Meals */}

          <div
            className="
              bg-white
              dark:bg-slate-800
              rounded-3xl
              p-6
              border
              border-slate-100
              dark:border-slate-700
              shadow-sm
            "
          >
            <div className="flex items-center gap-3">

              <div
                className="
                  w-11
                  h-11
                  rounded-xl
                  bg-emerald-50
                  text-emerald-600
                  flex
                  items-center
                  justify-center
                "
              >
                <Utensils className="w-5 h-5" />
              </div>

              <div>
                <h2
                  className="
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {lang === "ar"
                    ? "وجبات اليوم"
                    : "Today's Meals"}
                </h2>

                <p className="text-xs text-slate-400">
                  {lang === "ar"
                    ? "متابعة الوجبات"
                    : "Meal tracking"}
                </p>
              </div>

            </div>

            <div className="space-y-3 mt-5">

              {meals.map(
                (meal) => {

                  const checked =
                    Array.isArray(
                      mealsChecked
                    ) &&
                    mealsChecked.includes(
                      meal.id
                    );

                  return (
                    <div
                      key={meal.id}
                      className={`
                        p-3
                        rounded-xl
                        flex
                        items-center
                        justify-between
                        ${
                          checked
                            ? "bg-emerald-50 dark:bg-emerald-900/20"
                            : "bg-slate-50 dark:bg-slate-700"
                        }
                      `}
                    >
                      <span
                        className="
                          text-sm
                          font-bold
                        "
                      >
                        {meal.emoji}{" "}
                        {lang === "ar"
                          ? meal.name
                          : meal.nameEn}
                      </span>

                      {checked && (
                        <span
                          className="
                            text-emerald-600
                            text-xs
                            font-bold
                          "
                        >
                          ✓
                        </span>
                      )}
                    </div>
                  );
                }
              )}

            </div>

            <button
              onClick={() =>
                navigateTo(
                  "patient-diet"
                )
              }
              className="
                mt-5
                text-emerald-600
                hover:text-emerald-700
                font-bold
                text-sm
              "
            >
              {lang === "ar"
                ? "عرض الخطة كاملة ➜"
                : "View Full Plan ➜"}
            </button>
          </div>
        </div>

        {/* ======================================
            Next Appointment
        ====================================== */}

        <div
          className="
            mt-6
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-6
            border
            border-slate-100
            dark:border-slate-700
            shadow-sm
          "
        >
          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-4
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-emerald-50
                  text-emerald-600
                  flex
                  items-center
                  justify-center
                "
              >
                <Calendar className="w-6 h-6" />
              </div>

              <div>

                <p className="text-xs text-slate-400">
                  {lang === "ar"
                    ? "الزيارة القادمة"
                    : "Next Visit"}
                </p>

                <h3
                  className="
                    font-extrabold
                    text-slate-900
                    dark:text-white
                    mt-1
                  "
                >
                  {activePatient.nextAppointment ||
                    (lang === "ar"
                      ? "لا يوجد موعد محدد"
                      : "No appointment scheduled")}
                </h3>

                {doctor && (
                  <p className="text-sm text-slate-500 mt-1">
                    {lang === "ar"
                      ? doctor
                      : doctorEn}
                  </p>
                )}

              </div>
            </div>

            <button
              onClick={() =>
                navigateTo(
                  "patient-appointments"
                )
              }
              className="
                px-5
                py-3
                rounded-xl
                bg-emerald-500
                hover:bg-emerald-600
                text-white
                font-bold
              "
            >
              {lang === "ar"
                ? "المواعيد"
                : "Appointments"}
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

// ==========================================
// Stethoscope Icon
// ==========================================

const StethoscopeIcon = () => {
  return (
    <div className="text-emerald-600">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 3v5a6 6 0 0 0 12 0V3" />
        <path d="M3 3h6" />
        <path d="M15 3h6" />
        <path d="M18 14a3 3 0 0 0 3 3v1a3 3 0 0 1-6 0v-4" />
        <circle cx="18" cy="14" r="1" />
      </svg>
    </div>
  );
};