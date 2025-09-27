import React from 'react';
import { 
  Users, 
  FileText, 
  MessageCircle, 
  Eye, 
  TrendingUp, 
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  // بيانات الإحصائيات السريعة
  const quickStats = [
    {
      title: 'الأخبار المنشورة اليوم',
      value: '12',
      change: '+3',
      changeType: 'increase',
      icon: FileText,
      color: 'bg-blue-500'
    },
    {
      title: 'التعليقات الجديدة',
      value: '8',
      change: '+2',
      changeType: 'increase',
      icon: MessageCircle,
      color: 'bg-green-500'
    },
    {
      title: 'الزوار الحاليين',
      value: '245',
      change: '-12',
      changeType: 'decrease',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'مشاهدات الصفحة',
      value: '1,234',
      change: '+156',
      changeType: 'increase',
      icon: Eye,
      color: 'bg-orange-500'
    }
  ];

  // بيانات الرسم البياني للزوار
  const visitorsData = [
    { name: 'السبت', visitors: 400 },
    { name: 'الأحد', visitors: 300 },
    { name: 'الاثنين', visitors: 600 },
    { name: 'الثلاثاء', visitors: 800 },
    { name: 'الأربعاء', visitors: 500 },
    { name: 'الخميس', visitors: 700 },
    { name: 'الجمعة', visitors: 900 }
  ];

  // بيانات الأخبار حسب الفئة
  const categoryData = [
    { name: 'سياسة', value: 35, color: '#3B82F6' },
    { name: 'اقتصاد', value: 25, color: '#10B981' },
    { name: 'رياضة', value: 20, color: '#F59E0B' },
    { name: 'تكنولوجيا', value: 15, color: '#8B5CF6' },
    { name: 'منوعات', value: 5, color: '#EF4444' }
  ];

  // الأخبار الأكثر قراءة
  const topNews = [
    {
      id: 1,
      title: 'قمة دولية تناقش تحديات المناخ في المنطقة',
      views: 2450,
      comments: 23,
      category: 'سياسة'
    },
    {
      id: 2,
      title: 'نمو قياسي في أسواق الأسهم المحلية',
      views: 1890,
      comments: 15,
      category: 'اقتصاد'
    },
    {
      id: 3,
      title: 'فريق كرة القدم يحقق فوزاً مهماً في النهائي',
      views: 1650,
      comments: 31,
      category: 'رياضة'
    },
    {
      id: 4,
      title: 'شركة ناشئة تطلق تطبيقاً للذكاء الاصطناعي',
      views: 1420,
      comments: 18,
      category: 'تكنولوجيا'
    }
  ];

  // الأنشطة الأخيرة
  const recentActivities = [
    {
      id: 1,
      type: 'news',
      message: 'تم نشر خبر جديد: "تطورات جديدة في تقنيات الواقع الافتراضي"',
      time: 'منذ 5 دقائق',
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      id: 2,
      type: 'comment',
      message: 'تعليق جديد على خبر "قمة دولية تناقش تحديات المناخ"',
      time: 'منذ 15 دقيقة',
      icon: MessageCircle,
      color: 'text-green-600'
    },
    {
      id: 3,
      type: 'user',
      message: 'انضم مستخدم جديد: محمد أحمد',
      time: 'منذ 30 دقيقة',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'edit',
      message: 'تم تعديل خبر: "نمو قياسي في أسواق الأسهم"',
      time: 'منذ ساعة',
      icon: CheckCircle,
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* العنوان والتاريخ */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
            لوحة المعلومات
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            مرحباً بك، أحمد محمد. إليك ملخص أنشطة الموقع اليوم
          </p>
        </div>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-4 md:mt-0">
          <Calendar className="w-4 h-4 ml-2" />
          <span>الثلاثاء، 25 سبتمبر 2025</span>
        </div>
      </div>

      {/* الإحصائيات السريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                  {stat.value}
                </p>
                <div className={`flex items-center mt-2 text-sm ${
                  stat.changeType === 'increase' 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {stat.changeType === 'increase' ? (
                    <TrendingUp className="w-4 h-4 ml-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 ml-1" />
                  )}
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* الرسوم البيانية */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* رسم بياني للزوار */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
            الزوار خلال الأسبوع
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={visitorsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="visitors" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* رسم دائري للفئات */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
            توزيع الأخبار حسب الفئة
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* الأخبار الأكثر قراءة والأنشطة الأخيرة */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* الأخبار الأكثر قراءة */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
            الأخبار الأكثر قراءة
          </h3>
          <div className="space-y-4">
            {topNews.map((news, index) => (
              <div key={news.id} className="flex items-start space-x-4 rtl:space-x-reverse p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                    {index + 1}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-tight mb-1">
                    {news.title}
                  </h4>
                  <div className="flex items-center space-x-4 rtl:space-x-reverse text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Eye className="w-3 h-3 ml-1" />
                      <span>{news.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center">
                      <MessageCircle className="w-3 h-3 ml-1" />
                      <span>{news.comments}</span>
                    </div>
                    <span className="bg-gray-100 dark:bg-gray-600 px-2 py-1 rounded text-xs">
                      {news.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* الأنشطة الأخيرة */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">
            الأنشطة الأخيرة
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 rtl:space-x-reverse">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-700`}>
                  <activity.icon className={`w-4 h-4 ${activity.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800 dark:text-gray-200 leading-tight mb-1">
                    {activity.message}
                  </p>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                    <Clock className="w-3 h-3 ml-1" />
                    <span>{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* تنبيهات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 ml-2" />
            <div>
              <h4 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                أخبار في انتظار المراجعة
              </h4>
              <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">
                3 أخبار تحتاج للمراجعة
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-center">
            <MessageCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 ml-2" />
            <div>
              <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                تعليقات جديدة
              </h4>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                5 تعليقات تحتاج للموافقة
              </p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 ml-2" />
            <div>
              <h4 className="text-sm font-medium text-green-800 dark:text-green-200">
                النظام يعمل بشكل طبيعي
              </h4>
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                جميع الخدمات متاحة
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

