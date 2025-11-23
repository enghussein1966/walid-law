import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, Share2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import CommentSection from "@/components/CommentSection";

const blogPosts = {
  "1": {
    title: "القانون الدولي الإنساني في النزاعات المسلحة",
    category: "القانون الدولي",
    date: "15 مارس 2024",
    readTime: "8 دقائق",
    content: {
      intro: "يُعد القانون الدولي الإنساني أحد أهم فروع القانون الدولي العام، حيث يهدف إلى حماية الأشخاص الذين لا يشاركون أو توقفوا عن المشاركة في الأعمال العدائية، وتقييد وسائل وأساليب الحرب.",
      sections: [
        {
          title: "تعريف القانون الدولي الإنساني",
          text: "القانون الدولي الإنساني هو مجموعة القواعد القانونية التي تهدف لأسباب إنسانية إلى الحد من آثار النزاعات المسلحة. ويحمي الأشخاص الذين لا يشاركون في القتال أو الذين كفوا عن المشاركة فيه، كما يقيد وسائل وأساليب الحرب."
        },
        {
          title: "المبادئ الأساسية",
          list: [
            "مبدأ التمييز بين المدنيين والمقاتلين",
            "حظر الهجمات العشوائية",
            "مبدأ التناسب في استخدام القوة",
            "حماية الأعيان المدنية",
            "حظر التسبب في معاناة لا مبرر لها"
          ]
        },
        {
          title: "المصادر القانونية",
          text: "تستمد قواعد القانون الدولي الإنساني شرعيتها من عدة مصادر أهمها اتفاقيات جنيف الأربع لعام 1949 وبروتوكولاتها الإضافية، بالإضافة إلى القواعد العرفية التي تطورت عبر الممارسات الدولية."
        },
        {
          title: "التطبيق في العصر الحديث",
          text: "يواجه تطبيق القانون الدولي الإنساني تحديات كبيرة في النزاعات المعاصرة، خاصة مع ظهور أشكال جديدة من الحروب والجماعات المسلحة غير الحكومية. وتبرز أهمية تعزيز آليات الرقابة والمساءلة لضمان احترام هذه القواعد."
        },
        {
          title: "الخلاصة",
          text: "يبقى القانون الدولي الإنساني ركيزة أساسية في حماية الإنسانية في أوقات النزاعات المسلحة، ويتطلب من المجتمع الدولي العمل المستمر على تطويره وتعزيز آليات تطبيقه لضمان حماية أفضل للمدنيين والأعيان المدنية."
        }
      ]
    }
  },
  "2": {
    title: "مبادئ السيادة في القانون الدولي",
    category: "القانون الدولي",
    date: "10 مارس 2024",
    readTime: "10 دقائق",
    content: {
      intro: "تحليل شامل لمفهوم السيادة وتطوره في ظل التحديات المعاصرة، وكيف تؤثر العولمة والمنظمات الدولية على مفهوم السيادة الوطنية.",
      sections: [
        {
          title: "مفهوم السيادة",
          text: "السيادة هي السلطة العليا للدولة في إقليمها، والتي لا تخضع لأي سلطة أخرى. وهي تشمل السيادة الداخلية والخارجية."
        }
      ]
    }
  }
};

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = id ? blogPosts[id as keyof typeof blogPosts] : blogPosts["1"];

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col" dir="rtl">
        <Header />
        <main className="flex-1 pt-24 pb-16 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary mb-4">المقال غير موجود</h1>
            <Link to="/blog">
              <Button>العودة للمدونة</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Header />

      <main className="flex-1 pt-24 pb-16">
        <article className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center text-primary hover:text-primary-glow transition-colors font-semibold"
            >
              <ArrowRight className="w-4 h-4 ml-2" />
              العودة للمدونة
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-8">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-accent text-accent-foreground text-sm font-bold rounded-full">
                {post.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{post.readTime} قراءة</span>
              </div>
              <Button variant="ghost" size="sm" className="mr-auto">
                <Share2 className="w-4 h-4 ml-2" />
                مشاركة
              </Button>
            </div>
          </header>

          {/* Article Content */}
          <Card className="shadow-elegant mb-12">
            <CardContent className="p-8 md:p-12">
              <p className="text-xl leading-relaxed text-foreground mb-6">
                {post.content.intro}
              </p>

              {post.content.sections.map((section, index) => (
                <div key={index} className="mb-8">
                  <h2 className="text-2xl font-bold text-primary mb-4">
                    {section.title}
                  </h2>
                  {section.text && (
                    <p className="text-foreground leading-relaxed mb-6">
                      {section.text}
                    </p>
                  )}
                  {section.list && (
                    <ul className="list-disc list-inside space-y-2 text-foreground mb-6">
                      {section.list.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Author Box */}
          <Card className="shadow-elegant mb-12">
            <CardContent className="p-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-3xl font-bold">
                  وح
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    د. وليد حسن حميد الزيدة
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    دكتوراه في القانون الدولي، متخصص في القانون الدولي الإنساني
                    والعلاقات الدولية. أستاذ جامعي وباحث في مجال القانون الدولي العام.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Comments Section */}
          <CommentSection contentType="post" contentId={id || "1"} />

          {/* Related Posts */}
          <section className="mt-12">
            <h2 className="text-3xl font-bold mb-6 text-primary">مقالات ذات صلة</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  id: 3,
                  title: "حقوق الإنسان في المواثيق الدولية",
                  excerpt: "استعراض للضمانات القانونية لحقوق الإنسان في الاتفاقيات الدولية",
                  category: "حقوق الإنسان",
                },
                {
                  id: 4,
                  title: "دور المحاكم الدولية في تطبيق العدالة",
                  excerpt: "بحث في دور المحاكم الدولية وأهميتها في تحقيق العدالة الدولية",
                  category: "القضاء الدولي",
                },
              ].map((relatedPost) => (
                <Link key={relatedPost.id} to={`/blog/${relatedPost.id}`}>
                  <Card className="hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 h-full">
                    <CardContent className="p-6">
                      <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-3">
                        {relatedPost.category}
                      </span>
                      <h3 className="text-xl font-bold mb-2 text-primary">
                        {relatedPost.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">{relatedPost.excerpt}</p>
                      <Button variant="ghost" className="font-semibold text-primary p-0">
                        اقرأ المزيد
                        <ArrowRight className="w-4 h-4 mr-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
