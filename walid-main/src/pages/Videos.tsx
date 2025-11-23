import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

const Videos = () => {
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["الكل", "محاضرات", "ندوات", "مقابلات", "ورش عمل"];

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Header />

      <main className="flex-1 pt-24">
        <section className="bg-gradient-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">المحاضرات والفيديوهات</h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90">
              محاضرات ودروس تعليمية في القانون الدولي والعلاقات الدولية
            </p>
          </div>
        </section>

        <section className="py-8 bg-muted sticky top-20 z-40 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto mb-6 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="ابحث في الفيديوهات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 py-6 text-lg"
              />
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
          <div className="container mx-auto px-4 text-center">
            <p className="text-xl text-muted-foreground">جميع الفيديوهات مخفية حاليا</p>
          </div>
        </section>

        <section className="py-16 bg-gradient-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold mb-6">اشترك في القناة</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              احصل على تنبيهات بآخر المحاضرات والدروس التعليمية في القانون الدولي
            </p>
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 font-bold">
              اشترك الآن
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Videos;
