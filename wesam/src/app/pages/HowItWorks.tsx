/**
 * MVC MAPPING - How It Works Page
 * Route: /how-it-works (GET)
 * Controller: PublicController@howItWorks
 * Model: N/A (Static content)
 * View: HowItWorks.tsx (Bootstrap 5 Grid + Cards)
 */

import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import { Search, Send, CheckCircle, Award, Users, Briefcase } from 'lucide-react';

export default function HowItWorks() {
  const { language } = useLanguage();

  const studentSteps = [
    {
      icon: <Search style={{ width: '32px', height: '32px' }} />,
      title: language === 'ar' ? 'تصفح المهام' : 'Browse Tasks',
      description: language === 'ar' ? 'استكشف المهام المتاحة وابحث عن ما يناسب مهاراتك' : 'Explore available tasks and find what matches your skills',
    },
    {
      icon: <Send style={{ width: '32px', height: '32px' }} />,
      title: language === 'ar' ? 'قدم طلبك' : 'Apply',
      description: language === 'ar' ? 'أرسل اقتراحك وأظهر مهاراتك للشركة' : 'Submit your proposal and showcase your skills to the company',
    },
    {
      icon: <Briefcase style={{ width: '32px', height: '32px' }} />,
      title: language === 'ar' ? 'نفذ المهمة' : 'Work',
      description: language === 'ar' ? 'بعد القبول، اعمل على المشروع وسلم العمل' : 'Once accepted, work on the project and deliver results',
    },
    {
      icon: <Award style={{ width: '32px', height: '32px' }} />,
      title: language === 'ar' ? 'احصل على المكافأة' : 'Get Rewarded',
      description: language === 'ar' ? 'احصل على المقابل المادي وشارة وسام الموثقة' : 'Receive payment and earn verified Wesam badge',
    },
  ];

  const companySteps = [
    {
      icon: <Send style={{ width: '32px', height: '32px' }} />,
      title: language === 'ar' ? 'انشر مهمة' : 'Post Task',
      description: language === 'ar' ? 'حدد متطلبات مشروعك والميزانية' : 'Define your project requirements and budget',
    },
    {
      icon: <Users style={{ width: '32px', height: '32px' }} />,
      title: language === 'ar' ? 'راجع المتقدمين' : 'Review Applicants',
      description: language === 'ar' ? 'استعرض ملفات الطلاب واختر الأنسب' : 'Review student profiles and choose the best fit',
    },
    {
      icon: <CheckCircle style={{ width: '32px', height: '32px' }} />,
      title: language === 'ar' ? 'راجع العمل' : 'Review Work',
      description: language === 'ar' ? 'راجع العمل المسلم ووافق عليه' : 'Review submitted work and approve',
    },
    {
      icon: <Award style={{ width: '32px', height: '32px' }} />,
      title: language === 'ar' ? 'أطلق الدفع' : 'Release Payment',
      description: language === 'ar' ? 'أطلق المقابل المادي وقيم الطالب' : 'Release payment and rate the student',
    },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="landing" />

      <div className="container py-5" style={{ maxWidth: '1100px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'كيف يعمل وسام' : 'How Wesam Works'}
          </h1>
          <p className="fs-5 mx-auto" style={{ color: 'var(--muted-foreground)', maxWidth: '800px' }}>
            {language === 'ar'
              ? 'منصة بسيطة وفعالة تربط الطلاب بالفرص والشركات بالمواهب'
              : 'A simple and effective platform connecting students with opportunities and companies with talent'}
          </p>
        </motion.div>

        {/* For Students */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-5"
        >
          <h2 className="h3 fw-bold text-center mb-4" style={{ color: 'var(--wesam-blue)' }}>
            {language === 'ar' ? 'للطلاب' : 'For Students'}
          </h2>

          <div className="row g-4">
            {studentSteps.map((step, index) => (
              <div key={index} className="col-12 col-sm-6 col-lg-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="card border shadow-sm position-relative h-100"
                  style={{ borderColor: 'var(--border)', borderRadius: '1rem', padding: '1.5rem' }}
                >
                  <div
                    className="position-absolute rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-5"
                    style={{
                      top: '-1rem',
                      left: '1.5rem',
                      width: '48px',
                      height: '48px',
                      background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-light))',
                    }}
                  >
                    {index + 1}
                  </div>
                  <div
                    className="rounded d-flex align-items-center justify-content-center mb-3 mt-3"
                    style={{
                      width: '64px',
                      height: '64px',
                      backgroundColor: '#EFF6FF',
                      color: 'var(--wesam-blue)',
                    }}
                  >
                    {step.icon}
                  </div>
                  <h3 className="h5 fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                    {step.title}
                  </h3>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                    {step.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* For Companies */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
          <h2 className="h3 fw-bold text-center mb-4" style={{ color: 'var(--wesam-green)' }}>
            {language === 'ar' ? 'للشركات' : 'For Companies'}
          </h2>

          <div className="row g-4">
            {companySteps.map((step, index) => (
              <div key={index} className="col-12 col-sm-6 col-lg-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="card border shadow-sm position-relative h-100"
                  style={{ borderColor: 'var(--border)', borderRadius: '1rem', padding: '1.5rem' }}
                >
                  <div
                    className="position-absolute rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-5"
                    style={{
                      top: '-1rem',
                      left: '1.5rem',
                      width: '48px',
                      height: '48px',
                      background: 'linear-gradient(135deg, var(--wesam-green), var(--wesam-green-light))',
                    }}
                  >
                    {index + 1}
                  </div>
                  <div
                    className="rounded d-flex align-items-center justify-content-center mb-3 mt-3"
                    style={{
                      width: '64px',
                      height: '64px',
                      backgroundColor: '#ECFDF5',
                      color: 'var(--wesam-green)',
                    }}
                  >
                    {step.icon}
                  </div>
                  <h3 className="h5 fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                    {step.title}
                  </h3>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                    {step.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
