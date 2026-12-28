import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BookOpen, 
  Search, 
  Utensils, 
  FileText, 
  Lightbulb, 
  Video, 
  Clock, 
  Tag, 
  ChevronRight,
  Sparkles,
  X
} from 'lucide-react';

export const HealthLibrary = () => {
  const { lang } = useApp();

  const [activeCategory, setActiveCategory] = useState('all'); // 'all', 'recipes', 'articles', 'tips', 'videos'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const libraryItems = [
    {
      id: 1,
      type: 'recipes',
      title: 'سلطة الكينوا بالأفوكادو وزيت الزيتون',
      titleEn: 'Quinoa Avocado Salad with Olive Oil',
      category: 'وصفات صحية',
      readTime: '10 دقائق إعداد',
      calories: '280 kcal',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
      summary: 'وصفة مشبعة بالبروتين النباتي والألياف، مثالية لوجبة الغداء للسيطرة على السكر وزيادة الشبع.',
      content: 'تتكون هذه الوصفة من 100g كينوا مطهوة، ربع ثمرة أفوكادو، طماطم كرزية، وخيار، مع تتبيلة ليمون وزيت زيتون بكر ممتاز.'
    },
    {
      id: 2,
      type: 'articles',
      title: 'كيف تتغلب على ثبات الوزن في الحمية التغذوية؟',
      titleEn: 'Overcoming Weight Loss Plateaus',
      category: 'مقالات طبية',
      readTime: '5 دقائق قراءة',
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80',
      summary: 'شرح طبي لأسباب توقف نزول الوزن وكيفية إعادة تنشيط عملية الأيض وحرق الدهون بأمان.',
      content: 'تعد ظاهرة ثبات الوزن استجابة فسيولوجية طبيعية للجسم لتوفير الطاقة. يمكنك كسر الثبات عن طريق تغيير توزيع السعرات وتكثيف النشاط الرياضي وشرب الماء.'
    },
    {
      id: 3,
      type: 'tips',
      title: '10 قواعد ذهبية لخفض السكر التراكمي بدون أدوية',
      titleEn: '10 Rules to Lower HbA1c Naturally',
      category: 'نصائح وإرشادات',
      readTime: '3 دقائق قراءة',
      image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80',
      summary: 'إرشادات عملية سريعة لضبط مستويات الإنسولين وحماية الشرايين.',
      content: '1. المشي 15 دقيقة بعد كل وجبة الرئيسية. 2. تناول الألياف والجرجير قبل نشويات الوجبة. 3. شرب الماء بكثرة.'
    },
    {
      id: 4,
      type: 'videos',
      title: 'فيديو: طرق حساب السعرات والمشويات الصحية',
      titleEn: 'Video: Calorie Counting & Healthy Grilling',
      category: 'فيديوهات تثقيفية',
      readTime: '7 دقائق مشاهدة',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
      summary: 'شرح مرئي ممتع لطريقة إعداد وجبات صحية شهية وسريعة بالمنزل.',
      content: 'مرئيات تعليمية تشرح إعداد المارينيه وتجنب الدهون المتحولة عند الطهي.'
    }
  ];

  const filteredItems = libraryItems.filter(item => {
    const matchesCat = activeCategory === 'all' || item.type === activeCategory;
    const matchesSearch = item.title.includes(searchQuery) || item.summary.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-teal-900 rounded-3xl p-8 text-white shadow-xl space-y-4">
        <div className="space-y-2">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-400/30">
            {lang === 'ar' ? 'المكتبة التثقيفية الطبية' : 'Clinical Health Library'}
          </span>
          <h1 className="text-3xl font-extrabold">
            {lang === 'ar' ? 'وصفات صحية، مقالات، وفيديوهات طبية' : 'Healthy Recipes, Articles & Videos'}
          </h1>
          <p className="text-xs text-slate-300 max-w-xl">
            {lang === 'ar' ? 'محتوى طبي مرخص ومعد بإشراف استشاريي التغذية العلاجية بمركز NutriCare.' : 'Approved educational material by clinical experts.'}
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="relative max-w-lg">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'ar' ? 'ابحث عن وصفة، مقال، أو نصيحة...' : 'Search recipes, articles or tips...'}
            className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <Search className="w-5 h-5 text-slate-300 absolute left-3 top-3.5" />
        </div>
      </div>

      {/* CATEGORY PILL TABS (Recipes, Articles, Tips, Videos) */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
            activeCategory === 'all' ? 'bg-emerald-500 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 border'
          }`}
        >
          {lang === 'ar' ? 'الكل 📚' : 'All Categories'}
        </button>

        <button
          onClick={() => setActiveCategory('recipes')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
            activeCategory === 'recipes' ? 'bg-emerald-500 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 border'
          }`}
        >
          <Utensils className="w-4 h-4" />
          <span>{lang === 'ar' ? 'وصفات صحية 🥗' : 'Recipes'}</span>
        </button>

        <button
          onClick={() => setActiveCategory('articles')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
            activeCategory === 'articles' ? 'bg-emerald-500 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 border'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{lang === 'ar' ? 'مقالات طبية 📑' : 'Articles'}</span>
        </button>

        <button
          onClick={() => setActiveCategory('tips')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
            activeCategory === 'tips' ? 'bg-emerald-500 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 border'
          }`}
        >
          <Lightbulb className="w-4 h-4" />
          <span>{lang === 'ar' ? 'نصائح وإرشادات 💡' : 'Tips'}</span>
        </button>

        <button
          onClick={() => setActiveCategory('videos')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
            activeCategory === 'videos' ? 'bg-emerald-500 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-600 border'
          }`}
        >
          <Video className="w-4 h-4" />
          <span>{lang === 'ar' ? 'فيديوهات 🎥' : 'Videos'}</span>
        </button>
      </div>

      {/* ITEMS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <div
            key={item.id}
            onClick={() => setSelectedArticle(item)}
            className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="h-48 relative overflow-hidden bg-slate-100">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-extrabold text-emerald-700 shadow">
                  {item.category}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{item.readTime}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-2 leading-snug">
                  {lang === 'ar' ? item.title : item.titleEn}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0 border-t border-slate-50 dark:border-slate-700/50 mt-4 flex items-center justify-between text-xs font-bold text-emerald-600">
              <span>{lang === 'ar' ? 'قراءة التفاصيل ➔' : 'Read Article ➔'}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ARTICLE DETAIL MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 max-w-2xl w-full space-y-6 max-h-[85vh] overflow-y-auto border border-slate-200">
            <div className="flex items-center justify-between border-b pb-4">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                {selectedArticle.category}
              </span>
              <button 
                onClick={() => setSelectedArticle(null)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {selectedArticle.title}
            </h2>

            <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-64 object-cover rounded-2xl" />

            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p className="font-bold text-emerald-600">{selectedArticle.summary}</p>
              <p>{selectedArticle.content}</p>
            </div>

            <button
              onClick={() => setSelectedArticle(null)}
              className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl text-sm"
            >
              {lang === 'ar' ? 'إغلاق المقال' : 'Close Article'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
