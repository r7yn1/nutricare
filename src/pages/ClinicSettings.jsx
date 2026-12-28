import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Settings, 
  Globe, 
  Moon, 
  Sun, 
  Database, 
  Building, 
  CheckCircle, 
  ShieldCheck,
  Save
} from 'lucide-react';

export const ClinicSettings = () => {
  const { lang, setLang, isDarkMode, setIsDarkMode } = useApp();

  const [clinicName, setClinicName] = useState('NutriCare Therapeutic Center');
  const [backupStatus, setBackupStatus] = useState('');

  const handleBackup = () => {
    setBackupStatus(lang === 'ar' ? 'جاري إنشاء النسخة الاحتياطية المشفرة...' : 'Generating encrypted database backup...');
    setTimeout(() => {
      setBackupStatus(lang === 'ar' ? 'تم حفظ النسخة الاحتياطية بنجاح! ✓' : 'Database backup generated successfully! ✓');
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border shadow-xl flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            {lang === 'ar' ? 'إعدادات النظام والعيادة' : 'System & Clinic Settings'}
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {lang === 'ar' ? 'تفضيلات اللغة، المظهر، والنسخ الاحتياطي' : 'Preferences & Clinic Configuration'}
          </h1>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border shadow-xl space-y-6">
        
        {/* 1. Language Toggle */}
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{lang === 'ar' ? 'لغة الواجهة (Language)' : 'Interface Language'}</h3>
            <p className="text-xs text-slate-500">{lang === 'ar' ? 'تغيير لغة العرض بين العربية والإنجليزية' : 'Switch between Arabic and English'}</p>
          </div>

          <button
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 font-extrabold text-xs border border-emerald-200"
          >
            <Globe className="w-4 h-4 text-emerald-600" />
            <span>{lang === 'ar' ? 'التحويل إلى English' : 'Switch to العربية'}</span>
          </button>
        </div>

        {/* 2. Dark Mode Toggle */}
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{lang === 'ar' ? 'الوضع الليلي (Dark Mode)' : 'Night / Dark Theme'}</h3>
            <p className="text-xs text-slate-500">{lang === 'ar' ? 'تفعيل مظهر المظهر المظلم المريح للعين' : 'Enable eye-friendly dark color scheme'}</p>
          </div>

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-extrabold text-xs border"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            <span>{isDarkMode ? (lang === 'ar' ? 'الوضع الفاتح ☀️' : 'Light Mode ☀️') : (lang === 'ar' ? 'الوضع الليلي 🌙' : 'Dark Mode 🌙')}</span>
          </button>
        </div>

        {/* 3. Database Backup Simulation */}
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{lang === 'ar' ? 'النسخ الاحتياطي للبيانات (Database Backup)' : 'Database Backup & Recovery'}</h3>
            <p className="text-xs text-slate-500">{lang === 'ar' ? 'حفظ نسخة احتياطية فورية لبيانات المرضى والمجموعات' : 'Export immediate backup snapshot'}</p>
            {backupStatus && <p className="text-xs font-bold text-emerald-600 mt-1">{backupStatus}</p>}
          </div>

          <button
            onClick={handleBackup}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-blue-700 font-extrabold text-xs border border-blue-200"
          >
            <Database className="w-4 h-4 text-blue-600" />
            <span>{lang === 'ar' ? 'إنشاء نسخة احتياطية 💾' : 'Backup Database 💾'}</span>
          </button>
        </div>

        {/* 4. Clinic Info Customization */}
        <div className="space-y-4 pt-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">{lang === 'ar' ? 'إعدادات اسم العيادة والبيانات' : 'Clinic Identity & Contact'}</h3>
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">{lang === 'ar' ? 'اسم العيادة الرسمي' : 'Clinic Title'}</label>
            <input
              type="text"
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm"
            />
          </div>

          <button
            onClick={() => alert(lang === 'ar' ? 'تم حفظ إعدادات العيادة بنجاح!' : 'Clinic settings saved!')}
            className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-extrabold text-xs shadow-md"
          >
            {lang === 'ar' ? 'حفظ الإعدادات' : 'Save Settings'}
          </button>
        </div>

      </div>
    </div>
  );
};
