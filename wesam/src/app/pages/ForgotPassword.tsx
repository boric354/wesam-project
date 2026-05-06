/**
 * MVC MAPPING - Forgot Password
 * Route: /forgot-password (GET, POST)
 * Controller: AuthController@forgotPassword
 * Model: N/A (Password reset email)
 * View: ForgotPassword.tsx (Bootstrap 5 Form)
 */

import { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { motion } from 'motion/react';
import { Award, Mail, ArrowLeft, CheckCircle } from 'lucide-react';

export default function ForgotPassword() {
  const { language } = useLanguage();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // POST /api/auth/forgot-password
    setSent(true);
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-4"
      style={{
        background: 'linear-gradient(135deg, var(--wesam-bg), #ffffff, var(--wesam-bg))',
      }}
    >
      <div className="position-fixed top-0 end-0 m-4" style={{ zIndex: 50 }}>
        <LanguageToggle />
      </div>

      <div style={{ maxWidth: '500px', width: '100%' }}>
        <Link
          to="/role-selection"
          className="d-inline-flex align-items-center gap-2 text-decoration-none mb-4"
          style={{ color: 'var(--muted-foreground)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--wesam-blue)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
        >
          <ArrowLeft style={{ width: '20px', height: '20px' }} />
          {language === 'ar' ? 'العودة' : 'Back'}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border shadow-lg p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="d-flex align-items-center justify-content-center gap-3 mb-4">
            <div
              className="rounded d-flex align-items-center justify-content-center"
              style={{
                width: '56px',
                height: '56px',
                background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
              }}
            >
              <Award style={{ width: '32px', height: '32px', color: 'white' }} />
            </div>
          </div>

          {!sent ? (
            <>
              <h1 className="h3 fw-bold text-center mb-2" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
              </h1>
              <p className="text-center mb-4" style={{ color: 'var(--muted-foreground)' }}>
                {language === 'ar'
                  ? 'أدخل بريدك الإلكتروني وسنرسل لك رابط إعادة تعيين كلمة المرور'
                  : 'Enter your email and we\'ll send you a password reset link'}
              </p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                  </label>
                  <div className="position-relative">
                    <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem' }}>
                      <Mail style={{ width: '20px', height: '20px', color: 'var(--muted-foreground)' }} />
                    </span>
                    <input
                      type="email"
                      className="form-control form-control-lg ps-5"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      style={{
                        backgroundColor: 'var(--wesam-bg)',
                        borderColor: 'var(--border)',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.outline = 'none';
                        e.currentTarget.style.boxShadow = '0 0 0 0.25rem rgba(30, 64, 175, 0.25)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-lg w-100 fw-semibold shadow text-white"
                  style={{
                    background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-light))',
                    border: 'none',
                  }}
                >
                  {language === 'ar' ? 'إرسال رابط إعادة التعيين' : 'Send Reset Link'}
                </button>
              </form>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                style={{
                  width: '64px',
                  height: '64px',
                  backgroundColor: '#dcfce7',
                }}
              >
                <CheckCircle style={{ width: '40px', height: '40px', color: 'var(--wesam-green)' }} />
              </div>
              <h2 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'تم إرسال الرابط!' : 'Link Sent!'}
              </h2>
              <p className="mb-3" style={{ color: 'var(--muted-foreground)' }}>
                {language === 'ar'
                  ? `لقد أرسلنا رابط إعادة تعيين كلمة المرور إلى ${email}`
                  : `We've sent a password reset link to ${email}`}
              </p>
              <p className="small mb-4" style={{ color: 'var(--muted-foreground)' }}>
                {language === 'ar'
                  ? 'تحقق من بريدك الوارد (وصندوق الرسائل غير المرغوب فيها)'
                  : 'Check your inbox (and spam folder)'}
              </p>
              <Link
                to="/role-selection"
                className="btn btn-lg px-4 fw-medium"
                style={{
                  backgroundColor: 'var(--wesam-bg)',
                  color: 'var(--wesam-blue)',
                }}
              >
                {language === 'ar' ? 'العودة لتسجيل الدخول' : 'Back to Login'}
              </Link>
            </motion.div>
          )}

          {!sent && (
            <div className="mt-4 text-center">
              <Link
                to="/role-selection"
                className="small text-decoration-none"
                style={{ color: 'var(--muted-foreground)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--wesam-blue)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
              >
                {language === 'ar' ? 'تذكرت كلمة المرور؟ عودة لتسجيل الدخول' : 'Remember your password? Back to login'}
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
