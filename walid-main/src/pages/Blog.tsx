import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, ArrowLeft, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");

  const posts = [
    {
      id: 1,
      title: "القانون العام: أسسه ونطاق تطبيقه",
      excerpt:
        "تحليل متخصص للبنية القانونية للقانون العام وكيفية تأثيره على تنظيم السلطات العامة وضبط العلاقة بينها وبين الأفراد.",
      date: "15 مارس 2024",
      readTime: "8 دقائق",
      category: "القانون العام",
    },
    {
      id: 2,
      title: "مبدأ الفصل بين السلطات في القانون العام",
      excerpt:
        "دراسة معمقة حول كيفية تطبيق مبدأ الفصل بين السلطات وأثره على استقرار النظام الدستوري.",
      date: "10 مارس 2024",
      readTime: "10 دقائق",
      category: "القانون العام",
    },
    {
      id: 3,
      title: "القانون الإداري: الطبيعة والاختصاص",
      excerpt:
        "بحث شامل حول طبيعة القانون الإداري ونطاقه، ودور القضاء الإداري في حماية حقوق الأفراد تجاه الإدارة.",
      date: "5 مارس 2024",
      readTime: "7 دقائق",
      category: "القانون الإداري",
    },
    {
      id: 4,
      title: "المسؤولية الإدارية: شروطها وتطبيقاتها القضائية",
      excerpt:
        "تحليل لمسؤولية الإدارة عن أعمالها غير المشروعة مع دراسة لأبرز تطبيقات القضاء الإداري.",
      date: "1 مارس 2024",
      readTime: "9 دقائق",
      category: "القانون الإداري",
    },
  ];

  const categories = ["الكل", "القانون العام", "القانون الإداري"];

  const filteredPosts = useMemo(() => {
    let filtered = posts;

    if (selectedCategory !== "الكل") {
      filtered = filtered.filter((post) => post.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Header />

      <main className="flex-1 pt-24">
        <section className="bg-gradient-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-bold mb-6 text-center">المدونة القانونية</h1>
            <p className="text-xl text-center max-w-3xl mx-auto opacity-90">
              مقالات وأبحاث في القانون العام والقانون الإداري
            </p>
          </div>
        </section>

        <section className="py-8 bg-muted sticky top-20 z-40 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto mb-6">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="text"
                  placeholder="ابحث في المقالات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10 py-6 text-lg"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === selectedCategory ? "default" : "outline"}
                  className="font-semibold"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground">
                  لا توجد مقالات مطابقة لبحثك
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {filteredPosts.map((post) => (
                  <Card
                    key={post.id}
                    className="hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    <CardContent className="p-6 flex flex-col flex-1">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full">
                          {post.category}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold mb-3 text-primary line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-muted-foreground mb-4 flex-1 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      <Link to={`/blog/${post.id}`} className="w-full">
                        <Button
                          variant="ghost"
                          className="font-semibold text-primary hover:text-primary-glow group w-full"
                        >
                          اقرأ المزيد
                          <ArrowLeft className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <Card className="max-w-2xl mx-auto shadow-elegant">
              <CardContent className="p-8 text-center">
                <h2 className="text-3xl font-bold mb-4 text-primary">
                  اشترك في النشرة البريدية
                </h2>
                <p className="text-muted-foreground mb-6">
                  آخر المقالات في القانون العام والقانون الإداري تصلك مباشرة
                </p>

                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="البريد الإلكتروني"
                    className="flex-1 px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <Button size="lg" className="font-semibold whitespace-nowrap">
                    اشترك الآن
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
