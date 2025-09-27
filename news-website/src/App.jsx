import React from 'react';
import Header from './components/Header';
import BreakingNews from './components/BreakingNews';
import MainHighlight from './components/MainHighlight';
import NewsSection from './components/NewsSection';
import InteractiveZone from './components/InteractiveZone';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import { newsData, categories } from './lib/news_data';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* الهيدر */}
      <Header />
      
      {/* شريط الأخبار العاجلة */}
      <BreakingNews news={newsData} />
      
      {/* المحتوى الرئيسي */}
      <main>
        {/* الخبر الرئيسي */}
        <MainHighlight news={newsData} />
        
        {/* تخطيط الصفحة الرئيسية */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* المحتوى الرئيسي */}
            <div className="lg:col-span-3">
              {/* أقسام الأخبار */}
              <NewsSection news={newsData} categories={categories} />
              
              {/* المحتوى التفاعلي */}
              <InteractiveZone />
            </div>
            
            {/* الشريط الجانبي */}
            <div className="lg:col-span-1">
              <Sidebar news={newsData} />
            </div>
          </div>
        </div>
      </main>
      
      {/* الفوتر */}
      <Footer />
    </div>
  );
}

export default App;
