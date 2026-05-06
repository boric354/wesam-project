import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { LanguageToggle } from './LanguageToggle';
import { Award, User, LayoutDashboard, UserCircle, Settings, LogOut, ChevronDown } from 'lucide-react';

interface NavbarProps {
  variant?: 'landing' | 'dashboard';
  userRole?: 'student' | 'company';
}

export function Navbar({ variant = 'landing', userRole }: NavbarProps) {
  const { t, language } = useLanguage();
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const effectiveRole = role ?? userRole;

  const handleLogout = () => {
    setIsDropdownOpen(false);
    logout();
    navigate('/role-selection', { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm sticky-top" style={{ borderColor: 'var(--border)', backdropFilter: 'blur(4px)' }}>
      <div className="container-fluid px-4">
        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2 text-decoration-none">
          <div
            className="rounded d-flex align-items-center justify-content-center"
            style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Award className="text-white" style={{ width: '24px', height: '24px' }} />
          </div>
          <span className="fw-bold fs-4" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'وسام' : 'Wesam'}
          </span>
        </Link>

        {/* Center Navigation Links */}
        {variant === 'landing' && (
          <div className="navbar-nav mx-auto d-none d-lg-flex gap-4">
            <Link to="/student" className="nav-link fw-medium" style={{ color: isActive('/student') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'ابحث عن مهام' : 'Find Tasks'}
            </Link>
            <Link to="/how-it-works" className="nav-link fw-medium" style={{ color: isActive('/how-it-works') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'كيف يعمل' : 'How It Works'}
            </Link>
            <Link to="/about" className="nav-link fw-medium" style={{ color: isActive('/about') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'من نحن' : 'About'}
            </Link>
            <Link to="/contact" className="nav-link fw-medium" style={{ color: isActive('/contact') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'اتصل بنا' : 'Contact'}
            </Link>
          </div>
        )}

        {/* Student Dashboard Navigation */}
        {variant === 'dashboard' && effectiveRole === 'student' && (
          <div className="navbar-nav mx-auto d-none d-lg-flex gap-4">
            <Link to="/student" className="nav-link fw-medium" style={{ color: isActive('/student') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
            </Link>
            <Link to="/tasks" className="nav-link fw-medium" style={{ color: isActive('/tasks') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'المهام المتاحة' : 'Available Tasks'}
            </Link>
            <Link to="/applications" className="nav-link fw-medium" style={{ color: isActive('/applications') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'طلباتي' : 'My Applications'}
            </Link>
            <Link to="/completed" className="nav-link fw-medium" style={{ color: isActive('/completed') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'المكتملة' : 'Completed'}
            </Link>
            <Link to="/earnings" className="nav-link fw-medium" style={{ color: isActive('/earnings') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'أرباحي' : 'Earnings'}
            </Link>
          </div>
        )}

        {/* Company Dashboard Navigation */}
        {variant === 'dashboard' && effectiveRole === 'company' && (
          <div className="navbar-nav mx-auto d-none d-lg-flex gap-4">
            <Link to="/company" className="nav-link fw-medium" style={{ color: isActive('/company') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'لوحة التحكم' : 'Dashboard'}
            </Link>
            <Link to="/company/tasks/create" className="nav-link fw-medium" style={{ color: isActive('/company/tasks/create') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'نشر مهمة' : 'Post Task'}
            </Link>
            <Link to="/company/top-students" className="nav-link fw-medium" style={{ color: isActive('/company/top-students') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'أفضل الطلاب' : 'Top Students'}
            </Link>
            <Link to="/company/completed" className="nav-link fw-medium" style={{ color: isActive('/company/completed') ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
              {language === 'ar' ? 'المشاريع المكتملة' : 'Completed'}
            </Link>
          </div>
        )}

        {/* Right Side */}
        <div className="d-flex align-items-center gap-3">
          <LanguageToggle />

          {variant === 'landing' ? (
            <Link to="/role-selection" className="text-decoration-none">
              <button className="btn btn-primary px-4 py-2 fw-medium shadow-sm" style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)' }}>
                {t('nav.login')}
              </button>
            </Link>
          ) : (
            <div className="position-relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
                className="btn btn-link text-decoration-none d-flex align-items-center gap-2 p-2 rounded"
                style={{ backgroundColor: isDropdownOpen ? 'var(--wesam-bg)' : 'transparent' }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center text-white"
                  style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))' }}
                >
                  <User style={{ width: '20px', height: '20px' }} />
                </div>
                <ChevronDown
                  style={{
                    width: '16px',
                    height: '16px',
                    color: 'var(--muted-foreground)',
                    transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s'
                  }}
                />
              </button>

              {isDropdownOpen && (
                <div
                  className="position-absolute bg-white border rounded shadow-lg overflow-hidden"
                  style={{ right: 0, top: '3.5rem', width: '14rem', borderColor: 'var(--border)', animation: 'fadeIn 0.2s ease-in-out', zIndex: 1000 }}
                >
                  <div className="px-3 py-3 border-bottom" style={{ backgroundColor: 'var(--wesam-bg)', borderColor: 'var(--border)' }}>
                    <p className="fw-semibold mb-0" style={{ color: 'var(--foreground)' }}>
                      {user?.name ?? (effectiveRole === 'company' ? 'Company' : 'Student')}
                    </p>
                    <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                      {effectiveRole === 'company'
                        ? (language === 'ar' ? 'شركة' : 'Company')
                        : (language === 'ar' ? 'طالب' : 'Student')}
                    </p>
                  </div>

                  <Link
                    to={effectiveRole === 'company' ? '/company' : '/student'}
                    className="d-flex align-items-center gap-3 px-3 py-3 text-decoration-none"
                    style={{ color: 'var(--foreground)' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--wesam-bg)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <LayoutDashboard style={{ width: '16px', height: '16px' }} />
                    {t('nav.dashboard')}
                  </Link>

                  <Link
                    to={effectiveRole === 'company' ? '/company/profile' : '/student/profile'}
                    className="d-flex align-items-center gap-3 px-3 py-3 text-decoration-none"
                    style={{ color: 'var(--foreground)' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--wesam-bg)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <UserCircle style={{ width: '16px', height: '16px' }} />
                    {t('nav.profile')}
                  </Link>

                  <Link
                    to="/settings"
                    className="d-flex align-items-center gap-3 px-3 py-3 text-decoration-none"
                    style={{ color: 'var(--foreground)' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--wesam-bg)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <Settings style={{ width: '16px', height: '16px' }} />
                    {language === 'ar' ? 'الإعدادات' : 'Settings'}
                  </Link>

                  <div className="border-top" style={{ borderColor: 'var(--border)' }}>
                    <button
                      onClick={handleLogout}
                      className="d-flex align-items-center gap-3 px-3 py-3 text-decoration-none w-100 border-0 bg-transparent text-start"
                      style={{ color: 'var(--wesam-red)', cursor: 'pointer' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <LogOut style={{ width: '16px', height: '16px' }} />
                      {t('nav.logout')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}
