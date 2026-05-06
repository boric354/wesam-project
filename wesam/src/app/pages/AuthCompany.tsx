/**
 * MVC MAPPING - Company Authentication
 * Route: /auth/company (GET, POST)
 * Controller: AuthController@companyLogin, AuthController@companyRegister
 * Model: Company { id, company_name, contact_name, email, password, industry, created_at }
 * View: AuthCompany.tsx (Bootstrap 5 Form)
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { LanguageToggle } from '../components/LanguageToggle';
import { motion } from 'motion/react';
import { Award, Building2, Mail, Lock, User, ArrowLeft, Eye, EyeOff, Briefcase } from 'lucide-react';

export default function AuthCompany() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    password: '',
    industry: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // POST /api/auth/company/login or /api/auth/company/register
    navigate('/company');
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-4"
      style={{
        background: 'linear-gradient(135deg, var(--wesam-green), var(--wesam-green-dark), var(--wesam-green))',
        position: 'relative',
      }}
    >
      {/* Decorative Background */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{ opacity: 0.1, pointerEvents: 'none' }}>
        <div
          className="position-absolute rounded-circle"
          style={{
            top: 0,
            left: 0,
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
            right: 0,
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
              <Building2 style={{ width: '32px', height: '32px', color: 'white' }} />
            </div>
            <div className="text-start">
              <h1 className="h2 fw-bold text-white mb-0">{t('auth.company.title')}</h1>
              <p className="mb-0 text-white" style={{ opacity: 0.8 }}>
                {t('auth.company.subtitle')}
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
          {/* Mode Switcher - Bootstrap Grid */}
          <div className="p-1 mb-4 rounded" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
            <div className="row g-2">
              <div className="col-6">
                <button
                  onClick={() => setMode('login')}
                  className={`btn w-100 ${mode === 'login' ? 'btn-light fw-semibold shadow' : 'btn-link text-white text-decoration-none'}`}
                  style={
                    mode === 'login'
                      ? { color: 'var(--wesam-green)' }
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
                      ? { color: 'var(--wesam-green)' }
                      : { backgroundColor: 'rgba(255, 255, 255, 0.1)' }
                  }
                >
                  {t('auth.signup')}
                </button>
              </div>
            </div>
          </div>

          {/* Form - Bootstrap Form */}
          <form onSubmit={handleSubmit}>
            {mode === 'signup' && (
              <>
                <div className="mb-3">
                  <label className="form-label small text-white" style={{ opacity: 0.9 }}>
                    {language === 'ar' ? 'اسم الشركة' : 'Company Name'}
                  </label>
                  <div className="position-relative">
                    <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem', opacity: 0.6 }}>
                      <Building2 style={{ width: '20px', height: '20px', color: 'white' }} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg ps-5 text-white"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder={language === 'ar' ? 'أدخل اسم الشركة' : 'Enter company name'}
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
                    {language === 'ar' ? 'اسم الشخص المسؤول' : 'Contact Person'}
                  </label>
                  <div className="position-relative">
                    <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem', opacity: 0.6 }}>
                      <User style={{ width: '20px', height: '20px', color: 'white' }} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg ps-5 text-white"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      placeholder={language === 'ar' ? 'الاسم الكامل' : 'Full name'}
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
                    {language === 'ar' ? 'القطاع' : 'Industry'}
                  </label>
                  <div className="position-relative">
                    <span className="position-absolute top-50 translate-middle-y" style={{ left: '1rem', opacity: 0.6 }}>
                      <Briefcase style={{ width: '20px', height: '20px', color: 'white' }} />
                    </span>
                    <input
                      type="text"
                      className="form-control form-control-lg ps-5 text-white"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      placeholder={language === 'ar' ? 'مثال: تقنية المعلومات' : 'e.g., Technology'}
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
                  placeholder="hr@company.com"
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
              className="btn btn-light btn-lg w-100 fw-semibold shadow-lg"
              style={{ color: 'var(--wesam-green)' }}
            >
              {mode === 'login' ? t('auth.login') : t('auth.signup')}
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

        {/* Benefits */}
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
                🎯
              </div>
              <div>
                <p className="fw-semibold mb-0">{language === 'ar' ? 'وصول سريع للمواهب' : 'Quick Access to Talent'}</p>
                <p className="small mb-0" style={{ opacity: 0.7 }}>
                  {language === 'ar' ? 'ابحث عن طلاب مؤهلين' : 'Find qualified students'}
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
                ⚡
              </div>
              <div>
                <p className="fw-semibold mb-0">{language === 'ar' ? 'إنجاز سريع' : 'Fast Delivery'}</p>
                <p className="small mb-0" style={{ opacity: 0.7 }}>
                  {language === 'ar' ? 'مشاريع قصيرة المدى' : 'Short-term projects'}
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
                <p className="fw-semibold mb-0">{language === 'ar' ? 'إدارة سهلة' : 'Easy Management'}</p>
                <p className="small mb-0" style={{ opacity: 0.7 }}>
                  {language === 'ar' ? 'لوحة تحكم شاملة' : 'Comprehensive dashboard'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
