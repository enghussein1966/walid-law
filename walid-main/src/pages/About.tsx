import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, BookOpen, Users, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * About.jsx
 * - نسخة محسنة من السيرة الذاتية لبروف. د. وليد
 * - متطلبات: TailwindCSS + Framer Motion + lucide-react
 * - ضع الصور (prof-waleed.jpg, law-bg.jpg) و cv.pdf داخل /public أو غيّر المسارات
 */

/* -------------------- helper hook: animated counter -------------------- */
function useAnimatedCounter(target, duration = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!Number(target)) {
      setValue(target);
      return;
    }
    let start = 0;
    const end = Number(target);
    const stepTime = Math.max(Math.floor(duration / end), 2);
    const timer = setInterval(() => {
      start += 1;
      setValue(start);
      if (start >= end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [target, duration]);
  return value;
}

/* -------------------- main component -------------------- */
const About = () => {
  const [dark, setDark] = useState(false);

  const personalInfo = [
    { label: "الاسم", value: "د. وليد حسن حميد الزيادي" },
    { label: "التولد", value: "الديوانية / 1985" },
    { label: "الحالة الاجتماعية", value: "متزوج" },
    { label: "المهنة الحالية", value: "أستاذ جامعي ومستشار دولي" },
    { label: "اللقب العلمي", value: "بروفيسور" },
    { label: "التخصص العام", value: "القانون العام" },
    { label: "التخصص الدقيق", value: "القانون الإداري" },
    { label: "البريد الإلكتروني", value: "waleed.hassan@qu.edu.iq" },
  ];

  const academicDegrees = [
    { degree: "دكتوراه في القانون الإداري", institution: "كلية القانون / الجامعة المستنصرية", date: "27/10/2021" },
    { degree: "ماجستير في القانون الدستوري", institution: "كلية القانون / جامعة بابل", date: "17/2/2014" },
    { degree: "بكالوريوس في علوم القانون", institution: "كلية القانون / جامعة القادسية", date: "30/7/2008" },
  ];

  const currentPosition = {
    title: "أستاذ جامعي",
    institution: "وزارة التعليم العالي والبحث العلمي / جامعة القادسية / كلية القانون",
  };

  const previousPositions = [
    { title: "محامي في محكمة استئناف القادسية", period: "19/8/2008 - 18/1/2009" },
    { title: "خبير قضائي", period: "13/9/2008 - الآن" },
    { title: "مسؤول الشؤون القانونية في كلية الزراعة", period: "19/4/2009 - 30/8/2010" },
    { title: "أمين مجلس كلية القانون", period: "27/1/2015 - 19/12/2017" },
    { title: "أمين لجنة عمداء كليات القانون في العراق", period: "3/5/2015 - 20/12/2017" },
    { title: "مستشار تحكيم دولي في مركز جنيف للتحكيم الدولي", period: "15/11/2016 - الآن" },
    { title: "مستشار دولي بحماية الملكية الفكرية", period: "15/11/2016 - الآن" },
    { title: "مشرف على مركز اقتراع في المفوضية العليا المستقلة للانتخابات", period: "2010، 2021" },
    { title: "مدير التصاريح الأمنية في جامعة القادسية", period: "17/11/2020 - 2/12/2024" },
    { title: "خبير علمي", period: "7/4/2021 - الآن" },
  ];

  const memberships = [
    { name: "اتحاد الأكاديميين العرب", period: "1/9/2022 - الآن" },
    { name: "نقابة الأكاديميين العراقيين", period: "24/12/2019 - الآن" },
    { name: "نقابة المحامين العراقيين", period: "19/8/2008 - 18/1/2009" },
    { name: "اتحاد الحقوقيين العراقيين", period: "25/2/2009 - الآن" },
    { name: "هيئة تحرير مجلة القادسية للقانون والعلوم السياسية", period: "25/4/2024 - 17/5/2025" },
    { name: "الجمعية العراقية للجودة الأكاديمية والتعاون العلمي", period: "1/3/2020 - الآن" },
    { name: "جمعية الإسكان التعاونية", period: "3/1/2014 - الآن" },
  ];

  const achievements = [
    { icon: BookOpen, title: "الكتب المطبوعة", count: "6" },
    { icon: BookOpen, title: "الكتب قيد الطباعة", count: "3" },
    { icon: GraduationCap, title: "البحوث المنشورة", count: "31" },
    { icon: GraduationCap, title: "البحوث غير المنشورة", count: "4" },
    { icon: Users, title: "المواد العلمية المدرسة", count: "13" },
    { icon: Award, title: "البحوث المقيمة", count: "86" },
    { icon: BookOpen, title: "مشروعات ومقترحات القوانين", count: "26" },
    { icon: BookOpen, title: "المقالات المكتوبة", count: "25" },
    { icon: GraduationCap, title: "رسائل الماجستير والدكتوراه", count: "23" },
    { icon: Users, title: "طلبة البحوث القانونية", count: "111" },
    { icon: Users, title: "طلبة التدريب الصيفي", count: "78" },
    { icon: Award, title: "المقابلات التلفزيونية والإذاعية", count: "12" },
    { icon: Users, title: "الأعمال التطوعية", count: "11" },
    { icon: Award, title: "الدورات التدريبية", count: "128" },
    { icon: Users, title: "اللجان المختلفة", count: "124" },
  ];

  const certificates = [
    { type: "شهادات دولية", count: "212" },
    { type: "شهادات محلية", count: "276" },
    { type: "شهادات تقديرية", count: "7" },
  ];

  const appreciations = [
    { from: "رئيس مجلس الوزراء", count: "4" },
    { from: "رئيس مجلس القضاء الأعلى", count: "1" },
    { from: "الوزير", count: "15" },
    { from: "الأمين العام لمجلس الوزراء", count: "1" },
    { from: "رئيس الجامعة", count: "26" },
    { from: "محافظ الديوانية", count: "3" },
    { from: "عميد الكلية", count: "72" },
    { from: "جهات أخرى", count: "7" },
  ];

  const awards = [
    { type: "الدروع العلمية والإدارية", count: "4" },
    { type: "الأوسمة العلمية", count: "7" },
  ];

  return (
    <div className={`${dark ? "dark" : ""} min-h-screen flex flex-col`} dir="rtl">
      <Header />

      {/* Theme toggle (floating) */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => setDark(!dark)}
          className="flex items-center gap-2 bg-white/90 dark:bg-slate-800/90 border rounded-full p-2 shadow-elegant hover:scale-105 transition"
          aria-label="toggle theme"
        >
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          <span className="text-sm hidden md:inline">{dark ? "فاتح" : "داكن"}</span>
        </button>
      </div>

      <main className="flex-1 pt-24 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors">

        {/* Parallax hero + profile */}
        <section
          className="relative overflow-hidden"
          style={{
            backgroundImage: "url('/law-bg.jpg')",
            backgroundAttachment: "fixed",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="bg-gradient-to-b from-black/30 to-transparent py-20">
            <div className="container mx-auto px-4 text-center">
              <div className="max-w-4xl mx-auto">
                <motion.img
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  src="/prof-waleed.jpg"
                  alt="profile"
                  className="w-36 h-36 md:w-48 md:h-48 rounded-full border-4 border-white shadow-2xl object-cover mx-auto"
                />
                <h1 className="text-4xl md:text-5xl font-bold mt-6 text-white">السيرة الذاتية</h1>
                <p className="text-lg text-white/90 mt-2">بروفيسور د. وليد حسن حميد الزيادي</p>
                <p className="mt-4">
                  <a
                    href="/cv.pdf"
                    className="inline-block px-6 py-3 bg-white text-slate-900 font-semibold rounded-lg shadow-elegant hover:opacity-95 transition"
                  >
                    تحميل السيرة الذاتية (PDF)
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Personal Info */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="max-w-4xl mx-auto shadow-elegant">
                <CardContent className="p-8 md:p-12">
                  <h2 className="text-3xl font-bold mb-6 text-primary dark:text-emerald-300">المعلومات الشخصية</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {personalInfo.map((info, index) => (
                      <div key={index} className="flex gap-2">
                        <span className="font-semibold text-primary dark:text-emerald-200">{info.label}:</span>
                        <span className="text-foreground">{info.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Academic Degrees */}
        <section className="py-10 bg-slate-50 dark:bg-slate-800">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-8 text-primary dark:text-emerald-200">الشهادات الأكاديمية</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              {academicDegrees.map((degree, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  viewport={{ once: true }}
                >
                  <Card className="hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                          <GraduationCap className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-2 text-primary dark:text-emerald-100">{degree.degree}</h3>
                          <p className="text-foreground mb-1">{degree.institution}</p>
                          <p className="text-sm text-muted-foreground">تاريخ التخرج: {degree.date}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Current Position */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold mb-6 text-primary dark:text-emerald-200 text-center">مكان العمل الحالي</h2>
              <motion.div initial={{ scale: 0.98, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
                <Card className="shadow-elegant">
                  <CardContent className="p-8 text-center">
                    <h3 className="text-2xl font-bold mb-2 text-primary dark:text-emerald-100">{currentPosition.title}</h3>
                    <p className="text-lg text-foreground">{currentPosition.institution}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Previous Positions - Timeline */}
        <section className="py-12 bg-slate-50 dark:bg-slate-800">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-8 text-primary dark:text-emerald-200">أماكن العمل السابقة</h2>
            <div className="relative max-w-3xl mx-auto">
              {/* vertical line */}
              <div className="absolute left-1/2 -translate-x-1/2 h-full w-[2px] bg-primary/40 dark:bg-emerald-400/40" />
              <div className="space-y-8">
                {previousPositions.map((pos, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? "md:ml-auto md:text-right" : "md:mr-auto md:text-left"}`}>
                      <div className="bg-white dark:bg-slate-900 border rounded-lg p-4 shadow-elegant">
                        <h3 className="font-semibold text-primary dark:text-emerald-100">{pos.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{pos.period}</p>
                      </div>
                    </div>
                    {/* dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-3">
                      <div className="w-4 h-4 rounded-full bg-emerald-400 border-2 border-white dark:border-slate-900 shadow" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Memberships */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-8 text-primary dark:text-emerald-200">النقابات والاتحادات والهيئات</h2>
            <div className="max-w-4xl mx-auto space-y-3">
              {memberships.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.03 }} viewport={{ once: true }}>
                  <Card className="hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-4 flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center flex-shrink-0 mt-1">
                        <Users className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary dark:text-emerald-100 mb-1">{m.name}</h3>
                        <p className="text-sm text-muted-foreground">{m.period}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Grid with animated counters */}
        <section className="py-12 bg-slate-50 dark:bg-slate-800">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-8 text-primary dark:text-emerald-200">الإنجازات العلمية والأكاديمية</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
              {achievements.map((ach, idx) => {
                const counter = useAnimatedCounter(ach.count, 700);
                const Icon = ach.icon;
                return (
                  <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: idx * 0.03 }} viewport={{ once: true }}>
                    <Card className="hover:shadow-elegant transition-all duration-300">
                      <CardContent className="p-4 text-center">
                        <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                        <div className="text-3xl font-bold text-primary mb-2">{counter}</div>
                        <p className="text-sm text-foreground leading-tight">{ach.title}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certificates */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-8 text-primary dark:text-emerald-200">الشهادات والمشاركات</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {certificates.map((cert, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.02 }} viewport={{ once: true }}>
                  <Card className="hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                      <div className="text-4xl font-bold text-primary mb-2">{cert.count}</div>
                      <p className="text-lg font-semibold text-foreground">{cert.type}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Appreciations */}
        <section className="py-12 bg-slate-50 dark:bg-slate-800">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-4 text-primary dark:text-emerald-200">كتب الشكر والتقدير</h2>
            <p className="text-center text-2xl font-bold text-primary dark:text-emerald-100 mb-8">المجموع: 129 كتاب شكر</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {appreciations.map((app, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.02 }} viewport={{ once: true }}>
                  <Card className="hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl font-bold text-primary dark:text-emerald-100 mb-2">{app.count}</div>
                      <p className="text-sm text-foreground">{app.from}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Awards */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-8 text-primary dark:text-emerald-200">الجوائز والأوسمة</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {awards.map((award, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.02 }} viewport={{ once: true }}>
                  <Card className="hover:shadow-elegant transition-all duration-300">
                    <CardContent className="p-8 text-center">
                      <Award className="w-16 h-16 text-primary mx-auto mb-4" />
                      <div className="text-5xl font-bold text-primary mb-3">{award.count}</div>
                      <p className="text-xl font-semibold text-foreground">{award.type}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default About;
