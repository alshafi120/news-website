import React from 'react';
import { TrendingUp, Cloud, DollarSign, Facebook, Twitter, Instagram, Youtube, Eye, Clock } from 'lucide-react';

const Sidebar = ({ news = [] }) => {
  // الأخبار الأكثر قراءة (محاكاة)
  const mostReadNews = news.slice(0, 5).map((item, index) => ({
    ...item,
    views: Math.floor(Math.random() * 10000) + 1000
  }));

  // بيانات الطقس (محاكاة)
  const weatherData = {
    city: "الرياض",
    temperature: 28,
    condition: "مشمس",
    humidity: 45,
    windSpeed: 12,
    icon: "☀️"
  };

  // أسعار العملات (محاكاة)
  const currencyData = [
    { name: "الدولار الأمريكي", rate: 3.75, change: +0.02, symbol: "USD" },
    { name: "اليورو", rate: 4.12, change: -0.05, symbol: "EUR" },
    { name: "الجنيه الإسترليني", rate: 4.68, change: +0.08, symbol: "GBP" },
    { name: "الين الياباني", rate: 0.025, change: -0.001, symbol: "JPY" }
  ];

  // روابط وسائل التواصل
  const socialLinks = [
    { name: "فيسبوك", icon: Facebook, color: "text-blue-600", followers: "125K" },
    { name: "تويتر", icon: Twitter, color: "text-sky-500", followers: "89K" },
    { name: "إنستغرام", icon: Instagram, color: "text-pink-600", followers: "67K" },
    { name: "يوتيوب", icon: Youtube, color: "text-red-600", followers: "45K" }
  ];

  const formatViews = (views) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  return (
    <aside className="space-y-6">
      {/* الأخبار الأكثر قراءة */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-300">
        <div className="bg-gradient-to-r from-red-600 to-red-700 dark:from-red-700 dark:to-red-800 p-4">
          <div className="flex items-center">
            <TrendingUp className="w-6 h-6 text-white ml-2" />
            <h3 className="text-xl font-bold text-white">الأكثر قراءة</h3>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {mostReadNews.map((item, index) => (
            <article
              key={item.id}
              className="group cursor-pointer border-b border-gray-200 dark:border-gray-700 last:border-b-0 pb-4 last:pb-0"
            >
              <div className="flex items-start space-x-3 rtl:space-x-reverse">
                {/* رقم الترتيب */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                  index === 0 ? 'bg-red-500' :
                  index === 1 ? 'bg-orange-500' :
                  index === 2 ? 'bg-yellow-500' :
                  'bg-gray-500'
                }`}>
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-tight group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-200 mb-2">
                    {item.title}
                  </h4>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Eye className="w-3 h-3 ml-1" />
                      <span>{formatViews(item.views)}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 ml-1" />
                      <span>منذ ساعتين</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* الطقس */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-300">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 p-4">
          <div className="flex items-center">
            <Cloud className="w-6 h-6 text-white ml-2" />
            <h3 className="text-xl font-bold text-white">الطقس</h3>
          </div>
        </div>

        <div className="p-6">
          <div className="text-center mb-4">
            <div className="text-4xl mb-2">{weatherData.icon}</div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1">
              {weatherData.city}
            </h4>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
              {weatherData.temperature}°
            </div>
            <p className="text-gray-600 dark:text-gray-400">{weatherData.condition}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors duration-300">
              <p className="text-gray-600 dark:text-gray-400 mb-1">الرطوبة</p>
              <p className="font-semibold text-gray-800 dark:text-gray-200">{weatherData.humidity}%</p>
            </div>
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors duration-300">
              <p className="text-gray-600 dark:text-gray-400 mb-1">الرياح</p>
              <p className="font-semibold text-gray-800 dark:text-gray-200">{weatherData.windSpeed} كم/س</p>
            </div>
          </div>
        </div>
      </div>

      {/* أسعار العملات */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-300">
        <div className="bg-gradient-to-r from-green-600 to-green-700 dark:from-green-700 dark:to-green-800 p-4">
          <div className="flex items-center">
            <DollarSign className="w-6 h-6 text-white ml-2" />
            <h3 className="text-xl font-bold text-white">أسعار العملات</h3>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {currencyData.map((currency) => (
            <div
              key={currency.symbol}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors duration-300"
            >
              <div>
                <p className="font-medium text-gray-800 dark:text-gray-200 text-sm">
                  {currency.symbol}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {currency.name}
                </p>
              </div>
              
              <div className="text-left">
                <p className="font-semibold text-gray-800 dark:text-gray-200">
                  {currency.rate.toFixed(2)}
                </p>
                <p className={`text-xs font-medium ${
                  currency.change >= 0 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {currency.change >= 0 ? '+' : ''}{currency.change.toFixed(3)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* وسائل التواصل الاجتماعي */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-300">
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-700 dark:to-purple-800 p-4">
          <h3 className="text-xl font-bold text-white">تابعنا</h3>
        </div>

        <div className="p-4 space-y-3">
          {socialLinks.map((social) => {
            const IconComponent = social.icon;
            return (
              <a
                key={social.name}
                href="#"
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-200 group"
              >
                <div className="flex items-center">
                  <IconComponent className={`w-5 h-5 ${social.color} ml-3`} />
                  <span className="font-medium text-gray-800 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-gray-100">
                    {social.name}
                  </span>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {social.followers}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* إعلان */}
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-xl p-6 text-center transition-colors duration-300">
        <div className="text-4xl mb-3">📢</div>
        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
          مساحة إعلانية
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          للإعلان معنا تواصل عبر البريد الإلكتروني
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
          تواصل معنا
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

