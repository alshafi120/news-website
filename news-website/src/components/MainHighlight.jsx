import React from 'react';
import { Calendar, Clock, User } from 'lucide-react';

const MainHighlight = ({ news = [] }) => {
  // العثور على الخبر الرئيسي
  const mainNews = news.find(item => item.isMainHighlight) || news[0];
  
  // الأخبار الثانوية (2-3 أخبار)
  const secondaryNews = news
    .filter(item => !item.isMainHighlight && item.id !== mainNews?.id)
    .slice(0, 3);

  if (!mainNews) {
    return null;
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* الخبر الرئيسي */}
        <div className="lg:col-span-2">
          <article className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
            {/* صورة الخبر الرئيسي */}
            <div className="relative overflow-hidden">
              <img
                src={mainNews.image}
                alt={mainNews.title}
                className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              {/* تصنيف الخبر */}
              <div className="absolute top-4 right-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {mainNews.category}
                </span>
              </div>

              {/* عنوان الخبر على الصورة */}
              <div className="absolute bottom-4 left-4 right-4">
                <h1 className="text-white text-xl md:text-2xl lg:text-3xl font-bold leading-tight mb-2">
                  {mainNews.title}
                </h1>
              </div>
            </div>

            {/* محتوى الخبر */}
            <div className="p-6">
              {/* معلومات الخبر */}
              <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-4 space-x-4 rtl:space-x-reverse">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 ml-1" />
                  <span>{formatDate(mainNews.date)}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 ml-1" />
                  <span>منذ ساعتين</span>
                </div>
                <div className="flex items-center">
                  <User className="w-4 h-4 ml-1" />
                  <span>محرر الأخبار</span>
                </div>
              </div>

              {/* ملخص الخبر */}
              <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed mb-4">
                {mainNews.summary}
              </p>

              {/* زر قراءة المزيد */}
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 hover:shadow-md">
                قراءة المزيد
              </button>
            </div>
          </article>
        </div>

        {/* الأخبار الثانوية */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 border-b-2 border-blue-600 pb-2">
            أخبار مهمة
          </h2>
          
          {secondaryNews.map((item) => (
            <article
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer"
            >
              <div className="flex">
                {/* صورة صغيرة */}
                <div className="w-24 h-20 flex-shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* محتوى الخبر */}
                <div className="flex-1 p-4">
                  {/* تصنيف */}
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-1 block">
                    {item.category}
                  </span>

                  {/* العنوان */}
                  <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-tight mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {item.title}
                  </h3>

                  {/* التاريخ */}
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <Calendar className="w-3 h-3 ml-1" />
                    <span>{formatDate(item.date)}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* رابط عرض المزيد */}
          <div className="text-center">
            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm border border-blue-600 dark:border-blue-400 px-4 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200">
              عرض المزيد من الأخبار
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainHighlight;

