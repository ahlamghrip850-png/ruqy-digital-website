import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 gradient-bg relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 border-2 border-white rotate-45"></div>
        <div className="absolute bottom-20 left-32 w-12 h-12 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-32 right-10 w-24 h-24 border-2 border-white rotate-12"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            ابدأ مشروعك معنا اليوم
          </h2>
          <p className="text-xl md:text-2xl mb-4 text-gray-100">
            حوّل أفكارك إلى واقع مع فريق الخبراء في أكاديمية رقى ديجيتال
          </p>
          <p className="text-lg mb-12 text-gray-200 max-w-3xl mx-auto">
            احصل على استشارة مجانية واكتشف كيف يمكننا مساعدتك في تحقيق أهدافك الأكاديمية والمهنية. 
            فريقنا جاهز لتقديم أفضل الحلول المخصصة لاحتياجاتك
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button className="btn-secondary text-white px-8 py-4 text-lg font-medium rounded-lg flex items-center gap-3 shadow-lg">
              <MessageCircle className="w-5 h-5" />
              احصل على استشارة مجانية
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              className="bg-white/10 border-white/30 text-white hover:bg-white/20 px-8 py-4 text-lg font-medium rounded-lg flex items-center gap-3"
            >
              <Phone className="w-5 h-5" />
              اتصل بنا الآن
            </Button>
          </div>

          {/* Contact Methods */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">واتساب</h3>
              <p className="text-gray-200">تواصل معنا عبر الواتساب للحصول على رد سريع</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">اتصال مباشر</h3>
              <p className="text-gray-200">اتصل بنا مباشرة للحصول على استشارة فورية</p>
            </div>
            <div className="text-center">
              <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowLeft className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">نموذج التواصل</h3>
              <p className="text-gray-200">املأ نموذج التواصل وسنرد عليك خلال 24 ساعة</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

