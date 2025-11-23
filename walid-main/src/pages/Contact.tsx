import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "تم إرسال رسالتك بنجاح",
      description: "سنقوم بالرد عليك في أقرب وقت ممكن",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Header />

      <main className="flex-1 pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-bold mb-6 text-center">تواصل معنا</h1>
            <p className="text-xl text-center max-w-3xl mx-auto opacity-90">
              نسعد بتواصلكم معنا للاستفسارات والاستشارات القانونية
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Contact Info */}
              <div className="lg:col-span-1 space-y-6">
                <Card className="shadow-elegant">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-elegant">
                        <Mail className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-primary mb-2">البريد الإلكتروني</h3>
                        <p className="text-muted-foreground">waleed.hassan@qu.edu.iq</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-elegant">
                        <Phone className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-primary mb-2">المؤسسة</h3>
                        <p className="text-muted-foreground">جامعة القادسية / كلية القانون</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-elegant">
                        <MapPin className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-primary mb-2">الموقع</h3>
                        <p className="text-muted-foreground">الديوانية، العراق</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant bg-gradient-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <h3 className="font-bold mb-3">ساعات العمل</h3>
                    <div className="space-y-2 text-sm opacity-90">
                      <p>الأحد - الخميس: 9:00 ص - 5:00 م</p>
                      <p>الجمعة - السبت: مغلق</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="shadow-elegant">
                  <CardContent className="p-8">
                    <h2 className="text-3xl font-bold mb-6 text-primary">أرسل رسالة</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold mb-2 text-foreground">
                          الاسم الكامل
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                          placeholder="أدخل اسمك الكامل"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold mb-2 text-foreground">
                          البريد الإلكتروني
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-semibold mb-2 text-foreground">
                          الموضوع
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                          placeholder="موضوع الرسالة"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold mb-2 text-foreground">
                          الرسالة
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
                          placeholder="اكتب رسالتك هنا..."
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full font-bold text-lg">
                        <Send className="w-5 h-5 ml-2" />
                        إرسال الرسالة
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="shadow-elegant">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6 text-primary text-center">
                    الاستشارات القانونية
                  </h2>
                  <div className="space-y-4 text-foreground">
                    <p className="leading-relaxed">
                      يسرنا تقديم الاستشارات القانونية المتخصصة في مجال القانون الإداري والقانون العام للأفراد والمؤسسات.
                      نحن نقدم خدمات استشارية شاملة تشمل:
                    </p>
                    <ul className="space-y-2 mr-6">
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>استشارات في القانون الإداري والقرارات الإدارية</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>استشارات في القانون الدستوري</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>التحكيم الدولي وحماية الملكية الفكرية</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>صياغة مشروعات ومقترحات القوانين</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>الخبرة القضائية والتقييم القانوني</span>
                      </li>
                    </ul>
                    <p className="leading-relaxed pt-4">
                      للحصول على استشارة، يرجى التواصل معنا عبر نموذج الاتصال أعلاه أو عبر البريد الإلكتروني،
                      وسنقوم بالرد عليكم في أقرب وقت ممكن.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
