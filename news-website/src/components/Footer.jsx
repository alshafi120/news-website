import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Send, Heart } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    about: [
      { name: 'من نحن', href: '#' },
      { name: 'فريق العمل', href: '#' },
      { name: 'رؤيتنا ورسالتنا', href: '#' },
      { name: 'تاريخنا', href: '#' }
    ],
    services: [
      { name: 'الأخبار العاجلة', href: '#' },
      { name: 'التقارير الخاصة', href: '#' },
      { name: 'البودكاست', href: '#' },
      { name: 'الفيديوهات', href: '#' }
    ],
    support: [
      { name: 'اتصل بنا', href: '#' },
      { name: 'الدعم الفني', href: '#' },
      { name: 'الأسئلة الشائعة', href: '#' },
      { name: 'تقرير مشكلة', href: '#' }
    ],
    legal: [
      { name: 'سياسة الخصوصية', href: '#' },
      { name: 'شروط الاستخدام', href: '#' },
      { name: 'سياسة الكوكيز', href: '#' },
      { name: 'إخلاء المسؤولية', href: '#' }
    ]
  };

  const socialLinks = [
    { name: 'فيسبوك', icon: Facebook, href: '#', color: 'hover:text-blue-500' },
    { name: 'تويتر', icon: Twitter, href: '#', color: 'hover:text-sky-400' },
    { name: 'إنستغرام', icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { name: 'يوتيوب', icon: Youtube, href: '#', color: 'hover:text-red-500' }
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-white transition-colors duration-300">
      {/* القسم الرئيسي */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* معلومات الموقع */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                📰 موقع الأخبار
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                مصدرك الموثوق للأخبار المحلية والعالمية. نقدم لك آخر المستجدات بمصداقية وشفافية عالية.
              </p>
            </div>

            {/* معلومات الاتصال */}
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Phone className="w-4 h-4 ml-2 text-blue-400" />
                <span className="text-sm">+966 11 123 4567</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="w-4 h-4 ml-2 text-blue-400" />
                <span className="text-sm">info@newswebsite.com</span>
              </div>
              <div className="flex items-center text-gray-300">
                <MapPin className="w-4 h-4 ml-2 text-blue-400" />
                <span className="text-sm">الرياض، المملكة العربية السعودية</span>
              </div>
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">من نحن</h4>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">خدماتنا</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">الدعم</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* النشرة البريدية */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-xl font-semibold mb-2 text-blue-400">
                اشترك في النشرة البريدية
              </h4>
              <p className="text-gray-300 text-sm">
                احصل على آخر الأخبار والتحديثات مباشرة في بريدك الإلكتروني
              </p>
            </div>

            <div>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="أدخل بريدك الإلكتروني"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center"
                >
                  <Send className="w-4 h-4 ml-2" />
                  اشتراك
                </button>
              </form>
              
              {isSubscribed && (
                <p className="text-green-400 text-sm mt-2 flex items-center">
                  <Heart className="w-4 h-4 ml-1" />
                  تم الاشتراك بنجاح!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* وسائل التواصل الاجتماعي */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h4 className="text-lg font-semibold mb-3 text-blue-400">تابعنا على</h4>
              <div className="flex space-x-4 rtl:space-x-reverse">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className={`bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-all duration-200 ${social.color} group`}
                      aria-label={social.name}
                    >
                      <IconComponent className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* إحصائيات سريعة */}
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-400">250K+</div>
                <div className="text-xs text-gray-400">متابع</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">1.2M+</div>
                <div className="text-xs text-gray-400">زائر شهرياً</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">5K+</div>
                <div className="text-xs text-gray-400">خبر منشور</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* الفوتر السفلي */}
      <div className="bg-gray-950 dark:bg-gray-900 py-6 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>
                © 2025 موقع الأخبار. جميع الحقوق محفوظة.
                <span className="mx-2">|</span>
                صُنع بـ <Heart className="w-4 h-4 inline text-red-500" /> في المملكة العربية السعودية
              </p>
            </div>

            <div className="flex space-x-4 rtl:space-x-reverse">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

