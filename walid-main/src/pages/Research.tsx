import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink, Download } from "lucide-react";

const Research = () => {
  const publications = [
    {
      title: "القانون الدولي الإنساني ومبادئ حماية المدنيين",
      journal: "مجلة الدراسات القانونية الدولية",
      year: "2024",
      abstract: "بحث شامل حول تطبيق قواعد القانون الدولي الإنساني في حماية المدنيين خلال النزاعات المسلحة، مع دراسة حالات معاصرة وتحليل للتحديات القانونية.",
      type: "بحث محكم",
    },
    {
      title: "السيادة الوطنية في ظل العولمة",
      journal: "المجلة العربية للقانون الدولي",
      year: "2023",
      abstract: "دراسة تحليلية لتأثير العولمة والمنظمات الدولية على مفهوم السيادة الوطنية، مع تقييم للتوازن بين السيادة والتعاون الدولي.",
      type: "بحث محكم",
    },
    {
      title: "آليات حماية حقوق الإنسان في القانون الدولي",
      journal: "مجلة حقوق الإنسان الدولية",
      year: "2023",
      abstract: "استعراض شامل لآليات الحماية الدولية لحقوق الإنسان، بما في ذلك دور المحاكم الدولية والإقليمية والآليات الأممية.",
      type: "بحث محكم",
    },
    {
      title: "دور المحكمة الجنائية الدولية في مكافحة الإفلات من العقاب",
      journal: "مجلة القانون الجنائي الدولي",
      year: "2022",
      abstract: "تحليل لدور المحكمة الجنائية الدولية في ملاحقة مرتكبي الجرائم الدولية، مع دراسة للتحديات التي تواجه عملها.",
      type: "بحث محكم",
    },
    {
      title: "التدخل الإنساني بين الشرعية والمشروعية",
      journal: "مجلة الدراسات الدولية",
      year: "2022",
      abstract: "بحث في الأساس القانوني للتدخل الإنساني وحدوده في القانون الدولي، مع تحليل للممارسات الدولية المعاصرة.",
      type: "بحث محكم",
    },
    {
      title: "اللاجئون في القانون الدولي: الحماية والتحديات",
      journal: "مجلة الهجرة واللجوء",
      year: "2021",
      abstract: "دراسة قانونية للإطار الدولي لحماية اللاجئين، مع التركيز على التحديات الراهنة في تطبيق اتفاقية جنيف.",
      type: "بحث محكم",
    },
  ];

  const books = [
    {
      title: "مبادئ القانون الدولي الإنساني",
      publisher: "دار النشر القانونية",
      year: "2023",
      description: "كتاب شامل يتناول مبادئ وقواعد القانون الدولي الإنساني مع التطبيقات العملية.",
    },
    {
      title: "القانون الدولي العام: دراسة معاصرة",
      publisher: "مكتبة القانون الدولي",
      year: "2021",
      description: "دراسة معمقة للقانون الدولي العام وتطبيقاته في العلاقات الدولية المعاصرة.",
    },
  ];

  const conferences = [
    {
      title: "المؤتمر الدولي للقانون الإنساني",
      location: "جنيف، سويسرا",
      year: "2024",
      role: "متحدث رئيسي",
    },
    {
      title: "ندوة حقوق الإنسان في الشرق الأوسط",
      location: "القاهرة، مصر",
      year: "2023",
      role: "مشارك",
    },
    {
      title: "مؤتمر القانون الدولي العربي",
      location: "بيروت، لبنان",
      year: "2023",
      role: "رئيس جلسة",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Header />

      <main className="flex-1 pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-bold mb-6 text-center">الأبحاث والمنشورات</h1>
            <p className="text-xl text-center max-w-3xl mx-auto opacity-90">
              أبحاث علمية محكمة وكتب متخصصة في القانون الدولي
            </p>
          </div>
        </section>

        {/* Published Research */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-8 text-primary text-center">الأبحاث المنشورة</h2>
            <div className="max-w-5xl mx-auto space-y-6">
              {publications.map((pub, index) => (
                <Card key={index} className="hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-elegant">
                        <FileText className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full">
                            {pub.type}
                          </span>
                          <span className="text-sm text-muted-foreground">{pub.year}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-primary">{pub.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3 font-semibold">{pub.journal}</p>
                        <p className="text-foreground mb-4">{pub.abstract}</p>
                        <div className="flex flex-wrap gap-2">
                          <Button variant="outline" size="sm" className="font-semibold">
                            <ExternalLink className="w-4 h-4 ml-2" />
                            عرض البحث
                          </Button>
                          <Button variant="ghost" size="sm" className="font-semibold">
                            <Download className="w-4 h-4 ml-2" />
                            تحميل PDF
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Books */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-8 text-primary text-center">الكتب المؤلفة</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {books.map((book, index) => (
                <Card key={index} className="hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-primary">{book.title}</h3>
                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold">الناشر:</span> {book.publisher}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold">سنة النشر:</span> {book.year}
                      </p>
                    </div>
                    <p className="text-foreground mb-4">{book.description}</p>
                    <Button variant="outline" className="w-full font-semibold">
                      <ExternalLink className="w-4 h-4 ml-2" />
                      معلومات أكثر
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Conferences */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-8 text-primary text-center">المؤتمرات والندوات</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              {conferences.map((conf, index) => (
                <Card key={index} className="hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-primary mb-2">{conf.title}</h3>
                        <p className="text-sm text-muted-foreground">{conf.location}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-accent">{conf.year}</span>
                        <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                          {conf.role}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Research;
