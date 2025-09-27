import React, { useState } from 'react';
import { 
  Home, 
  FileText, 
  Plus, 
  Edit, 
  Eye, 
  Folder, 
  Users, 
  MessageCircle, 
  BarChart3, 
  Settings, 
  ChevronDown, 
  ChevronRight,
  TrendingUp,
  DollarSign,
  Trophy,
  Cpu,
  Palette
} from 'lucide-react';

const AdminSidebar = ({ isOpen, currentPage, onPageChange }) => {
  const [expandedMenus, setExpandedMenus] = useState(['news']);

  const toggleMenu = (menuId) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
  };

  const menuItems = [
    {
      id: 'dashboard',
      title: 'لوحة المعلومات',
      icon: Home,
      page: 'dashboard'
    },
    {
      id: 'news',
      title: 'إدارة الأخبار',
      icon: FileText,
      expandable: true,
      children: [
        { id: 'add-news', title: 'إضافة خبر جديد', icon: Plus, page: 'add-news' },
        { id: 'manage-news', title: 'تعديل/حذف الأخبار', icon: Edit, page: 'manage-news' },
        { id: 'pending-news', title: 'مراجعة الأخبار المعلقة', icon: Eye, page: 'pending-news' }
      ]
    },
    {
      id: 'categories',
      title: 'التصنيفات',
      icon: Folder,
      page: 'categories'
    },
    {
      id: 'users',
      title: 'المستخدمون',
      icon: Users,
      expandable: true,
      children: [
        { id: 'manage-users', title: 'إدارة المحررين والكتاب', icon: Users, page: 'manage-users' },
        { id: 'user-permissions', title: 'صلاحيات المستخدمين', icon: Settings, page: 'user-permissions' }
      ]
    },
    {
      id: 'comments',
      title: 'التعليقات',
      icon: MessageCircle,
      page: 'comments'
    },
    {
      id: 'analytics',
      title: 'الإحصائيات',
      icon: BarChart3,
      expandable: true,
      children: [
        { id: 'readers-stats', title: 'عدد القراء', icon: Users, page: 'readers-stats' },
        { id: 'popular-news', title: 'الأخبار الأكثر مشاهدة', icon: TrendingUp, page: 'popular-news' },
        { id: 'traffic-sources', title: 'مصادر الزيارات', icon: BarChart3, page: 'traffic-sources' }
      ]
    },
    {
      id: 'settings',
      title: 'الإعدادات',
      icon: Settings,
      expandable: true,
      children: [
        { id: 'site-settings', title: 'إعدادات الموقع العامة', icon: Settings, page: 'site-settings' },
        { id: 'seo-settings', title: 'إعدادات SEO', icon: TrendingUp, page: 'seo-settings' },
        { id: 'ads-management', title: 'إدارة الإعلانات', icon: DollarSign, page: 'ads-management' }
      ]
    }
  ];

  const renderMenuItem = (item, level = 0) => {
    const isExpanded = expandedMenus.includes(item.id);
    const isActive = currentPage === item.page;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleMenu(item.id);
            } else {
              onPageChange(item.page);
            }
          }}
          className={`w-full flex items-center justify-between px-4 py-3 text-right transition-all duration-200 ${
            level > 0 ? 'pr-8' : ''
          } ${
            isActive
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <div className="flex items-center">
            <item.icon className={`w-5 h-5 ml-3 ${isActive ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`} />
            <span className="font-medium">{item.title}</span>
          </div>
          
          {hasChildren && (
            <div className="transition-transform duration-200">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </div>
          )}
        </button>

        {hasChildren && isExpanded && (
          <div className="bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
            {item.children.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Overlay للجوال */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => onPageChange(currentPage)}
        />
      )}

      {/* الشريط الجانبي */}
      <aside className={`fixed top-0 right-0 h-full bg-white dark:bg-gray-800 shadow-lg border-l border-gray-200 dark:border-gray-700 transition-all duration-300 z-50 ${
        isOpen ? 'w-64' : 'w-0 lg:w-64'
      } overflow-hidden`}>
        
        {/* رأس الشريط الجانبي */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center ml-3">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">
                إدارة الموقع
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                لوحة التحكم
              </p>
            </div>
          </div>
        </div>

        {/* قائمة التنقل */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="space-y-1">
            {menuItems.map(item => renderMenuItem(item))}
          </div>
        </nav>

        {/* إحصائيات سريعة */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4 transition-colors duration-300">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3">
              إحصائيات اليوم
            </h3>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600 dark:text-gray-400">الأخبار المنشورة</span>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">12</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600 dark:text-gray-400">التعليقات الجديدة</span>
                <span className="text-sm font-bold text-green-600 dark:text-green-400">8</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600 dark:text-gray-400">الزوار الحاليين</span>
                <span className="text-sm font-bold text-purple-600 dark:text-purple-400">245</span>
              </div>
            </div>
          </div>
        </div>

        {/* معلومات المستخدم */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center ml-3">
              <Users className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                أحمد محمد
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                مدير الموقع
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;

