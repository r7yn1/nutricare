import React from "react";
import { useApp } from "../context/AppContext";

import {
  HeartPulse,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
} from "lucide-react";

export const Footer = () => {
  const { lang, navigateTo } = useApp();

  // ==========================================
  // دخول المريض
  // ==========================================

  const handlePatientLogin = () => {
    navigateTo("login");
  };

  // ==========================================
  // دخول الكادر الطبي
  // ==========================================

  const handleStaffLogin = () => {
    // نذهب إلى صفحة تسجيل الدخول فقط
    // ولا نعطي المستخدم صلاحية staff هنا
    navigateTo("login");
  };

  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-slate-800 transition-colors pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">

          {/* ==========================================
              Brand Info
          ========================================== */}

          <div className="space-y-4">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
                <HeartPulse className="w-6 h-6" />
              </div>

              <span className="text-2xl font-extrabold text-white">
                NutriCare
              </span>

            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              {lang === "ar"
                ? "مركز متخصص في التغذية العلاجية وإدارة الوزن بأحدث البرامج الطبية المعتمدة وتحت إشراف أخصائيين مرخصين."
                : "Premier center for clinical therapeutic nutrition, metabolic management, and personalized dietary wellness."}
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">

              <ShieldCheck className="w-4 h-4" />

              <span>
                {lang === "ar"
                  ? "مرخص من وزارة الصحة والجهات الطبية"
                  : "MoH Certified & Accredited"}
              </span>

            </div>

          </div>

          {/* ==========================================
              Quick Links
          ========================================== */}

          <div className="space-y-3">

            <h4 className="text-white font-bold text-base border-b border-emerald-500/30 pb-2 inline-block">
              {lang === "ar"
                ? "روابط سريعة"
                : "Quick Links"}
            </h4>

            <ul className="space-y-2 text-sm">

              {/* الرئيسية */}

              <li>
                <button
                  onClick={() => navigateTo("landing")}
                  className="hover:text-emerald-400 transition-colors"
                >
                  {lang === "ar"
                    ? "الرئيسية"
                    : "Home"}
                </button>
              </li>

              {/* دخول المريض */}

              <li>
                <button
                  onClick={handlePatientLogin}
                  className="hover:text-emerald-400 transition-colors"
                >
                  {lang === "ar"
                    ? "دخول المريض"
                    : "Patient Portal"}
                </button>
              </li>

              {/* دخول الكادر الطبي */}

              <li>
                <button
                  onClick={handleStaffLogin}
                  className="hover:text-emerald-400 transition-colors"
                >
                  {lang === "ar"
                    ? "دخول الكادر الطبي"
                    : "Staff Portal"}
                </button>
              </li>

              {/* المكتبة الصحية */}

              <li>
                <button
                  onClick={() =>
                    navigateTo("patient-library")
                  }
                  className="hover:text-emerald-400 transition-colors"
                >
                  {lang === "ar"
                    ? "المكتبة الصحية والوصفات"
                    : "Health Library & Recipes"}
                </button>
              </li>

            </ul>

          </div>

          {/* ==========================================
              Working Hours
          ========================================== */}

          <div className="space-y-3">

            <h4 className="text-white font-bold text-base border-b border-emerald-500/30 pb-2 inline-block">
              {lang === "ar"
                ? "أوقات العمل"
                : "Operating Hours"}
            </h4>

            <div className="space-y-2 text-sm text-slate-400">

              <div className="flex items-center gap-2">

                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />

                <span>
                  {lang === "ar"
                    ? "السبت - الخميس: 9:00 ص - 9:00 م"
                    : "Sat - Thu: 9:00 AM - 9:00 PM"}
                </span>

              </div>

              <div className="flex items-center gap-2">

                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />

                <span>
                  {lang === "ar"
                    ? "الجمعة: 4:00 م - 9:00 م"
                    : "Friday: 4:00 PM - 9:00 PM"}
                </span>

              </div>

            </div>

          </div>

          {/* ==========================================
              Contact Info
          ========================================== */}

          <div className="space-y-3">

            <h4 className="text-white font-bold text-base border-b border-emerald-500/30 pb-2 inline-block">
              {lang === "ar"
                ? "تواصل معنا"
                : "Contact Us"}
            </h4>

            <div className="space-y-2 text-sm text-slate-400">

              {/* Location */}

              <p className="flex items-center gap-2">

                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />

                <span>
                  {lang === "ar"
                    ? "صنعاء - اليمن"
                    : "Sana'a, Yemen"}
                </span>

              </p>

              {/* Phone */}

              <p className="flex items-center gap-2">

                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />

                <span dir="ltr">
                  +967 780 194 587
                </span>

              </p>

              {/* Email */}

              <p className="flex items-center gap-2">

                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />

                <span>
                  care@nutricare.med.sa
                </span>

              </p>

            </div>

          </div>

        </div>

        {/* ==========================================
            Bottom Copyright
        ========================================== */}

        <div className="pt-8 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p>
            © 2026 NutriCare.{" "}
            {lang === "ar"
              ? "جميع الحقوق محفوظة - مركز التغذية العلاجية"
              : "All rights reserved."}
          </p>

          <div className="flex items-center gap-4">

            <span className="hover:text-slate-400 cursor-pointer">
              {lang === "ar"
                ? "سياسة الخصوصية"
                : "Privacy Policy"}
            </span>

            <span>•</span>

            <span className="hover:text-slate-400 cursor-pointer">
              {lang === "ar"
                ? "الشروط والأحكام"
                : "Terms of Service"}
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
};