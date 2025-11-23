import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import conference1 from "@/assets/conference-1.jpg";
import lecture1 from "@/assets/lecture-1.jpg";
import event1 from "@/assets/event-1.jpg";
import seminar1 from "@/assets/seminar-1.jpg";
import award1 from "@/assets/award-1.jpg";
import library1 from "@/assets/library-1.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryItems = [
    {
      id: 1,
      image: conference1,
      title: "المؤتمر الدولي للقانون الإنساني - جنيف 2024",
      category: "مؤتمرات",
      description: "المشاركة في المؤتمر الدولي للقانون الإنساني في جنيف",
    },
    {
      id: 2,
      image: lecture1,
      title: "محاضرة في القانون الدولي العام",
      category: "محاضرات",
      description: "محاضرة حول القانون الدولي العام لطلاب الدراسات العليا",
    },
    {
      id: 3,
      image: event1,
      title: "حفل توقيع كتاب مبادئ القانون الدولي",
      category: "فعاليات",
      description: "حفل توقيع الكتاب الجديد في معرض الكتاب",
    },
    {
      id: 4,
      image: seminar1,
      title: "ندوة حقوق الإنسان",
      category: "ندوات",
      description: "ندوة متخصصة حول حقوق الإنسان في الشرق الأوسط",
    },
    {
      id: 5,
      image: award1,
      title: "تكريم جائزة التميز في البحث العلمي",
      category: "تكريمات",
      description: "تسلم جائزة التميز في البحث العلمي من الجامعة",
    },
    {
      id: 6,
      image: library1,
      title: "مكتبة الأبحاث القانونية",
      category: "أبحاث",
      description: "مكتبة البحث المتخصصة في القانون الدولي",
    },
  ];

  const categories = ["الكل", "مؤتمرات", "محاضرات", "ندوات", "فعاليات", "تكريمات", "أبحاث"];
  const [activeCategory, setActiveCategory] = useState("الكل");

  const filteredItems =
    activeCategory === "الكل"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Header />

      <main className="flex-1 pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-bold mb-6 text-center">معرض الصور</h1>
            <p className="text-xl text-center max-w-3xl mx-auto opacity-90">
              صور من المؤتمرات والفعاليات والمحاضرات الأكاديمية
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-muted sticky top-20 z-40 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground shadow-elegant"
                      : "bg-background text-foreground hover:bg-muted border border-border"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {filteredItems.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  onClick={() => setSelectedImage(item.image)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full shadow-elegant">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-2 text-primary line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-6xl max-h-[90vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-accent transition-colors text-4xl font-bold"
            >
              ×
            </button>
            <img
              src={selectedImage}
              alt="صورة مكبرة"
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;
