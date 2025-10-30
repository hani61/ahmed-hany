import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ExternalLink, Download, Sun, Moon, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import logo from "./assets/file.jpg";

// =====================
// ✨ ملاحظات سريعة للتعديل ✨
// 1) بدّل البيانات داخل كائن userData تحت حسب معلوماتك.
// 2) عدّل المشاريع داخل مصفوفة projects.
// 3) زر "تحميل السيرة الذاتية" يشير إلى Professional-CV.pdf — ضع الملف في مجلد public.
// 4) لتغيير الألوان، استخدم كلاس Tailwind أو فعِّل الداكن من المفتاح العلوي.
// 5) الكود صفحة واحدة — جاهز للنشر على Vercel/Netlify.
// =====================

const userData = {
  name: "مازن محمد لطفي",
  title: "Digital Marketer & Fashion Creator",
  headline:
    "مسوّق رقمي ومُبدع أزياء — بساعد البراندات الصغيرة تكبر بمحتوى ذكي وإعلانات مُحكمة.",
  location: "القاهرة، مصر",
  email: "hello@example.com",
  phone: "+20 100 000 0000",
  cvUrl: "/Professional-CV.pdf", // ملف السيرة الذاتية
  socials: {
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username",
  },
  about:
    "أنا شغوف ببناء براندات حقيقية: صور نظيفة، رسائل واضحة، ونُظم تسويق قابلة للتوسع. بحب الدمج بين الذوق البصري والتحليلات علشان أوصل لنُمو مستدام.",
  skills: [
    "Meta Ads",
    "TikTok Ads",
    "Google Analytics",
    "Content Strategy",
    "Brand Styling",
    "Photography",
    "Premiere Pro",
    "Canva",
    "Figma",
  ],
};

const projects = [
  {
    title: "Calm Store — حملات إطلاق موسمية",
    about:
      "استراتيجية إطلاق + تقويم محتوى + إدارة إعلانات بميزانية صغيرة مع نتائج بيع ملموسة.",
    stack: ["Meta Ads", "UGC", "Photography"],
    link: "#",
  },
  {
    title: "Volt Pro — هوية وصور منتجات",
    about:
      "تطوير هوية مرئية وتغليف + جلسة تصوير منتج + إعلانات تحويلية بأهداف رسائل.",
    stack: ["Branding", "Product Shoot", "TikTok Ads"],
    link: "#",
  },
  {
    title: "Patronist — مكتب الباترون",
    about:
      "نظام محتوى تعليمي + بورتفوليو أعمال + توليد ليدز للمشاغل والورش المحلية.",
    stack: ["Content System", "Lead Gen", "Design"],
    link: "#",
  },
];

const experience = [
  {
    role: "Fashion Blogger & Founder",
    company: "Personal Brand",
    period: "2023 — الآن",
    points: [
      "بناء محتوى ستايلينج وريفيوهات واقعية",
      "نمو متابعين عبر Reels وفيديوهات قصيرة",
    ],
  },
  {
    role: "Marketing Intern / Freelancer",
    company: "Various",
    period: "2022 — 2023",
    points: [
      "إدارة حسابات محلية وتنسيق جلسات تصوير",
      "تقارير أداء شهرية وتحسينات على الحملات",
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

function useDarkMode() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);
  return { dark, setDark };
}

function SectionTitle({ children }) {
  return (
    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
      {children}
    </h2>
  );
}

function Tag({ label }) {
  return (
    <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-200">
      {label}
    </span>
  );
}

function NavLink({ to, children }) {
  return (
    <a
      href={to}
      className="text-sm md:text-base text-gray-700/80 dark:text-gray-200/80 hover:text-black dark:hover:text-white transition"
    >
      {children}
    </a>
  );
}

export default function PortfolioAr() {
  const { dark, setDark } = useDarkMode();

  // سلاسة التمرير داخل الصفحة
  useEffect(() => {
    const handler = (e) => {
      const a = e.target.closest("a[href^='#']");
      if (!a) return;
      e.preventDefault();
      const id = a.getAttribute("href");
      const el = document.querySelector(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 dark:bg-gray-950/70 border-b border-gray-100 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Markedo Logo" className="w-10 h-10 rounded-full ring-2 ring-emerald-500/30" />
            <span className="font-semibold text-gray-900 dark:text-gray-100">Markedo Agency</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="#about">عنّي</NavLink>
            <NavLink to="#projects">الأعمال</NavLink>
            <NavLink to="#skills">المهارات</NavLink>
            <NavLink to="#experience">الخبرات</NavLink>
            <NavLink to="#contact">تواصل</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="rounded-xl"
              onClick={() => setDark((d) => !d)}
              aria-label="تبديل الوضع الليلي"
            >
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <a href={userData.cvUrl} target="_blank" rel="noreferrer">
              <Button className="rounded-2xl">
                <Download className="w-4 h-4 ms-1" />
                <span className="me-1">السيرة الذاتية</span>
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20 dark:opacity-30" aria-hidden>
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <defs>
              <radialGradient id="g" cx="50%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="60%" stopColor="transparent" />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#g)" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28">
          <motion.div initial={fadeUp.initial} animate={fadeUp.animate} transition={fadeUp.transition}>
            <p className="text-sm tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold mb-3">
              متاح لمشاريع مختارة
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900 dark:text-gray-100 mb-4">
              {userData.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 md:text-lg max-w-2xl mb-6">
              {userData.headline}
            </p>
            <div className="flex items-center gap-3">
              <a href="#projects">
                <Button className="rounded-2xl">شوف الشغل</Button>
              </a>
              <a href="#contact">
                <Button variant="outline" className="rounded-2xl">اتواصل معايا</Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <motion.div initial={fadeUp.initial} animate={fadeUp.animate} transition={fadeUp.transition} className="grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <SectionTitle>عنّي</SectionTitle>
            <p className="mt-4 text-gray-700 dark:text-gray-300 leading-8">
              {userData.about}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
              <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4"/> {userData.location}</span>
              <a className="inline-flex items-center gap-1 hover:underline" href={`mailto:${userData.email}`}>
                <Mail className="w-4 h-4"/> {userData.email}
              </a>
              <a className="inline-flex items-center gap-1 hover:underline" href={`tel:${userData.phone}`}>
                <Phone className="w-4 h-4"/> {userData.phone}
              </a>
            </div>
          </div>
          <Card className="rounded-2xl border-gray-200 dark:border-white/10">
            <CardContent className="p-6">
              <p className="font-semibold text-gray-900 dark:text-gray-100 mb-4">روابط</p>
              <div className="flex flex-col gap-3">
                <a className="flex items-center gap-2 hover:opacity-80" href={userData.socials.github} target="_blank" rel="noreferrer">
                  <Github className="w-5 h-5"/> GitHub
                </a>
                <a className="flex items-center gap-2 hover:opacity-80" href={userData.socials.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="w-5 h-5"/> LinkedIn
                </a>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <div className="flex items-end justify-between mb-6">
          <SectionTitle>أعمال مختارة</SectionTitle>
          <a href="#contact" className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline">عايز نفس الجودة؟ كلّمني</a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div key={i} initial={fadeUp.initial} animate={fadeUp.animate} transition={{ duration: 0.4 + i * 0.1 }}>
              <Card className="rounded-2xl hover:shadow-lg transition border-gray-200 dark:border-white/10">
                <CardContent className="p-5">
                  <div className="aspect-video rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-white/10 dark:to-white/5 mb-4" />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100">{p.title}</h3>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-6">{p.about}</p>
                    </div>
                    <a href={p.link} target="_blank" rel="noreferrer" className="shrink-0" aria-label="فتح المشروع">
                      <ExternalLink className="w-5 h-5 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white"/>
                    </a>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((t, idx) => <Tag key={idx} label={t} />)}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <SectionTitle>المهارات</SectionTitle>
        <div className="mt-6 flex flex-wrap gap-2">
          {userData.skills.map((s, i) => (
            <Tag key={i} label={s} />
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <SectionTitle>الخبرات</SectionTitle>
        <div className="relative mt-8 ps-6">
          <div className="absolute top-0 bottom-0 start-2 w-0.5 bg-gray-200 dark:bg-white/10" aria-hidden />
          <div className="flex flex-col gap-6">
            {experience.map((e, i) => (
              <motion.div key={i} initial={fadeUp.initial} animate={fadeUp.animate} transition={fadeUp.transition}>
                <div className="relative">
                  <div className="absolute -start-[30px] top-2 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/10" />
                  <Card className="rounded-2xl border-gray-200 dark:border-white/10">
                    <CardContent className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-gray-900 dark:text-gray-100">{e.role} • <span className="text-gray-600 dark:text-gray-300">{e.company}</span></p>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{e.period}</span>
                      </div>
                      <ul className="mt-3 list-disc pe-4 text-gray-700 dark:text-gray-300 space-y-1 ms-4">
                        {e.points.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-14 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <SectionTitle>نتواصل؟</SectionTitle>
            <p className="mt-4 text-gray-700 dark:text-gray-300 leading-8">
              لو شُفت إن شغلي مناسب للمشروع بتاعك، ابعتلي فكرة مختصرة عن الهدف والمهلة والميزانية المتوقعة.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-gray-700 dark:text-gray-300">
              <a href={`mailto:${userData.email}`} className="inline-flex items-center gap-2 hover:underline"><Mail className="w-5 h-5"/> {userData.email}</a>
              <a href={`tel:${userData.phone}`} className="inline-flex items-center gap-2 hover:underline"><Phone className="w-5 h-5"/> {userData.phone}</a>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <a href={userData.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Button variant="outline" className="rounded-2xl"><Github className="w-5 h-5 me-2"/>GitHub</Button>
              </a>
              <a href={userData.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Button variant="outline" className="rounded-2xl"><Linkedin className="w-5 h-5 me-2"/>LinkedIn</Button>
              </a>
            </div>
          </div>

          <Card className="rounded-2xl border-gray-200 dark:border-white/10">
            <CardContent className="p-6">
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">اسمك</label>
                  <input className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="اكتب اسمك" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">بريدك</label>
                  <input type="email" className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="example@mail.com" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">رسالتك</label>
                  <textarea rows={4} className="w-full rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="احكيلي عن فكرتك بإيجاز" />
                </div>
                <Button type="submit" className="rounded-2xl w-full">إرسال مبدئي</Button>
                <p className="text-xs text-gray-500 dark:text-gray-400">* النموذج للعرض فقط. استخدم البريد للتواصل الفعلي.</p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-gray-100 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600 dark:text-gray-400 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {year} — {userData.name}. كل الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
            <a className="hover:underline" href="#about">عنّي</a>
            <a className="hover:underline" href="#projects">الأعمال</a>
            <a className="hover:underline" href="#contact">تواصل</a>
          </div>
          {/* ختم اللوجو */}
          <div className="absolute inset-y-0 end-4 hidden md:flex items-center" aria-hidden>
            <img src={logo} alt="Markedo watermark" className="w-16 h-16 opacity-20 dark:opacity-10 object-contain" />
          </div>
        </div>
      </footer>
    </div>
  );
}
