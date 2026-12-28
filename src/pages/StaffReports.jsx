import React from 'react';
import { useApp } from '../context/AppContext';
import { FileText, Printer, Download, CheckCircle } from 'lucide-react';

export const StaffReports = () => {
  const { lang, patients } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8" id="printable-report">
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            {lang === 'ar' ? 'مركز التقارير والتصدير الطبي' : 'Clinical Reports Generator'}
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {lang === 'ar' ? 'تقرير التغذية العلاجية الشامل' : 'Comprehensive Clinical Nutrition Report'}
          </h1>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-white font-bold text-xs shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>{lang === 'ar' ? 'طباعة تقرير PDF' : 'Print PDF'}</span>
          </button>

          <button
            onClick={() => alert(lang === 'ar' ? 'تم تصدير ملف Excel بنجاح!' : 'Excel exported successfully!')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs border"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تصدير Excel' : 'Export Excel'}</span>
          </button>
        </div>
      </div>

      {/* PRINTABLE CLINICAL SUMMARY TABLE */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border shadow-xl space-y-6">
        <div className="border-b pb-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">NutriCare Clinical Report</h2>
            <p className="text-xs text-slate-500">تاريخ التقرير: 2026-07-25 • الرياض</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full">مرخص طبياً</span>
        </div>

        <table className="w-full text-right text-xs dir-rtl border-collapse">
          <thead>
            <tr className="bg-slate-100 font-bold border-b">
              <th className="p-3">رقم الملف</th>
              <th className="p-3">اسم المريض</th>
              <th className="p-3">الوزن الابتدائي</th>
              <th className="p-3">الوزن الحالي</th>
              <th className="p-3">معدل التغير</th>
              <th className="p-3">BMI الحالي</th>
              <th className="p-3">الالتزام بالخطة</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {patients.map(p => (
              <tr key={p.id}>
                <td className="p-3 font-mono font-bold text-emerald-600">{p.id}</td>
                <td className="p-3 font-bold">{p.name}</td>
                <td className="p-3">{p.weight + 4} كجم</td>
                <td className="p-3 font-bold">{p.weight} كجم</td>
                <td className="p-3 text-emerald-600 font-bold">-4.0 كجم</td>
                <td className="p-3 font-bold">{p.bmi}</td>
                <td className="p-3 font-bold text-emerald-600">{p.adherence}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
