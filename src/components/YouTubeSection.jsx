import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Youtube, Bell, Users } from 'lucide-react';

const YouTubeSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            قناتنا على اليوتيوب
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            تابع قناة "رقى ديجيتال" على اليوتيوب للحصول على نصائح وإرشادات مفيدة 
            في البحث العلمي والتصميم والخدمات الأكاديمية
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Video Player */}
          <div className="relative">
            <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary to-secondary">
                <div className="text-center text-white">
                  <Youtube className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">أحدث فيديوهاتنا</h3>
                  <p className="text-gray-200 mb-4">نصائح للبحث العلمي الناجح</p>
                  <Button className="bg-white text-primary hover:bg-gray-100 flex items-center gap-2 mx-auto">
                    <Play className="w-4 h-4" />
                    مشاهدة الفيديو
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Channel Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                قناة رقى ديجيتال التعليمية
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                نقدم في قناتنا محتوى تعليمي متميز يغطي جميع جوانب البحث العلمي والتصميم 
                والخدمات الأكاديمية. ستجد فيديوهات تعليمية، نصائح عملية، وإرشادات مفصلة 
                لمساعدتك في تحقيق أهدافك الأكاديمية والمهنية.
              </p>
            </div>

            {/* Channel Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-red-50 border-red-200">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-red-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-red-600">10K+</div>
                  <div className="text-sm text-red-700">مشترك</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4 text-center">
                  <Play className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-600">50+</div>
                  <div className="text-sm text-blue-700">فيديو تعليمي</div>
                </CardContent>
              </Card>
            </div>

            {/* Video Topics */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                مواضيع قناتنا:
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full ml-3"></span>
                  كيفية كتابة البحث العلمي
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full ml-3"></span>
                  أساسيات التصميم الجرافيكي
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full ml-3"></span>
                  نصائح للعروض التقديمية
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full ml-3"></span>
                  استراتيجيات السوشيال ميديا
                </li>
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 flex-1">
                <Youtube className="w-4 h-4" />
                زيارة القناة
              </Button>
              <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 flex items-center gap-2 flex-1">
                <Bell className="w-4 h-4" />
                اشترك الآن
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;

