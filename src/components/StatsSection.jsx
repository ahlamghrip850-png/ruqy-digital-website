import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Users, Award, Clock } from 'lucide-react';

const StatsSection = () => {
  const stats = [
    {
      icon: <TrendingUp className="w-8 h-8 text-white" />,
      number: '500+',
      label: 'مشروع مكتمل',
      description: 'مشاريع أكاديمية وإبداعية منجزة بنجاح',
      color: 'bg-blue-500'
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      number: '1000+',
      label: 'عميل راضي',
      description: 'طلاب وباحثون حققوا أهدافهم معنا',
      color: 'bg-purple-500'
    },
    {
      icon: <Award className="w-8 h-8 text-white" />,
      number: '95%',
      label: 'معدل الرضا',
      description: 'نسبة رضا عالية من عملائنا الكرام',
      color: 'bg-yellow-500'
    },
    {
      icon: <Clock className="w-8 h-8 text-white" />,
      number: '24/7',
      label: 'دعم متواصل',
      description: 'خدمة عملاء متاحة على مدار الساعة',
      color: 'bg-green-500'
    }
  ];

  return (
    <section className="py-20 gradient-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            أرقامنا تتحدث
          </h2>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            إنجازاتنا وأرقامنا تعكس التزامنا بتقديم أفضل الخدمات وتحقيق رضا عملائنا
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
              <CardContent className="p-6">
                <div className={`${stat.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-yellow-400 mb-2">
                  {stat.label}
                </div>
                <p className="text-gray-200 text-sm">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

