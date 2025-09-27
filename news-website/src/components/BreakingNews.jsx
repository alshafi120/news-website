import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

const BreakingNews = ({ news = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // فلترة الأخبار العاجلة
  const breakingNews = news.filter(item => item.isBreaking);

  useEffect(() => {
    if (breakingNews.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === breakingNews.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000); // تغيير كل 5 ثوان

      return () => clearInterval(interval);
    }
  }, [breakingNews.length]);

  if (breakingNews.length === 0) {
    return null;
  }

  return (
    <div className="bg-red-600 dark:bg-red-700 text-white py-2 overflow-hidden transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center">
          {/* أيقونة الأخبار العاجلة */}
          <div className="flex items-center bg-red-700 dark:bg-red-800 px-3 py-1 rounded-md ml-4 flex-shrink-0">
            <AlertCircle className="w-4 h-4 ml-2 animate-pulse" />
            <span className="text-sm font-bold">عاجل</span>
          </div>

          {/* النص المتحرك */}
          <div className="flex-1 overflow-hidden">
            <div 
              className="flex transition-transform duration-1000 ease-in-out"
              style={{ 
                transform: `translateX(${currentIndex * -100}%)`,
                direction: 'rtl'
              }}
            >
              {breakingNews.map((item, index) => (
                <div
                  key={item.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <a
                    href={`#news-${item.id}`}
                    className="text-white hover:text-red-200 transition-colors duration-200 text-sm md:text-base font-medium"
                  >
                    {item.title}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* مؤشرات النقاط */}
          {breakingNews.length > 1 && (
            <div className="flex space-x-2 rtl:space-x-reverse ml-4">
              {breakingNews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                    index === currentIndex 
                      ? 'bg-white' 
                      : 'bg-red-300 dark:bg-red-400 hover:bg-red-200'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BreakingNews;

