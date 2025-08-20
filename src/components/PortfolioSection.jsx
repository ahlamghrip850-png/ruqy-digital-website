import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

// Import images
import researchImage from '../assets/research_writing.jpg';
import designImage from '../assets/digital_design.jpg';
import translationImage from '../assets/translation_services.webp';
import presentationImage from '../assets/business_presentation.jpg';
import socialMediaImage from '../assets/social_media_marketing.jpg';
import videoImage from '../assets/video_production.jpg';

const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState('الكل');

  const portfolioItems = [
    {
      id: 1,
      title: 'بحث في الذكاء الاصطناعي',
      category: 'البحث العلمي',
      image: researchImage,
      description: 'بحث شامل حول تطبيقات الذكاء الاصطناعي في التعليم',
      client: 'جامعة الملك سعود'
    },
    {
      id: 2,
      title: 'هوية بصرية لشركة تقنية',
      category: 'التصميم',
      image: designImage,
      description: 'تصميم هوية بصرية متكاملة لشركة تقنية ناشئة',
      client: 'شركة تك إنوفيشن'
    },
    {
      id: 3,
      title: 'ترجمة كتاب أكاديمي',
      category: 'الترجمة',
      image: translationImage,
      description: 'ترجمة كتاب أكاديمي من الإنجليزية إلى العربية',
      client: 'دار النشر العلمي'
    },
    {
      id: 4,
      title: 'عرض تقديمي لمؤتمر دولي',
      category: 'البوربوينت',
      image: presentationImage,
      description: 'عرض تقديمي احترافي لمؤتمر التكنولوجيا الدولي',
      client: 'مؤتمر التكنولوجيا 2024'
    },
    {
      id: 5,
      title: 'حملة تسويقية رقمية',
      category: 'السوشيال ميديا',
      image: socialMediaImage,
      description: 'إدارة حملة تسويقية شاملة عبر منصات التواصل',
      client: 'معهد التدريب المهني'
    },
    {
      id: 6,
      title: 'فيديو تعريفي للجامعة',
      category: 'الفيديوهات',
      image: videoImage,
      description: 'إنتاج فيديو تعريفي احترافي للجامعة',
      client: 'الجامعة الأهلية'
    }
  ];

  const categories = ['الكل', 'البحث العلمي', 'التصميم', 'الترجمة', 'البوربوينت', 'السوشيال ميديا', 'الفيديوهات'];

  const filteredItems = activeFilter === 'الكل' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            معرض أعمالنا المميزة
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            نفخر بعرض مجموعة من أفضل أعمالنا التي تعكس جودة خدماتنا وإبداع فريقنا
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeFilter === category ? "default" : "outline"}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeFilter === category 
                  ? 'btn-primary text-white' 
                  : 'border-primary text-primary hover:bg-primary hover:text-white'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card key={item.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button variant="outline" className="bg-white text-primary border-white hover:bg-gray-100">
                    <ExternalLink className="w-4 h-4 ml-2" />
                    عرض التفاصيل
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="text-sm text-primary font-medium mb-2">
                  {item.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {item.description}
                </p>
                <div className="text-xs text-gray-500">
                  العميل: {item.client}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="btn-primary text-white px-8 py-3 rounded-lg font-medium">
            عرض جميع الأعمال
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;

