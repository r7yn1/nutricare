import React from 'react';
import doctorImage from './doctor Image.jpg';
import { useApp } from '../context/AppContext';

import {
  UserCheck,
  UserPlus,
  Stethoscope,
  ShieldCheck,
  Activity,
  Heart,
  ChevronRight,
  Star,
  Sparkles,
  Calendar,
} from 'lucide-react';

export const LandingPage = () => {
  const { lang, navigateTo } = useApp();

  return (
    <div className="space-y-16 pb-12">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[90vh] flex items-center justify-center text-center overflow-hidden bg-slate-950 rounded-b-3xl shadow-2xl">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay transition-transform duration-1000 scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=2000&q=80')",
          }}
        />

        <div className="absolute inset-0 nutri-hero-overlay" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 space-y-8">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-sm font-bold tracking-wide backdrop-blur-md animate-fade-in">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>NutriCare Therapeutic Center</span>
          </div>

          <p className="text-emerald-300 text-lg sm:text-2xl font-semibold max-w-2xl mx-auto leading-relaxed">
            {lang === 'ar'
              ? 'تابع تقدمك الصحي، واحصل على خطة غذائية مخصصة بإشراف أخصائي التغذية'
              : 'Track your health progress & get a customized diet plan supervised by clinical experts'}
          </p>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-wide drop-shadow-md">
            {lang === 'ar'
              ? 'مرحباً بك في نظام إدارة عيادة التغذية العلاجية'
              : 'Welcome to NutriCare Clinical Management System'}
          </h1>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 max-w-md sm:max-w-xl mx-auto">

            {/* Patient Login */}
            <button
              onClick={() => navigateTo('login', 'patient')}
              className="w-full sm:w-auto min-w-[220px] py-4 px-8 rounded-2xl bg-[#92d050] hover:bg-[#83bf43] text-white font-extrabold text-lg sm:text-xl shadow-lg shadow-[#92d050]/30 hover:scale-[1.03] transition-all flex items-center justify-center gap-3 border border-white/20"
            >
              <UserCheck className="w-6 h-6" />
              <span>
                {lang === 'ar' ? 'دخول المريض' : 'Patient Login'}
              </span>
            </button>

            {/* Registration */}
            <button
              onClick={() => navigateTo('register')}
              className="w-full sm:w-auto min-w-[260px] py-4 px-8 rounded-2xl bg-[#92d050] hover:bg-[#83bf43] text-white font-extrabold text-lg sm:text-xl shadow-lg shadow-[#92d050]/30 hover:scale-[1.03] transition-all flex items-center justify-center gap-3 border border-white/20"
            >
              <UserPlus className="w-6 h-6" />
              <span>
                {lang === 'ar'
                  ? 'إنشاء حساب مريض جديد'
                  : 'Register New Patient'}
              </span>
            </button>

            {/* Staff Login */}
            <button
              onClick={() => navigateTo('login', 'staff')}
              className="w-full sm:w-auto min-w-[220px] py-4 px-8 rounded-2xl bg-[#92d050] hover:bg-[#83bf43] text-white font-extrabold text-lg sm:text-xl shadow-lg shadow-[#92d050]/30 hover:scale-[1.03] transition-all flex items-center justify-center gap-3 border border-white/20"
            >
              <Stethoscope className="w-6 h-6" />
              <span>
                {lang === 'ar' ? 'دخول الموظفين' : 'Staff Login'}
              </span>
            </button>

          </div>

          <p className="text-xs text-slate-300 dark:text-slate-300 pt-4">
            {lang === 'ar'
              ? 'المركز الطبي الأول المتخصص في الاستشارات التغذوية العلاجية'
              : 'Leading clinical center for therapeutic nutrition consultations'}
          </p>

        </div>
      </section>


      {/* ================= STATISTICS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700">

          <div className="text-center space-y-1 border-r border-slate-100 dark:border-slate-700">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
              10,000+
            </h3>

            <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'مريض متميز' : 'Satisfied Patients'}
            </p>
          </div>


          <div className="text-center space-y-1 border-r border-slate-100 dark:border-slate-700">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
              98%
            </h3>

            <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'نسبة نجاح الخُطط' : 'Success Rate'}
            </p>
          </div>


          <div className="text-center space-y-1 border-r border-slate-100 dark:border-slate-700">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
              15+
            </h3>

            <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'أخصائي استشاري' : 'Clinical Specialists'}
            </p>
          </div>


          <div className="text-center space-y-1">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
              100%
            </h3>

            <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'متابعة شخصية مستمرة' : 'Personal Support'}
            </p>
          </div>

        </div>
      </section>


      {/* ================= CLINICAL SERVICES ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="text-center space-y-3">

          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/50 px-4 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800">
            {lang === 'ar'
              ? 'خدماتنا العلاجية المتخصصة'
              : 'Our Clinical Services'}
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {lang === 'ar'
              ? 'برامج غذائية مصممة لراحتك وصحتك'
              : 'Dietary Programs Tailored to Your Health'}
          </h2>

          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            {lang === 'ar'
              ? 'نقدم استشارات وبرامج غذائية دقيقة قائمة على تحاليلك الطبية ونمط حياتك تحت إشراف نخبة من الأطباء.'
              : 'Comprehensive therapeutic programs designed based on clinical lab results and lifestyle needs.'}
          </p>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Service 1 */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all group hover:-translate-y-1">

            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <Activity className="w-7 h-7" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              {lang === 'ar'
                ? 'إدارة السكري والضغط'
                : 'Diabetes & Hypertension Care'}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {lang === 'ar'
                ? 'خطط خاصة لتنظيم مستويات السكر والتراكمي والسيطرة على ضغط الدم بطرق غذائية طبية آمنة.'
                : 'Custom dietary protocols for blood sugar stability and hypertension control.'}
            </p>

          </div>


          {/* Service 2 */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all group hover:-translate-y-1">

            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <Heart className="w-7 h-7" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              {lang === 'ar'
                ? 'خسارة وزيادة الوزن الطبية'
                : 'Clinical Weight Management'}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {lang === 'ar'
                ? 'برامج مدروسة لحرق الدهون دون حرمان، أو بناء الوزن والكتلة العضلية بأسلوب صحي.'
                : 'Evidence-based fat loss and lean mass gain programs optimized for metabolic health.'}
            </p>

          </div>


          {/* Service 3 */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all group hover:-translate-y-1">

            <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <ShieldCheck className="w-7 h-7" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              {lang === 'ar'
                ? 'التغذية بعد جراحات السمنة'
                : 'Bariatric Post-Op Nutrition'}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {lang === 'ar'
                ? 'متابعة دقيقة لمرحلة التكميم والتحويل وضمان وصول الجسم لجميع الفيتامينات والمعادن.'
                : 'Post-gastric sleeve and bypass nutritional monitoring and vitamin balance maintenance.'}
            </p>

          </div>

        </div>
      </section>


      {/* ================= DOCTORS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

          <div>

            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {lang === 'ar'
                ? 'نخبة أخصائيينا الاستشاريين'
                : 'Our Clinical Nutrition Specialists'}
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {lang === 'ar'
                ? 'فريق طبي ذو خبرة عالية في أحدث مستشفيات التغذية العلاجية'
                : 'Consultants with extensive hospital experience'}
            </p>

          </div>


          <button
            onClick={() => navigateTo('login', 'patient')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 font-bold hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors text-sm"
          >
            <span>
              {lang === 'ar'
                ? 'حجز موعد مع أخصائي'
                : 'Book a Specialist'}
            </span>

            <ChevronRight className="w-4 h-4" />
          </button>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* ================= DOCTOR 1 ================= */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700">

            <div className="h-64 bg-slate-200 dark:bg-slate-700 relative overflow-hidden">

              <img
                src={doctorImage}
                alt="Doctor Khaled"
                className="w-full h-full object-cover object-[center_15%]"
              />

              <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-amber-500 shadow">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <span>4.9 (120+)</span>
              </div>

            </div>


            <div className="p-6 space-y-3">

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? 'د. خالد العمري'
                  : 'Dr. Khaled Al-Omari'}
              </h3>

              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {lang === 'ar'
                  ? 'استشاري تغذية علاجية وإدارة السكري'
                  : 'Consultant Clinical Dietitian'}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {lang === 'ar'
                  ? 'خبرة 14 سنة في التغذية الإكلينيكية وتصميم الخُطط المخصصة لأمراض الأيض.'
                  : '14+ years experience in clinical dietetics.'}
              </p>

              <button
                onClick={() => navigateTo('login', 'patient')}
                className="w-full py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-emerald-500 hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />

                <span>
                  {lang === 'ar'
                    ? 'حجز موعد استشارة'
                    : 'Book Appointment'}
                </span>
              </button>

            </div>
          </div>


          {/* ================= DOCTOR 2 ================= */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700">

            <div className="h-64 bg-slate-200 dark:bg-slate-700 relative overflow-hidden">

              {/* Placeholder until Doctor Noura image is added */}
              <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
                <Stethoscope className="w-16 h-16" />
              </div>

              <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-amber-500 shadow">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <span>5.0 (98+)</span>
              </div>

            </div>


            <div className="p-6 space-y-3">

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? 'د. نورة السعيد'
                  : 'Dr. Noura Al-Saeed'}
              </h3>

              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {lang === 'ar'
                  ? 'أخصائية تغذية الرياضيين وجراحات السمنة'
                  : 'Sports & Bariatric Nutrition Specialist'}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {lang === 'ar'
                  ? 'متخصصة في إعادة تأهيل الوزن والتغذية بعد العمليات الجراحية.'
                  : 'Specialist in bariatric recovery & body recomposition.'}
              </p>

              <button
                onClick={() => navigateTo('login', 'patient')}
                className="w-full py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-emerald-500 hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />

                <span>
                  {lang === 'ar'
                    ? 'حجز موعد استشارة'
                    : 'Book Appointment'}
                </span>
              </button>

            </div>
          </div>


          {/* ================= DOCTOR 3 ================= */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700">

            <div className="h-64 bg-slate-200 dark:bg-slate-700 relative overflow-hidden">

              {/* Placeholder until Doctor Faisal image is added */}
              <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
                <Stethoscope className="w-16 h-16" />
              </div>

              <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-amber-500 shadow">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                <span>4.8 (85+)</span>
              </div>

            </div>


            <div className="p-6 space-y-3">

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {lang === 'ar'
                  ? 'د. فيصل الشمري'
                  : 'Dr. Faisal Al-Shammari'}
              </h3>

              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {lang === 'ar'
                  ? 'استشاري التغذية للأطفال والنمو'
                  : 'Pediatric & Clinical Metabolism'}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {lang === 'ar'
                  ? 'خبرة واسعة في معالجة السمنة والنحافة ونقص العناصر لدى الأطفال.'
                  : 'Specialist in pediatric growth & metabolic health.'}
              </p>

              <button
                onClick={() => navigateTo('login', 'patient')}
                className="w-full py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-emerald-500 hover:text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />

                <span>
                  {lang === 'ar'
                    ? 'حجز موعد استشارة'
                    : 'Book Appointment'}
                </span>
              </button>

            </div>
          </div>

        </div>
      </section>


      {/* ================= TESTIMONIALS ================= */}
      <section className="bg-emerald-950/20 dark:bg-slate-900/70 py-16">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

          <div className="text-center space-y-2">

            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {lang === 'ar'
                ? 'قصص نجاح مرضانا'
                : 'Patient Success Stories'}
            </h2>

            <p className="text-slate-500 dark:text-slate-400 text-sm">
              {lang === 'ar'
                ? 'نتائج حقيقية وتغيرات ملهمة في نمط الحياة والصحة'
                : 'Real life-changing transformations'}
            </p>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Testimonial 1 */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 space-y-4">

              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400"
                  />
                ))}
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "
                {lang === 'ar'
                  ? 'تمكنت بفضل الله ثم متابعة د. خالد من خسارة 16 كجم وانخفاض السكر التراكمي من 7.8% إلى 5.5% بدون شعور بالحرمان!'
                  : 'Thanks to NutriCare, I lost 16kg and lowered my HbA1c from 7.8% to 5.5% seamlessly!'}
                "
              </p>


              <div className="flex items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">

                <div className="w-10 h-10 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center">
                  س
                </div>

                <div>

                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                    سارة أ.
                  </h4>

                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                    {lang === 'ar'
                      ? 'خسرت 16 كجم - برنامج السكري'
                      : 'Lost 16kg - Diabetes Program'}
                  </p>

                </div>

              </div>

            </div>


            {/* Testimonial 2 */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 space-y-4">

              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400"
                  />
                ))}
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "
                {lang === 'ar'
                  ? 'نظام إدارة العيادة وتطبيق الخطة والماء تذكير يومي ممتع جداً. التواصل مع الأخصائي سريع والإشعارات ممتازة.'
                  : 'The online portal and hydration tracker kept me completely accountable every single day.'}
                "
              </p>


              <div className="flex items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">

                <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center">
                  م
                </div>

                <div>

                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                    محمد العتيبي
                  </h4>

                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                    {lang === 'ar'
                      ? 'خسر 14 كجم - برنامج إدارة الوزن'
                      : 'Lost 14kg - Weight Management'}
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};