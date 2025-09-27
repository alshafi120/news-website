import React, { useState } from 'react';
import AdminHeader from './AdminHeader';
import AdminSidebar from './AdminSidebar';
import Dashboard from './Dashboard';
import NewsManagement from './NewsManagement';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // إغلاق الشريط الجانبي على الجوال بعد التنقل
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'manage-news':
        return <NewsManagement />;
      case 'add-news':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              إضافة خبر جديد
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة إضافة خبر جديد - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'pending-news':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              مراجعة الأخبار المعلقة
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة مراجعة الأخبار المعلقة - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'categories':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              إدارة التصنيفات
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة إدارة التصنيفات - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'manage-users':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              إدارة المستخدمين
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة إدارة المستخدمين - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'user-permissions':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              صلاحيات المستخدمين
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة صلاحيات المستخدمين - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'comments':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              إدارة التعليقات
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة إدارة التعليقات - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'readers-stats':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              إحصائيات القراء
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة إحصائيات القراء - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'popular-news':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              الأخبار الأكثر مشاهدة
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة الأخبار الأكثر مشاهدة - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'traffic-sources':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              مصادر الزيارات
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة مصادر الزيارات - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'site-settings':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              إعدادات الموقع العامة
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة إعدادات الموقع العامة - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'seo-settings':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              إعدادات SEO
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة إعدادات SEO - قيد التطوير
              </p>
            </div>
          </div>
        );
      case 'ads-management':
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              إدارة الإعلانات
            </h1>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <p className="text-gray-600 dark:text-gray-400">
                صفحة إدارة الإعلانات - قيد التطوير
              </p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* الهيدر */}
      <AdminHeader 
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      
      <div className="flex">
        {/* الشريط الجانبي */}
        <AdminSidebar 
          isOpen={isSidebarOpen}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
        
        {/* المحتوى الرئيسي */}
        <main className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? 'lg:mr-64' : 'lg:mr-0'
        }`}>
          <div className="pt-16">
            {renderCurrentPage()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

