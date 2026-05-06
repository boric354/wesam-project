/**
 * MVC MAPPING - Role Selection
 * Route: /role-selection (GET)
 * Controller: N/A (Client-side routing)
 * Model: N/A (Navigation page)
 * View: RoleSelection.tsx (Bootstrap 5 Grid)
 */

import { useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { motion } from 'motion/react';
import { Award, Briefcase, Building2, ArrowRight } from 'lucide-react';

export default function RoleSelection() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-4"
      style={{
        background: 'linear-gradient(135deg, var(--wesam-bg), #ffffff, var(--wesam-bg))',
      }}
    >
      {/* Language Toggle - Fixed Top Right */}
      <div className="position-fixed top-0 end-0 m-4" style={{ zIndex: 50 }}>
        <LanguageToggle />
      </div>

      <div className="container" style={{ maxWidth: '1100px' }}>
        {/* Logo & Title */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-5">
          <div className="d-flex align-items-center justify-content-center gap-3 mb-4">
            <div
              className="rounded d-flex align-items-center justify-content-center"
              style={{
                width: '64px',
                height: '64px',
                background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
                borderRadius: '1rem',
              }}
            >
              <Award style={{ width: '40px', height: '40px', color: 'white' }} />
            </div>
            <h1
              className="display-4 fw-bold mb-0"
              style={{
                background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {language === 'ar' ? 'وسام' : 'Wesam'}
            </h1>
          </div>
          <p className="fs-5" style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'اختر نوع حسابك للمتابعة' : 'Choose your account type to continue'}
          </p>
        </motion.div>

        {/* Role Cards - Bootstrap Grid */}
        <div className="row g-4">
          {/* Student Card */}
          <div className="col-md-6">
            <motion.button
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              onClick={() => navigate('/auth/student')}
              className="card h-100 border-2 w-100 text-start position-relative overflow-hidden"
              style={{
                borderColor: 'var(--border)',
                borderRadius: '1.5rem',
                padding: '2rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--wesam-blue)';
                e.currentTarget.style.boxShadow = '0 1rem 3rem rgba(0,0,0,.175)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'scale(1)';
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {/* Decorative Background */}
              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background: 'linear-gradient(135deg, #EFF6FF, transparent)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  borderRadius: '1.5rem',
                  pointerEvents: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              />

              <div className="position-relative">
                {/* Icon */}
                <div
                  className="rounded d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-light))',
                    transition: 'transform 0.3s ease',
                  }}
                >
                  <Briefcase style={{ width: '40px', height: '40px', color: 'white' }} />
                </div>

                {/* Title */}
                <h2 className="h2 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
                  {language === 'ar' ? 'طالب' : 'Student'}
                </h2>

                {/* Subtitle */}
                <p className="mb-4" style={{ color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
                  {language === 'ar'
                    ? 'ابدأ رحلتك المهنية، اكتسب مهارات عملية، واحصل على دخل'
                    : 'Start your career journey, gain practical skills, and earn income'}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '24px', height: '24px', backgroundColor: '#DBEAFE' }}
                    >
                      <span style={{ color: 'var(--wesam-blue)', fontSize: '0.875rem' }}>✓</span>
                    </div>
                    <span className="small" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'تصفح مهام قصيرة المدى' : 'Browse short-term tasks'}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '24px', height: '24px', backgroundColor: '#DBEAFE' }}
                    >
                      <span style={{ color: 'var(--wesam-blue)', fontSize: '0.875rem' }}>✓</span>
                    </div>
                    <span className="small" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'بناء ملف إنجازات موثق' : 'Build verified portfolio'}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '24px', height: '24px', backgroundColor: '#DBEAFE' }}
                    >
                      <span style={{ color: 'var(--wesam-blue)', fontSize: '0.875rem' }}>✓</span>
                    </div>
                    <span className="small" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'احصل على شارات وسام' : 'Earn Wesam badges'}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <div className="d-flex align-items-center justify-content-between pt-4 border-top" style={{ borderColor: 'var(--border)' }}>
                  <span className="fw-semibold" style={{ color: 'var(--wesam-blue)' }}>
                    {language === 'ar' ? 'ابدأ كطالب' : 'Continue as Student'}
                  </span>
                  <ArrowRight
                    style={{
                      width: '20px',
                      height: '20px',
                      color: 'var(--wesam-blue)',
                      transition: 'transform 0.3s ease',
                    }}
                  />
                </div>
              </div>
            </motion.button>
          </div>

          {/* Company Card */}
          <div className="col-md-6">
            <motion.button
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => navigate('/auth/company')}
              className="card h-100 border-2 w-100 text-start position-relative overflow-hidden"
              style={{
                borderColor: 'var(--border)',
                borderRadius: '1.5rem',
                padding: '2rem',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--wesam-green)';
                e.currentTarget.style.boxShadow = '0 1rem 3rem rgba(0,0,0,.175)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'scale(1)';
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {/* Decorative Background */}
              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background: 'linear-gradient(135deg, #ECFDF5, transparent)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  borderRadius: '1.5rem',
                  pointerEvents: 'none',
                }}
              />

              <div className="position-relative">
                {/* Icon */}
                <div
                  className="rounded d-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, var(--wesam-green), var(--wesam-green-light))',
                    transition: 'transform 0.3s ease',
                  }}
                >
                  <Building2 style={{ width: '40px', height: '40px', color: 'white' }} />
                </div>

                {/* Title */}
                <h2 className="h2 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
                  {language === 'ar' ? 'شركة' : 'Company'}
                </h2>

                {/* Subtitle */}
                <p className="mb-4" style={{ color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
                  {language === 'ar'
                    ? 'وظف طلاب موهوبين لمشاريع قصيرة وحقق نتائج سريعة'
                    : 'Hire talented students for short projects and get fast results'}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '24px', height: '24px', backgroundColor: '#D1FAE5' }}
                    >
                      <span style={{ color: 'var(--wesam-green)', fontSize: '0.875rem' }}>✓</span>
                    </div>
                    <span className="small" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'انشر مهام بسهولة' : 'Post tasks easily'}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '24px', height: '24px', backgroundColor: '#D1FAE5' }}
                    >
                      <span style={{ color: 'var(--wesam-green)', fontSize: '0.875rem' }}>✓</span>
                    </div>
                    <span className="small" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'وصول لمجموعة مواهب واسعة' : 'Access wide talent pool'}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{ width: '24px', height: '24px', backgroundColor: '#D1FAE5' }}
                    >
                      <span style={{ color: 'var(--wesam-green)', fontSize: '0.875rem' }}>✓</span>
                    </div>
                    <span className="small" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'إدارة سهلة للمشاريع' : 'Easy project management'}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <div className="d-flex align-items-center justify-content-between pt-4 border-top" style={{ borderColor: 'var(--border)' }}>
                  <span className="fw-semibold" style={{ color: 'var(--wesam-green)' }}>
                    {language === 'ar' ? 'ابدأ كشركة' : 'Continue as Company'}
                  </span>
                  <ArrowRight
                    style={{
                      width: '20px',
                      height: '20px',
                      color: 'var(--wesam-green)',
                      transition: 'transform 0.3s ease',
                    }}
                  />
                </div>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Back to Home */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-center mt-5">
          <button
            onClick={() => navigate('/')}
            className="btn btn-link text-decoration-none"
            style={{ color: 'var(--muted-foreground)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--wesam-blue)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
          >
            {language === 'ar' ? '← العودة للرئيسية' : '← Back to Home'}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
