import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  BookOpen, 
  Palette, 
  Languages, 
  Presentation, 
  Share2, 
  Video, 
  FileText, 
  Users 
} from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: <BookOpen className="w-12 h-12 text-primary" />,
      title: 'البحث العلمي',
      description: 'مساعدة شاملة في إعداد الأبحاث العلمية والرسائل الأكاديمية بأعلى معايير الجودة',
      features: ['صياغة خطط البحث', 'تحليل البيانات', 'كتابة أكاديمية', 'فحص الانتحال']
    },
    {
      icon: <Palette className="w-12 h-12 text-primary" />,
      title: 'التصميم الجرافيكي',
      description: 'تصاميم إبداعية ومبتكرة للكتب التعليمية والمحافظ والمواد التسويقية',
      features: ['تصميم الكتب', 'الهوية البصرية', 'المواد التسويقية', 'التصميم التفاعلي']
    },
    {
      icon: <Languages className="w-12 h-12 text-primary" />,
      title: 'خدمات الترجمة',
      description: 'ترجمة احترافية ودقيقة للنصوص الأكاديمية والتقنية بلغات متعددة',
      features: ['ترجمة أكاديمية', 'ترجمة تقنية', 'مراجعة لغوية', 'ترجمة فورية']
    },
    {
      icon: <Presentation className="w-12 h-12 text-primary" />,
      title: 'عروض البوربوينت',
      description: 'عروض تقديمية احترافية وجذابة للمحاضرات والمؤتمرات والاجتماعات',
      features: ['تصميم الشرائح', 'الرسوم البيانية', 'التأثيرات البصرية', 'القوالب المخصصة']
    },
    {
      icon: <Share2 className="w-12 h-12 text-primary" />,
      title: 'السوشيال ميديا',
      description: 'إدارة وتصميم محتوى منصات التواصل الاجتماعي لزيادة التفاعل والوصول',
      features: ['إدارة الحسابات', 'تصميم المحتوى', 'الحملات الإعلانية', 'تحليل الأداء']
    },
    {
      icon: <Video className="w-12 h-12 text-primary" />,
      title: 'تصميم الفيديوهات',
      description: 'إنتاج فيديوهات عالية الجودة للأغراض التعليمية والتسويقية والترويجية',
      features: ['مونتاج الفيديو', 'الرسوم المتحركة', 'التعليق الصوتي', 'المؤثرات البصرية']
    },
    {
      icon: <FileText className="w-12 h-12 text-primary" />,
      title: 'المساعدة الإدارية',
      description: 'دعم إداري شامل باستخدام برامج Office لتحسين كفاءة العمل',
      features: ['تنسيق المستندات', 'تحليل البيانات', 'إعداد التقارير', 'إدخال البيانات']
    },
    {
      icon: <Users className="w-12 h-12 text-primary" />,
      title: 'الخدمات الطلابية',
      description: 'خدمات متنوعة لدعم الطلاب في رحلتهم الأكاديمية وتحقيق التفوق',
      features: ['التكاليف الجامعية', 'الاستشارات الأكاديمية', 'تلخيص المحاضرات', 'إعداد السير الذاتية']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            خدماتنا المتميزة
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            نقدم مجموعة شاملة من الخدمات الأكاديمية والرقمية المصممة خصيصاً لتلبية احتياجات 
            طلاب الجامعات والباحثين في جميع التخصصات
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="service-card bg-white border-0 shadow-lg hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                <ul className="text-xs text-gray-500 space-y-1">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full ml-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

