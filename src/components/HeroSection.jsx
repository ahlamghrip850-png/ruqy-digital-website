import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Play } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="home" className="hero-bg min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hero-content text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              أكاديمية <span className="text-yellow-400">رقى ديجيتال</span>
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-gray-100">
              شريكك الموثوق في التميز الأكاديمي والإبداع الرقمي
            </p>
            <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-3xl mx-auto">
              نقدم خدمات متكاملة في البحث العلمي، التصميم الجرافيكي، الترجمة، العروض التقديمية، 
              السوشيال ميديا، وإنتاج الفيديوهات لطلاب الجامعات والباحثين
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button className="btn-primary text-white px-8 py-3 text-lg font-medium rounded-lg flex items-center gap-2">
                اكتشف خدماتنا
                <ArrowLeft size={20} />
              </Button>
              <Button 
                variant="outline" 
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 px-8 py-3 text-lg font-medium rounded-lg flex items-center gap-2"
              >
                <Play size={20} />
                شاهد قناتنا
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">500+</div>
                <div className="text-sm md:text-base text-gray-200">مشروع مكتمل</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">1000+</div>
                <div className="text-sm md:text-base text-gray-200">عميل راضي</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">95%</div>
                <div className="text-sm md:text-base text-gray-200">معدل الرضا</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">24/7</div>
                <div className="text-sm md:text-base text-gray-200">دعم متواصل</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

