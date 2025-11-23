import { motion, AnimatePresence } from "framer-motion";
import { X, Home, Info, BookOpen, FileText, Mail, Images, Video } from "lucide-react";
import { Link } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const links = [
    { name: "الرئيسية", href: "/", icon: Home },
    { name: "عن الدكتور", href: "/about", icon: Info },
    { name: "المدونة", href: "/blog", icon: BookOpen },
    { name: "الأبحاث", href: "/research", icon: FileText },
    { name: "معرض الصور", href: "/gallery", icon: Images },
    { name: "الفيديوهات", href: "/videos", icon: Video },
    { name: "التواصل", href: "/contact", icon: Mail },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* خلفية شفافة داكنة */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* الشريط الجانبي */}
          <motion.aside
            className="fixed top-0 right-0 h-full w-72 bg-gradient-to-b from-blue-900/95 to-indigo-800/95 backdrop-blur-xl text-white shadow-2xl z-50 flex flex-col p-6 border-l border-white/10"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            {/* رأس الشريط */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 text-transparent bg-clip-text">
                القائمة
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition">
                <X className="w-6 h-6 text-gray-300" />
              </button>
            </div>

            {/* الروابط */}
            <nav className="flex flex-col gap-3">
              {links.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className="flex items-center gap-3 text-lg font-semibold text-gray-200 hover:text-blue-300 hover:translate-x-1 transition-all"
                >
                  <item.icon className="w-5 h-5 text-blue-400" />
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* تذييل الشريط */}
            <div className="mt-auto pt-6 border-t border-white/10 text-center text-sm text-gray-400">
              <p>© 2025 د. وليد الزيادي</p>
              <p className="text-xs mt-1">جميع الحقوق محفوظة</p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
