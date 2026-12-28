import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  TrendingUp, 
  Scale, 
  Activity, 
  Droplet, 
  Moon, 
  Plus, 
  CheckCircle, 
  Calendar,
  Award,
  BarChart3
} from 'lucide-react';

export const PatientProgress = () => {
  const { lang, activePatient, waterIntake, sleepHours } = useApp();

  const [newWeight, setNewWeight] = useState('');
  const [activityMinutes, setActivityMinutes] = useState('45');
  const [logSuccess, setLogSuccess] = useState(false);

  // Mock progress history dataset (6 Weeks)
  const historyData = [
    { week: 'الأسبوع 1', weekEn: 'W1', weight: 82.0, bmi: 30.1, adherence: 75 },
    { week: 'الأسبوع 2', weekEn: 'W2', weight: 80.8, bmi: 29.7, adherence: 85 },
    { week: 'الأسبوع 3', weekEn: 'W3', weight: 79.5, bmi: 29.2, adherence: 90 },
    { week: 'الأسبوع 4', weekEn: 'W4', weight: 78.7, bmi: 28.9, adherence: 88 },
    { week: 'الأسبوع 5', weekEn: 'W5', weight: 78.0, bmi: 28.7, adherence: 92 },
    { week: 'الحالي', weekEn: 'Current', weight: 78.0, bmi: 28.7, adherence: 88 }
  ];

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!newWeight) return;
    setLogSuccess(true);
    setTimeout(() => setLogSuccess(false), 3000);
    setNewWeight('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {lang === 'ar' ? 'متابعة التقدم والرسوم البيانية' : 'Progress Analytics & Charts'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'سجل قياسات الوزن وتغير مؤشر الكتلة' : 'Weight Trend & BMI Analytics'}
          </h1>
          <p className="text-xs text-slate-500">
            {lang === 'ar' ? 'إجمالي الوزن المفقود حتى الآن: 4.0 كجم' : 'Total Weight Lost So Far: 4.0 kg'}
          </p>
        </div>
      </div>

      {/* INPUT FORM SECTION (Weekly Weight, Activity, Water, Sleep) */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-xl space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white border-b pb-3 flex items-center gap-2">
          <Plus className="w-5 h-5 text-emerald-500" />
          <span>{lang === 'ar' ? 'إدخال القياسات الأسبوعية والنشاط البدني' : 'Weekly Log Entry (Weight, Exercise, Sleep)'}</span>
        </h3>

        {logSuccess && (
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{lang === 'ar' ? 'تم تسجيل البيانات بنجاح في الرسم البياني!' : 'Progress metrics logged successfully!'}</span>
          </div>
        )}

        <form onSubmit={handleAddLog} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{lang === 'ar' ? 'الوزن الأسبوعي (كجم)' : 'Weekly Weight (kg)'}</label>
            <input
              type="number"
              step="0.1"
              required
              placeholder="e.g. 77.5"
              value={newWeight}
              onChange={(e) => setNewWeight(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{lang === 'ar' ? 'النشاط البدني (دقيقة)' : 'Physical Activity (mins)'}</label>
            <input
              type="number"
              value={activityMinutes}
              onChange={(e) => setActivityMinutes(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 border text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{lang === 'ar' ? 'ساعات النوم اليومية' : 'Daily Sleep (hrs)'}</label>
            <input
              type="number"
              value={sleepHours}
              disabled
              className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 border text-sm"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-md transition-all"
            >
              {lang === 'ar' ? '+ تسجيل القياس' : '+ Log Metrics'}
            </button>
          </div>
        </form>
      </div>

      {/* INTERACTIVE SVG CHARTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* CHART 1: Weight Loss Trend SVG Line Chart */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{lang === 'ar' ? 'تغير الوزن عبر الأسابيع (كجم)' : 'Weight Trend Line (kg)'}</h3>
              <p className="text-[11px] text-slate-400">{lang === 'ar' ? 'نزول منتظم بمعدل 0.8 كجم/أسبوع' : 'Steady decline 0.8 kg/week'}</p>
            </div>
            <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">-4.0 kg</span>
          </div>

          {/* Custom SVG Line Chart */}
          <div className="h-56 relative flex items-end pt-6">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 500 180">
              {/* Grid Lines */}
              <line x1="0" y1="20" x2="500" y2="20" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="0" y1="70" x2="500" y2="70" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="#e2e8f0" strokeDasharray="4 4" />

              {/* Gradient Path under curve */}
              <defs>
                <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#85CD5E" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#85CD5E" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              
              <path
                d="M 20 20 L 100 50 L 180 90 L 260 120 L 340 140 L 460 140 L 460 170 L 20 170 Z"
                fill="url(#weightGrad)"
              />

              {/* Polyline */}
              <polyline
                fill="none"
                stroke="#72BF44"
                strokeWidth="4"
                points="20,20 100,50 180,90 260,120 340,140 460,140"
              />

              {/* Data Dots */}
              {[
                { x: 20, y: 20, val: '82' },
                { x: 100, y: 50, val: '80.8' },
                { x: 180, y: 90, val: '79.5' },
                { x: 260, y: 120, val: '78.7' },
                { x: 340, y: 140, val: '78' },
                { x: 460, y: 140, val: '78' }
              ].map((pt, i) => (
                <g key={i}>
                  <circle cx={pt.x} cy={pt.y} r="6" fill="#0F292A" stroke="#72BF44" strokeWidth="3" />
                  <text x={pt.x} y={pt.y - 12} textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">{pt.val}</text>
                </g>
              ))}
            </svg>
          </div>

          {/* X Axis Labels */}
          <div className="flex justify-between text-[11px] text-slate-400 font-bold border-t pt-2">
            {historyData.map((h, i) => (
              <span key={i}>{lang === 'ar' ? h.week : h.weekEn}</span>
            ))}
          </div>
        </div>

        {/* CHART 2: BMI & Adherence Bar Chart */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{lang === 'ar' ? 'نسبة الالتزام الأسبوعية (%)' : 'Plan Adherence Score (%)'}</h3>
              <p className="text-[11px] text-slate-400">{lang === 'ar' ? 'متوسط الالتزام العام: 88%' : 'Average Adherence: 88%'}</p>
            </div>
            <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">88%</span>
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-6 px-4">
            {historyData.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[10px] font-bold text-emerald-600">{item.adherence}%</span>
                <div 
                  className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-xl transition-all"
                  style={{ height: `${item.adherence * 1.5}px` }}
                />
                <span className="text-[10px] text-slate-400 font-bold">{lang === 'ar' ? item.week : item.weekEn}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
