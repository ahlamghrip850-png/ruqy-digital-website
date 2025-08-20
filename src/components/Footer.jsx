import React from 'react';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import logoImage from '../assets/logo_ruqy_digital.png';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <img 
                src={logoImage} 
                alt="رقى ديجيتال" 
                className="h-12 w-auto filter brightness-0 invert"
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              أكاديمية رقى ديجيتال - شريكك الموثوق في التميز الأكاديمي والإبداع الرقمي. 
              نقدم خدمات متكاملة للطلاب والباحثين في جميع التخصصات.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">روابط سريعة</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-300 hover:text-white transition-colors">الرئيسية</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">من نحن</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors">الخدمات</a></li>
              <li><a href="#portfolio" className="text-gray-300 hover:text-white transition-colors">معرض الأعمال</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">اتصل بنا</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">المدونة</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">خدماتنا</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">البحث العلمي</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">التصميم الجرافيكي</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">الترجمة</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">عروض البوربوينت</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">السوشيال ميديا</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">تصميم الفيديوهات</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">تواصل معنا</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-primary ml-3" />
                <span className="text-gray-300">+966 50 123 4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-primary ml-3" />
                <span className="text-gray-300">info@ruqydigital.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-primary ml-3" />
                <span className="text-gray-300">الرياض، المملكة العربية السعودية</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="text-md font-medium mb-3">أوقات العمل</h4>
              <p className="text-gray-300 text-sm">
                السبت - الخميس: 9:00 ص - 6:00 م<br />
                الجمعة: مغلق
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 أكاديمية رقى ديجيتال. جميع الحقوق محفوظة.
            </div>
            <div className="flex items-center space-x-6 space-x-reverse">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                سياسة الخصوصية
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                شروط الخدمة
              </a>
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollToTop}
                className="text-gray-400 hover:text-white p-2"
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

