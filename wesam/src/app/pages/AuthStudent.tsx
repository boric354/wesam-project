/**
 * MVC MAPPING - Student Authentication
 * Route: /auth/student (GET, POST)
 * Controller: AuthController@studentLogin, AuthController@studentRegister
 * Model: Student { id, name, email, password, university, created_at }
 * View: AuthStudent.tsx (Bootstrap 5 Form)
 */
import axios from 'axios';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/Button';
import { LanguageToggle } from '../components/LanguageToggle';
import { motion } from 'motion/react';
import { Award, Briefcase, Mail, Lock, User, ArrowLeft, Eye, EyeOff } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api';

const DEMO_STUDENT = {
  email: 'student@demo.com',
  password: 'password123',
  user: {
    id: 1,
    name: 'Ahmed Al-Rashidi',
    email: 'student@demo.com',
    university: 'King Saud University',
    major: 'Computer Science',
    rating: 4.8,
    total_earnings: 2350,
  },
};

export default function AuthStudent() {
  const { t, language } = useLanguage();
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    university: '',
  });

  const loginWithDemo = () => {
    setAuth('demo-student-token', DEMO_STUDENT.user, 'student');
    navigate('/student');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Demo shortcut — works without a running backend
    if (
      mode === 'login' &&
      formData.email === DEMO_STUDENT.email &&
      formData.password === DEMO_STUDENT.password
    ) {
      loginWithDemo();
      return;
    }

    setLoading(true);

    const url = mode === 'login'
      ? `${API_URL}/login`
      : `${API_URL}/register`;

    const payload = mode === 'login'
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const response = await axios.post(url, payload);
      setAuth(response.data.access_token, response.data.user, 'student');
      navigate('/student');
    } catch (err: any) {
      const msg = err.response?.data?.message
        ?? (language === 'ar' ? 'حدث خطأ في المصادقة' : 'Authentication failed. Please check your details.');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-4"
      style={{
        background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-dark), var(--wesam-blue))',
        position: 'relative',
      }}
    >
      {/* Decorative Background */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ opacity: 0.1, pointerEvents: 'none' }}>
        <div
          className="position-absolute rounded-circle"
          style={{
            top: 0,
            right: 0,
            width: '24rem',
            height: '24rem',
            backgroundColor: 'white',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="position-absolute rounded-circle"
          style={{
            bottom: 0,
            left: 0,
            width: '18rem',
            height: '18rem',
            backgroundColor: 'white',
            filter: 'blur(60px)',
          }}
        />
      </div>

      <div className="position-relative" style={{ maxWidth: '500px', width: '100%', zIndex: 10 }}>
        {/* Header */}
        <div className="text-center mb-4">
          <Link
            to="/role-selection"
            className="d-inline-flex align-items-center gap-2 text-white text-decoration-none mb-4"
            style={{ opacity: 0.8 }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.8')}
          >
            <ArrowLeft style={{ width: '20px', height: '20px' }} />
            {language === 'ar' ? 'تغيير نوع الحساب' : 'Change account type'}
          </Link>

          <div className="d-flex align-items-center justify-content-center gap-3 mb-4">
            <div
              className="rounded d-flex align-items-center justify-content-center"
              style={{
                width: '64px',
                height: '64px',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(4px)',
              }}
            >
              <Briefcase style={{ width: '32px', height: '32px', color: 'white' }} />
            </div>
            <div className="text-start">
              <h1 className="h2 fw-bold text-white mb-0">{t('auth.student.title')}</h1>
              <p className="mb-0 text-white" style={{ opacity: 0.8 }}>
                {t('auth.student.subtitle')}
              </p>
            </div>
          </div>

          <div className="d-flex justify-content-end">
            <LanguageToggle />
          </div>
        </div>

        {/* Auth Form Card - Bootstrap Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border-0 p-4"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(12px)',
            borderRadius: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.2) !important',
          }}
        >
          {/* Mode Switcher - Bootstrap Nav Pills */}
          <div className="p-1 mb-4 rounded" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
            <div className="row g-2">
              <div className="col-6">
                <button
                  onClick={() => setMode('login')}
                  className={`btn w-100 ${mode === 'login' ? 'btn-light fw-semibold shadow' : 'btn-link text-white text-decoration-none'}`}
                  style={
                    mode === 'login'
                      ? { color: 'var(--wesam-blue)' }
                      : { backgroundColor: 'rgba(255, 255, 255, 0.1)' }
                  }
                >
                  {t('auth.login')}
                </button>
              </div>
              <div className="col-6">
                <button
                  onClick={() => setMode('signup')}
                  className={`btn w-100 ${mode === 'signup' ? 'btn-light fw-semibold shadow' : 'btn-link text-white text-decoration-none'}`}
                  style={
                    mode === 'signup'
                      ? { color: 'var(--wesam-blue)' }
                      : { backgroundColor: 'rgba(255, 255, 255, 0.1)' }
                  }
                >
                  {t('auth.signup')}
                </button>
              </div>
            </div>
          </div>

          {/* Demo Access Banner */}
          {mode === 'login' && (
            <div
              className="mb-4 p-3 rounded-3"
              style={{
                backgroundColor: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.25)',
              }}
            >
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                <div>
                  <div className="text-white fw-semibold small mb-1">
                    {language === 'ar' ? '🎓 حساب تجريبي للطالب' : '🎓 Student Demo Account'}
                  </div>
                  <div className="text-white small" style={{ opacity: 0.8, fontFamily: 'monospace' }}>
                    student@demo.com · password123
                  </div>
                </div>
                <button
                  type="button"
                  onClick={loginWithDemo}
                  className="btn btn-light btn-sm fw-semibold px-3"
                  style={{ color: 'var(--wesam-blue)', whiteSpace: 'nowrap' }}
                >
                  {language === 'ar' ? 'دخول سريع' : 'Quick Login'}
                </button>
              </div>
            </div>
          )}

          {/* Form - Bootstrap Form */}
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="alert mb-3 p-3 rounded" style={{ backgroundColor: 'rgba(220,53,69,0.2)', border: '1px solid rgba(220,53,69,0.4)', color: 'white' }}>
                {error}
              </div>
            )}
            {mode === 'signup' && (
              <>
                <div className="mb-3">
                  <label className="form-label small text-white" style={{ opacity: 0.9 }}>
                    {language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <div className="position-relative">
                    <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem', opacity: 0.6 }}>
                      <User style={{ width: '20px', height: '20px', color: 'white' }} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg ps-5 text-white"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={language === 'ar' ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                      required
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: 'white',
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.outline = 'none';
                        e.currentTarget.style.boxShadow = '0 0 0 0.25rem rgba(255, 255, 255, 0.5)';
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small text-white" style={{ opacity: 0.9 }}>
                    {language === 'ar' ? 'الجامعة' : 'University'}
                  </label>
                  <div className="position-relative">
                    <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem', opacity: 0.6 }}>
                      <Briefcase style={{ width: '20px', height: '20px', color: 'white' }} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg ps-5 text-white"
                      value={formData.university}
                      onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                      placeholder={language === 'ar' ? 'مثال: جامعة الملك سعود' : 'e.g., King Saud University'}
                      required
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small text-white" style={{ opacity: 0.9 }}>
                    {language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                  </label>
                  <div className="position-relative">
                    <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem', opacity: 0.6 }}>
                      <Lock style={{ width: '20px', height: '20px', color: 'white' }} />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-control form-control-lg ps-5 text-white"
                      value={formData.password_confirmation}
                      onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
                      placeholder="••••••••"
                      required
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white' }}
                    />
                  </div>
                </div>
              </>
            )}

            <div className="mb-3">
              <label className="form-label small text-white" style={{ opacity: 0.9 }}>
                {t('auth.email')}
              </label>
              <div className="position-relative">
                <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem', opacity: 0.6 }}>
                  <Mail style={{ width: '20px', height: '20px', color: 'white' }} />
                </span>
                <input
                  type="email"
                  className="form-control form-control-lg ps-5 text-white"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="student@university.edu"
                  required
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: 'white',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.outline = 'none';
                    e.currentTarget.style.boxShadow = '0 0 0 0.25rem rgba(255, 255, 255, 0.5)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label small text-white" style={{ opacity: 0.9 }}>
                {t('auth.password')}
              </label>
              <div className="position-relative">
                <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem', opacity: 0.6 }}>
                  <Lock style={{ width: '20px', height: '20px', color: 'white' }} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control form-control-lg ps-5 pe-5 text-white"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  required
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: 'white',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.outline = 'none';
                    e.currentTarget.style.boxShadow = '0 0 0 0.25rem rgba(255, 255, 255, 0.5)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="btn btn-link position-absolute top-50 translate-middle-y text-decoration-none"
                  style={{ right: '0.5rem', color: 'rgba(255, 255, 255, 0.6)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'white')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)')}
                >
                  {showPassword ? <EyeOff style={{ width: '20px', height: '20px' }} /> : <Eye style={{ width: '20px', height: '20px' }} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-light btn-lg w-100 fw-semibold shadow-lg"
              style={{ color: 'var(--wesam-blue)', opacity: loading ? 0.7 : 1 }}
            >
              {loading
                ? (language === 'ar' ? 'جارٍ التحميل...' : 'Please wait...')
                : (mode === 'login' ? t('auth.login') : t('auth.signup'))}
            </button>

            {mode === 'login' && (
              <div className="text-center mt-3">
                <Link to="/forgot-password" className="small text-white text-decoration-none" style={{ opacity: 0.7 }}>
                  {t('auth.forgot')}
                </Link>
              </div>
            )}
          </form>
        </motion.div>

        {/* Benefits - Bootstrap Cards */}
        <div className="mt-4">
          <div className="mb-3">
            <div className="d-flex align-items-center gap-3 text-white">
              <div
                className="rounded d-flex align-items-center justify-content-center"
                style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(4px)',
                }}
              >
                ✨
              </div>
              <div>
                <p className="fw-semibold mb-0">{language === 'ar' ? 'بناء المهارات' : 'Build Skills'}</p>
                <p className="small mb-0" style={{ opacity: 0.7 }}>
                  {language === 'ar' ? 'اكتسب خبرة عملية' : 'Gain practical experience'}
                </p>
              </div>
            </div>
          </div>
          <div className="mb-3">
            <div className="d-flex align-items-center gap-3 text-white">
              <div
                className="rounded d-flex align-items-center justify-content-center"
                style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(4px)',
                }}
              >
                💼
              </div>
              <div>
                <p className="fw-semibold mb-0">{language === 'ar' ? 'كسب المال' : 'Earn Money'}</p>
                <p className="small mb-0" style={{ opacity: 0.7 }}>
                  {language === 'ar' ? 'احصل على تعويض عادل' : 'Get paid fairly'}
                </p>
              </div>
            </div>
          </div>
          <div>
            <div className="d-flex align-items-center gap-3 text-white">
              <div
                className="rounded d-flex align-items-center justify-content-center"
                style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(4px)',
                }}
              >
                <Award style={{ width: '24px', height: '24px' }} />
              </div>
              <div>
                <p className="fw-semibold mb-0">{language === 'ar' ? 'احصل على شارات' : 'Earn Badges'}</p>
                <p className="small mb-0" style={{ opacity: 0.7 }}>
                  {language === 'ar' ? 'بناء ملف موثق' : 'Build verified portfolio'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
