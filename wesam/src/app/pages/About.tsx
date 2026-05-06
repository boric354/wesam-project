/**
 * MVC MAPPING - About Page
 * Route: /about (GET)
 * Controller: PublicController@about
 * Model: N/A (Static content)
 * View: About.tsx (Bootstrap 5 Grid + Cards)
 */

import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import { Award, Target, Users, TrendingUp } from 'lucide-react';

export default function About() {
  const { language } = useLanguage();

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="landing" />

      <div className="container py-5" style={{ maxWidth: '1000px' }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'من نحن' : 'About Wesam'}
          </h1>
          <p className="fs-5 mx-auto" style={{ color: 'var(--muted-foreground)', maxWidth: '800px' }}>
            {language === 'ar'
              ? 'منصة التدريب المصغر الأولى في المملكة العربية السعودية'
              : "Saudi Arabia's First Micro-Internship Platform"}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="card border shadow-sm mb-4 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h3 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'رؤيتنا' : 'Our Vision'}
          </h2>
          <p className="fs-5 mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
            {language === 'ar'
              ? 'نؤمن بأن كل طالب يستحق فرصة لبناء خبرة عملية حقيقية. وسام يجسر الفجوة بين التعليم الأكاديمي والعالم المهني من خلال توفير مشاريع قصيرة المدى تتيح للطلاب اكتساب مهارات قيمة وبناء ملف إنجازات موثق.'
              : 'We believe every student deserves a chance to build real-world experience. Wesam bridges the gap between academic education and the professional world by providing short-term projects that allow students to gain valuable skills and build a verified portfolio.'}
          </p>
        </motion.div>

        <div className="row g-4 mb-5">
          {[
            {
              icon: <Award style={{ width: '32px', height: '32px' }} />,
              title: language === 'ar' ? 'مصداقية' : 'Credibility',
              description: language === 'ar' ? 'شارات موثقة تضاف لملفك الشخصي' : 'Verified badges for your profile',
            },
            {
              icon: <Target style={{ width: '32px', height: '32px' }} />,
              title: language === 'ar' ? 'مرونة' : 'Flexibility',
              description: language === 'ar' ? 'مشاريع قصيرة تناسب جدولك الدراسي' : 'Short projects that fit your schedule',
            },
            {
              icon: <TrendingUp style={{ width: '32px', height: '32px' }} />,
              title: language === 'ar' ? 'نمو' : 'Growth',
              description: language === 'ar' ? 'بناء مهارات حقيقية وخبرة عملية' : 'Build real skills and practical experience',
            },
          ].map((item, index) => (
            <div key={index} className="col-md-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="card border shadow-sm text-center h-100 p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <div
                  className="rounded d-flex align-items-center justify-content-center text-white mx-auto mb-3"
                  style={{
                    width: '64px',
                    height: '64px',
                    background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="h5 fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                  {item.title}
                </h3>
                <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                  {item.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="card border-0 text-white text-center p-5"
          style={{
            background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
            borderRadius: '1rem',
          }}
        >
          <Users style={{ width: '64px', height: '64px', margin: '0 auto 1rem' }} />
          <h2 className="h3 fw-bold mb-3">{language === 'ar' ? 'انضم إلينا اليوم' : 'Join Us Today'}</h2>
          <p className="fs-5 mb-0" style={{ opacity: 0.9 }}>
            {language === 'ar'
              ? 'كن جزءاً من مجتمع وسام وابدأ رحلتك المهنية'
              : 'Be part of the Wesam community and start your professional journey'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
