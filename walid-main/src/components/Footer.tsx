import { Mail, Phone, MapPin, Scale } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <Scale className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">د. وليد الزيادي</h3>
                <p className="text-sm opacity-90">أستاذ القانون الدولي</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              موقع أكاديمي متخصص في القانون العام والقانون الاداري، يقدم مقالات وأبحاث قانونية متميزة.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="/" className="hover:opacity-100 hover:underline transition-all">الرئيسية</a></li>
              <li><a href="/about" className="hover:opacity-100 hover:underline transition-all">عن الدكتور</a></li>
              <li><a href="/blog" className="hover:opacity-100 hover:underline transition-all">المدونة</a></li>
              <li><a href="/research" className="hover:opacity-100 hover:underline transition-all">الأبحاث</a></li>
              <li><a href="/gallery" className="hover:opacity-100 hover:underline transition-all">معرض الصور</a></li>
              <li><a href="/videos" className="hover:opacity-100 hover:underline transition-all">الفيديوهات</a></li>
              <li><a href="/contact" className="hover:opacity-100 hover:underline transition-all">التواصل</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">معلومات التواصل</h3>
            <ul className="space-y-3 text-sm opacity-90">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>waleed.hassan@qu.edu.iq</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+964 7831677601</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>العراق</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>© {new Date().getFullYear()} الدكتور وليد حسن حميد الزيادي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
