import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, GraduationCap, FileText, Award } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-background.jpg";

const Index = () => {
  const features = [
    {
      icon: BookOpen,
      title: "مقالات قانونية",
      description: "25 مقالاً متخصصاً في القانون الإداري والقانون العام",
    },
    {
      icon: GraduationCap,
      title: "خبرة أكاديمية",
      description: "أستاذ جامعي بخبرة تدريس 13 مادة علمية و128 دورة تدريبية",
    },
    {
      icon: FileText,
      title: "أبحاث منشورة",
      description: "31 بحثاً منشوراً في مجلات دولية ومحلية و6 كتب مطبوعة",
    },
    {
      icon: Award,
      title: "استشارات قانونية",
      description: "مستشار تحكيم دولي وخبير قضائي معتمد منذ 2008",
    },
  ];

  const recentPosts = [
    {
      title: "القانون الإداري والرقابة على القرارات الإدارية",
      excerpt: "دراسة معمقة حول آليات الرقابة القضائية على القرارات الإدارية في النظام القانوني العراقي...",
      date: "15 مارس 2024",
    },
    {
      title: "مبادئ القانون الدستوري والحريات العامة",
      excerpt: "تحليل شامل للحريات العامة وضماناتها في ظل الدستور العراقي...",
      date: "10 مارس 2024",
    },
    {
      title: "العقود الإدارية في القانون العراقي",
      excerpt: "استعراض للأحكام القانونية للعقود الإدارية ومعايير تمييزها عن العقود المدنية...",
      date: "5 مارس 2024",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.3)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/50 to-primary/80 z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              بروفيسور د. وليد حسن حميد الزيادي
            </h1>
            <p className="text-2xl md:text-3xl mb-4 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100 text-accent font-semibold">
              دكتوراه في القانون الإداري
            </p>
            <p className="text-lg md:text-xl mb-8 opacity-90 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
              أستاذ جامعي ومستشار دولي - جامعة القادسية / كلية القانون
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-7 duration-700 delay-300">
              <Link to="/blog">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 font-bold">
                  تصفح المدونة
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 font-bold bg-transparent text-white border-white hover:bg-white hover:text-primary">
                  تواصل معي
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">مجالات التخصص</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center shadow-elegant">
                    <feature.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-primary">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-primary">أحدث المقالات</h2>
            <Link to="/blog">
              <Button variant="outline" className="font-semibold">
                عرض الكل
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((post, index) => (
              <Card key={index} className="hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <p className="text-sm text-accent font-semibold mb-2">{post.date}</p>
                  <h3 className="text-xl font-bold mb-3 text-primary">{post.title}</h3>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <Link to="/blog">
                    <Button variant="ghost" className="font-semibold text-primary hover:text-primary-glow">
                      اقرأ المزيد ←
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">هل لديك استفسار قانوني؟</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            أهلاً بك للتواصل معي للاستشارات القانونية أو الاستفسارات الأكاديمية
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 font-bold">
              تواصل الآن
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
