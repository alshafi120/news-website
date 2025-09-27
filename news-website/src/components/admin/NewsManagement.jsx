import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Calendar, 
  User, 
  Tag,
  MoreVertical,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const NewsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedNews, setSelectedNews] = useState([]);

  // بيانات الأخبار (محاكاة)
  const newsData = [
    {
      id: 1,
      title: 'قمة دولية تناقش تحديات المناخ في المنطقة',
      category: 'سياسة',
      author: 'أحمد محمد',
      status: 'published',
      publishDate: '2025-09-25',
      views: 2450,
      comments: 23,
      featured: true
    },
    {
      id: 2,
      title: 'نمو قياسي في أسواق الأسهم المحلية بعد إعلان حزمة تحفيز اقتصادية',
      category: 'اقتصاد',
      author: 'سارة أحمد',
      status: 'published',
      publishDate: '2025-09-25',
      views: 1890,
      comments: 15,
      featured: false
    },
    {
      id: 3,
      title: 'فريق كرة القدم يحقق فوزاً مهماً في المباراة النهائية للدوري',
      category: 'رياضة',
      author: 'محمد علي',
      status: 'published',
      publishDate: '2025-09-25',
      views: 1650,
      comments: 31,
      featured: false
    },
    {
      id: 4,
      title: 'شركة ناشئة تطلق تطبيقاً جديداً للذكاء الاصطناعي يغير مفهوم التعليم',
      category: 'تكنولوجيا',
      author: 'فاطمة حسن',
      status: 'draft',
      publishDate: null,
      views: 0,
      comments: 0,
      featured: false
    },
    {
      id: 5,
      title: 'مهرجان ثقافي دولي ينطلق في العاصمة بمشاركة فنانين عالميين',
      category: 'منوعات',
      author: 'خالد يوسف',
      status: 'pending',
      publishDate: null,
      views: 0,
      comments: 0,
      featured: false
    }
  ];

  const categories = ['all', 'سياسة', 'اقتصاد', 'رياضة', 'تكنولوجيا', 'منوعات'];
  const statuses = ['all', 'published', 'draft', 'pending'];

  const getStatusBadge = (status) => {
    const statusConfig = {
      published: { label: 'منشور', color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
      draft: { label: 'مسودة', color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300' },
      pending: { label: 'قيد المراجعة', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' }
    };

    const config = statusConfig[status] || statusConfig.draft;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'published':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'draft':
        return <XCircle className="w-4 h-4 text-gray-600" />;
      default:
        return null;
    }
  };

  const filteredNews = newsData.filter(news => {
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         news.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || news.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || news.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleSelectNews = (newsId) => {
    setSelectedNews(prev => 
      prev.includes(newsId) 
        ? prev.filter(id => id !== newsId)
        : [...prev, newsId]
    );
  };

  const handleSelectAll = () => {
    if (selectedNews.length === filteredNews.length) {
      setSelectedNews([]);
    } else {
      setSelectedNews(filteredNews.map(news => news.id));
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* العنوان والإجراءات */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
            إدارة الأخبار
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            إدارة وتحرير جميع الأخبار المنشورة على الموقع
          </p>
        </div>
        
        <Button className="bg-blue-600 hover:bg-blue-700 text-white mt-4 md:mt-0">
          <Plus className="w-4 h-4 ml-2" />
          إضافة خبر جديد
        </Button>
      </div>

      {/* شريط البحث والفلاتر */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-300">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* البحث */}
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="البحث في الأخبار..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-10 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            />
          </div>

          {/* فلتر الفئة */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          >
            <option value="all">جميع الفئات</option>
            {categories.slice(1).map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          {/* فلتر الحالة */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          >
            <option value="all">جميع الحالات</option>
            <option value="published">منشور</option>
            <option value="draft">مسودة</option>
            <option value="pending">قيد المراجعة</option>
          </select>

          {/* إجراءات مجمعة */}
          {selectedNews.length > 0 && (
            <div className="flex space-x-2 rtl:space-x-reverse">
              <Button variant="outline" size="sm">
                نشر ({selectedNews.length})
              </Button>
              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* جدول الأخبار */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors duration-300">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <tr>
                <th className="px-6 py-3 text-right">
                  <input
                    type="checkbox"
                    checked={selectedNews.length === filteredNews.length && filteredNews.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  العنوان
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  الكاتب
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  الفئة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  الحالة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  الإحصائيات
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  التاريخ
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredNews.map((news) => (
                <tr key={news.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedNews.includes(news.id)}
                      onChange={() => handleSelectNews(news.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-start">
                      <div className="flex-1">
                        <div className="flex items-center">
                          <h3 className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-tight">
                            {news.title}
                          </h3>
                          {news.featured && (
                            <span className="mr-2 px-2 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs rounded-full">
                              مميز
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 ml-2" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {news.author}
                      </span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <Tag className="w-4 h-4 text-gray-400 ml-2" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {news.category}
                      </span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {getStatusIcon(news.status)}
                      <div className="mr-2">
                        {getStatusBadge(news.status)}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center mb-1">
                        <Eye className="w-3 h-3 ml-1" />
                        <span>{news.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center">
                        <MessageCircle className="w-3 h-3 ml-1" />
                        <span>{news.comments}</span>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <Calendar className="w-4 h-4 ml-2" />
                      <span>
                        {news.publishDate 
                          ? new Date(news.publishDate).toLocaleDateString('ar-SA')
                          : 'غير منشور'
                        }
                      </span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <Button variant="ghost" size="sm" className="p-1">
                        <Eye className="w-4 h-4 text-blue-600" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-1">
                        <Edit className="w-4 h-4 text-green-600" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-1">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-1">
                        <MoreVertical className="w-4 h-4 text-gray-600" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-gray-50 dark:bg-gray-700 px-6 py-3 border-t border-gray-200 dark:border-gray-600">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              عرض {filteredNews.length} من أصل {newsData.length} خبر
            </div>
            <div className="flex space-x-2 rtl:space-x-reverse">
              <Button variant="outline" size="sm" disabled>
                السابق
              </Button>
              <Button variant="outline" size="sm" className="bg-blue-600 text-white">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                التالي
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsManagement;

