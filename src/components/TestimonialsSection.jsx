import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: 'د. أحمد محمد',
      position: 'أستاذ مساعد - جامعة الملك فهد',
      content: 'خدمة ممتازة في إعداد البحث العلمي. الفريق محترف جداً والنتائج فاقت توقعاتي. أنصح بشدة بالتعامل مع أكاديمية رقى ديجيتال.',
      rating: 5,
      avatar: '👨‍🏫'
    },
    {
      id: 2,
      name: 'سارة العتيبي',
      position: 'طالبة ماجستير - جامعة الملك سعود',
      content: 'ساعدوني كثيراً في كتابة رسالة الماجستير. الجودة عالية والالتزام بالمواعيد ممتاز. شكراً لكم على الدعم المستمر.',
      rating: 5,
      avatar: '👩‍🎓'
    },
    {
      id: 3,
      name: 'محمد الشهري',
      position: 'مدير تسويق - شركة الإبداع التقني',
      content: 'تصاميمهم الجرافيكية رائعة وإبداعية. عملوا على هويتنا البصرية وكانت النتيجة أكثر من رائعة. فريق محترف ومبدع.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      id: 4,
      name: 'فاطمة القحطاني',
      position: 'طالبة دكتوراه - جامعة الإمام',
      content: 'خدمة الترجمة الأكاديمية ممتازة. ترجموا لي عدة أوراق بحثية بدقة عالية واحترافية. أنصح جميع الباحثين بالتعامل معهم.',
      rating: 5,
      avatar: '👩‍🔬'
    },
    {
      id: 5,
      name: 'خالد الدوسري',
      position: 'رائد أعمال',
      content: 'أدارو حساباتنا على السوشيال ميديا بطريقة احترافية. زاد التفاعل والمتابعين بشكل ملحوظ. خدمة متميزة وأسعار معقولة.',
      rating: 5,
      avatar: '👨‍💻'
    },
    {
      id: 6,
      name: 'نورا الزهراني',
      position: 'محاضرة - الجامعة الأهلية',
      content: 'عروض البوربوينت التي صمموها لمحاضراتي كانت رائعة وجذابة. الطلاب أعجبوا كثيراً بالتصميم والمحتوى المنظم.',
      rating: 5,
      avatar: '👩‍🏫'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ماذا يقول عملاؤنا
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            شهادات حقيقية من عملائنا الكرام تعكس جودة خدماتنا والتزامنا بتحقيق رضاهم
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="w-8 h-8 text-primary/20 ml-2" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center">
                  <div className="text-3xl ml-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.position}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

