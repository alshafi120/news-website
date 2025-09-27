import React from 'react';
import { Calendar, ArrowLeft, TrendingUp, DollarSign, Trophy, Cpu, Palette } from 'lucide-react';

const NewsSection = ({ news = [], categories = [] }) => {
  // أيقونات الأقسام
  const categoryIcons = {
    'سياسة': TrendingUp,
    'اقتصاد': DollarSign,
    'رياضة': Trophy,
    'تكنولوجيا': Cpu,
    'منوعات': Palette
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getNewsByCategory = (category) => {
    return news
      .filter(item => item.category === category && !item.isMainHighlight)
      .slice(0, 4);
  };

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => {
          const categoryNews = getNewsByCategory(category);
          const IconComponent = categoryIcons[category] || TrendingUp;

          if (categoryNews.length === 0) return null;

          return (
            <div key={category} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
              {/* رأس القسم */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <IconComponent className="w-6 h-6 text-white ml-2" />
                    <h2 className="text-xl font-bold text-white">{category}</h2>
                  </div>
                  <button className="text-white hover:text-blue-200 transition-colors duration-200">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* قائمة الأخبار */}
              <div className="p-4 space-y-4">
                {categoryNews.map((item, index) => (
                  <article
                    key={item.id}
                    className={`group cursor-pointer ${
                      index === 0 ? 'border-b border-gray-200 dark:border-gray-700 pb-4' : ''
                    }`}
                  >
                    {index === 0 ? (
                      // الخبر الأول - مع صورة
                      <div className="space-y-3">
                        <div className="relative overflow-hidden rounded-lg">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        </div>
                        <h3 className="text-base font-semibold text-gray-800 dark:text-gray-200 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">
                          {item.summary}
                        </p>
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                          <Calendar className="w-3 h-3 ml-1" />
                          <span>{formatDate(item.date)}</span>
                        </div>
                      </div>
                    ) : (
                      // الأخبار الأخرى - بدون صورة
                      <div className="flex items-start space-x-3 rtl:space-x-reverse">
                        <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200 mb-1">
                            {item.title}
                          </h4>
                          <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                            <Calendar className="w-3 h-3 ml-1" />
                            <span>{formatDate(item.date)}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                ))}

                {/* رابط المزيد */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="w-full text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 flex items-center justify-center">
                    <span>المزيد من أخبار {category}</span>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* قسم إضافي للإحصائيات أو الرسوم البيانية */}
      <div className="mt-12 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl p-6 transition-colors duration-300">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* إحصائية الاقتصاد */}
          <div className="text-center">
            <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">مؤشر البورصة</h3>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">+2.5%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">ارتفاع اليوم</p>
          </div>

          {/* إحصائية الطقس */}
          <div className="text-center">
            <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">☀️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">الطقس اليوم</h3>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">28°</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">مشمس</p>
          </div>

          {/* إحصائية الزوار */}
          <div className="text-center">
            <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">الزوار اليوم</h3>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">12.5K</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">زائر نشط</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;

