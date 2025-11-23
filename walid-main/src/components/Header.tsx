import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Scale,
  Mail,
  Linkedin,
  Facebook,
  Phone,
} from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar"; // ✅ استدعاء مكون الشريط الجانبي

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false); // ✅ الشريط الجانبي
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "الرئيسية", href: "/" },
    { name: "عن الدكتور", href: "/about" },
    { name: "المدونة", href: "/blog" },
    { name: "الأبحاث", href: "/research" },
    { name: "المتجر", href: "/store" },
    { name: "المحادثات", href: "/chat" },
    { name: "التواصل", href: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* 🔹 الشريط العلوي */}
      <div
        className={`hidden md:flex justify-between items-center px-6 py-2 text-sm transition-all duration-300 ${
          scrolled
            ? "bg-white/90 text-gray-700 border-b border-gray-200"
            : "bg-gradient-to-l from-blue-900 to-indigo-800 text-blue-100"
        }`}
      >
        <div className="flex items-center gap-4">
          <a
            href="mailto:info@waleedlaw.com"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" /> info@waleedlaw.com
          </a>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Facebook className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* 🔹 شريط التنقل */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/90 shadow-lg backdrop-blur-md border-b border-border"
            : "bg-gradient-to-l from-blue-900/90 to-indigo-800/90 text-white"
        }`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* شعار */}
            <Link
              to="/"
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1
                  className={`text-lg sm:text-xl font-bold ${
                    scrolled ? "text-primary" : "text-white"
                  }`}
                >
                  د. وليد الزيادي
                </h1>
                <p
                  className={`text-xs ${
                    scrolled ? "text-gray-600" : "text-blue-200"
                  }`}
                >
                  أستاذ القانون العام والاختصاص الدقيق القانون الاداري 
                </p>
              </div>
            </Link>

            {/* روابط سطح المكتب */}
            <div className="hidden md:flex items-center gap-1">
              {navigation.map((item) => (
                <Link key={item.name} to={item.href}>
                  <Button
                    variant={isActive(item.href) ? "default" : "ghost"}
                    className={`text-base font-semibold transition-all ${
                      isActive(item.href)
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                        : scrolled
                        ? "text-gray-700 hover:text-blue-600"
                        : "text-white hover:text-blue-200"
                    }`}
                  >
                    {item.name}
                  </Button>
                </Link>
              ))}

              {/* زر الاتصال */}
              <a
                href="https://wa.me/9647700000000"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  className="ml-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold shadow-md flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  اتصل الآن
                </Button>
              </a>
            </div>

            {/* ✅ زر الشريط الجانبي */}
            <Button
              onClick={() => setSidebarOpen(true)}
              size="icon"
              className={`rounded-full shadow-md p-2 transition-all ${
                scrolled
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-white/20 hover:bg-white/40 text-white backdrop-blur"
              }`}
              aria-label="فتح الشريط الجانبي"
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </nav>
      </div>

      {/* ✅ مكون الشريط الجانبي */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </header>
  );
};

export default Header;
