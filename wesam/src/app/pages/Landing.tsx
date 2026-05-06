/**
 * MVC MAPPING - Landing Page
 * Route: / (GET)
 * Controller: PublicController@index
 * Model: N/A (Static content)
 * View: Landing.tsx (Bootstrap 5)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';
import { motion } from 'motion/react';
import { Award, Briefcase, TrendingUp, Users, CheckCircle, Globe2, Zap } from 'lucide-react';

export default function Landing() {
  const { t, language } = useLanguage();

  const features = [
    {
      icon: <Zap style={{ width: '32px', height: '32px' }} />,
      title: t('landing.feature.1.title'),
      description: t('landing.feature.1.desc'),
      gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)',
    },
    {
      icon: <Award style={{ width: '32px', height: '32px' }} />,
      title: t('landing.feature.2.title'),
      description: t('landing.feature.2.desc'),
      gradient: 'linear-gradient(135deg, #10B981, #059669)',
    },
    {
      icon: <TrendingUp style={{ width: '32px', height: '32px' }} />,
      title: t('landing.feature.3.title'),
      description: t('landing.feature.3.desc'),
      gradient: 'linear-gradient(135deg, #F97316, #EA580C)',
    },
  ];

  const stats = [
    { value: '500+', label: language === 'ar' ? 'طالب نشط' : 'Active Students' },
    { value: '150+', label: language === 'ar' ? 'شركة' : 'Companies' },
    { value: '1,200+', label: language === 'ar' ? 'مهمة مكتملة' : 'Tasks Completed' },
    { value: '95%', label: language === 'ar' ? 'معدل الرضا' : 'Satisfaction Rate' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #ffffff, var(--wesam-bg), #ffffff)' }}>
      <Navbar variant="landing" />

      {/* Hero Section */}
      <section className="position-relative overflow-hidden">
        {/* Decorative Background */}
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ pointerEvents: 'none' }}>
          <div
            className="position-absolute rounded-circle"
            style={{
              top: '5rem',
              left: '2.5rem',
              width: '18rem',
              height: '18rem',
              backgroundColor: 'var(--wesam-blue)',
              opacity: 0.05,
              filter: 'blur(60px)',
            }}
          />
          <div
            className="position-absolute rounded-circle"
            style={{
              bottom: '5rem',
              right: '2.5rem',
              width: '24rem',
              height: '24rem',
              backgroundColor: 'var(--wesam-green)',
              opacity: 0.05,
              filter: 'blur(60px)',
            }}
          />
        </div>

        <div className="container py-5 position-relative" style={{ maxWidth: '1200px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-5"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill mb-4"
              style={{
                background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: 500,
              }}
            >
              <Globe2 style={{ width: '16px', height: '16px' }} />
              <span>{language === 'ar' ? 'منصة التدريب المصغر الأولى في المملكة' : 'Saudi Arabia\'s First Micro-Internship Platform'}</span>
            </motion.div>

            <h1
              className="display-3 fw-bold mb-4"
              style={{
                background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-dark), var(--wesam-green))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1.2,
              }}
            >
              {t('landing.hero.title')}
            </h1>

            <p className="fs-5 mb-5 mx-auto" style={{ color: 'var(--muted-foreground)', maxWidth: '800px', lineHeight: 1.6 }}>
              {t('landing.hero.subtitle')}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="d-flex align-items-center justify-content-center gap-3 flex-wrap"
            >
              <Link to="/auth/student" className="text-decoration-none">
                <Button variant="primary" size="lg" className="shadow">
                  <Briefcase style={{ width: '20px', height: '20px' }} />
                  {t('landing.cta.student')}
                </Button>
              </Link>
              <Link to="/auth/company" className="text-decoration-none">
                <Button variant="secondary" size="lg" className="shadow">
                  <Users style={{ width: '20px', height: '20px' }} />
                  {t('landing.cta.company')}
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Bar - Bootstrap Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="card shadow-lg border-0 mt-5 p-4"
          >
            <div className="row g-4">
              {stats.map((stat, index) => (
                <div key={index} className="col-6 col-md-3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="display-4 fw-bold mb-2" style={{ color: 'var(--wesam-blue)' }}>{stat.value}</div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section - Bootstrap Cards */}
      <section className="py-5">
        <div className="container" style={{ maxWidth: '1200px' }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="display-5 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
              {language === 'ar' ? 'لماذا وسام؟' : 'Why Wesam?'}
            </h2>
            <p className="fs-5" style={{ color: 'var(--muted-foreground)' }}>
              {language === 'ar' ? 'نجمع بين الطلاب والفرص بطريقة فريدة' : 'Connecting students with opportunities in a unique way'}
            </p>
          </motion.div>

          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="card h-100 border-0 shadow-sm hover-card"
                  style={{ transition: 'all 0.3s ease' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 1rem 3rem rgba(0,0,0,.175)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0.125rem 0.25rem rgba(0,0,0,.075)';
                  }}
                >
                  <div className="card-body p-4">
                    <div
                      className="rounded d-flex align-items-center justify-content-center text-white mb-4"
                      style={{
                        width: '64px',
                        height: '64px',
                        background: feature.gradient,
                        transition: 'transform 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      {feature.icon}
                    </div>
                    <h3 className="h4 fw-semibold mb-3" style={{ color: 'var(--foreground)' }}>{feature.title}</h3>
                    <p className="mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.6 }}>{feature.description}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Bootstrap Grid */}
      <section className="py-5" style={{ background: 'linear-gradient(to bottom, var(--wesam-bg), #ffffff)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="display-5 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
              {language === 'ar' ? 'كيف يعمل وسام؟' : 'How Wesam Works'}
            </h2>
          </motion.div>

          <div className="row g-4">
            {/* For Students */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card h-100 border-0 p-4"
                style={{
                  background: 'linear-gradient(135deg, #EFF6FF, #ffffff)',
                  border: '2px solid var(--wesam-blue-light) !important',
                }}
              >
                <h3 className="h4 fw-bold mb-4 d-flex align-items-center gap-3" style={{ color: 'var(--wesam-blue)' }}>
                  <Briefcase style={{ width: '32px', height: '32px' }} />
                  {language === 'ar' ? 'للطلاب' : 'For Students'}
                </h3>
                <div className="d-flex flex-column gap-3">
                  {[
                    language === 'ar' ? 'تصفح المهام المتاحة' : 'Browse available tasks',
                    language === 'ar' ? 'تقدم بطلب للمهام المناسبة' : 'Apply to suitable tasks',
                    language === 'ar' ? 'اعمل على المشروع' : 'Work on the project',
                    language === 'ar' ? 'سلم عملك واحصل على التقييم' : 'Submit and get reviewed',
                    language === 'ar' ? 'احصل على شارة وسام' : 'Earn Wesam badge',
                  ].map((step, i) => (
                    <div key={i} className="d-flex align-items-center gap-3">
                      <CheckCircle style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)', flexShrink: 0 }} />
                      <span style={{ color: 'var(--foreground)' }}>{step}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* For Companies */}
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card h-100 border-0 p-4"
                style={{
                  background: 'linear-gradient(135deg, #ECFDF5, #ffffff)',
                  border: '2px solid var(--wesam-green) !important',
                }}
              >
                <h3 className="h4 fw-bold mb-4 d-flex align-items-center gap-3" style={{ color: 'var(--wesam-green)' }}>
                  <Users style={{ width: '32px', height: '32px' }} />
                  {language === 'ar' ? 'للشركات' : 'For Companies'}
                </h3>
                <div className="d-flex flex-column gap-3">
                  {[
                    language === 'ar' ? 'انشر مهمة قصيرة المدى' : 'Post a short-term task',
                    language === 'ar' ? 'راجع المتقدمين' : 'Review applicants',
                    language === 'ar' ? 'اختر أفضل طالب' : 'Select the best student',
                    language === 'ar' ? 'راجع العمل المسلم' : 'Review submitted work',
                    language === 'ar' ? 'وافق وادفع' : 'Approve and pay',
                  ].map((step, i) => (
                    <div key={i} className="d-flex align-items-center gap-3">
                      <CheckCircle style={{ width: '24px', height: '24px', color: 'var(--wesam-green)', flexShrink: 0 }} />
                      <span style={{ color: 'var(--foreground)' }}>{step}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5">
        <div className="container" style={{ maxWidth: '900px' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card border-0 shadow-lg text-center text-white p-5"
            style={{
              background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
              borderRadius: '1.5rem',
            }}
          >
            <Award style={{ width: '64px', height: '64px', margin: '0 auto 1.5rem' }} />
            <h2 className="display-5 fw-bold mb-3">
              {language === 'ar' ? 'ابدأ رحلتك مع وسام اليوم' : 'Start Your Wesam Journey Today'}
            </h2>
            <p className="fs-5 mb-4" style={{ opacity: 0.9 }}>
              {language === 'ar' ? 'انضم إلى مئات الطلاب والشركات الذين يبنون المستقبل معاً' : 'Join hundreds of students and companies building the future together'}
            </p>
            <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
              <Link to="/auth/student" className="text-decoration-none">
                <button
                  className="btn btn-lg px-5"
                  style={{
                    backgroundColor: 'white',
                    color: 'var(--wesam-blue)',
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f9fafb';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                >
                  {t('landing.cta.student')}
                </button>
              </Link>
              <Link to="/auth/company" className="text-decoration-none">
                <button
                  className="btn btn-lg px-5"
                  style={{
                    backgroundColor: 'white',
                    color: 'var(--wesam-green)',
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f9fafb';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                >
                  {t('landing.cta.company')}
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-5 text-white" style={{ backgroundColor: 'var(--foreground)' }}>
        <div className="container text-center" style={{ maxWidth: '1200px' }}>
          <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
            <Award style={{ width: '32px', height: '32px' }} />
            <span className="fs-3 fw-bold">{language === 'ar' ? 'وسام' : 'Wesam'}</span>
          </div>
          <p className="mb-4" style={{ color: '#9CA3AF' }}>
            {language === 'ar' ? 'منصة التدريب المصغر الأولى في المملكة العربية السعودية' : 'Saudi Arabia\'s First Micro-Internship Platform'}
          </p>
          <div className="small" style={{ color: '#6B7280' }}>
            © 2026 Wesam. {language === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
          </div>
        </div>
      </footer>
    </div>
  );
}
