import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { LanguageToggle } from './LanguageToggle';
import { Award, User, LayoutDashboard, UserCircle, Settings, LogOut, ChevronDown, Bell, MessageSquare } from 'lucide-react';

// Mock unread counts — in production these come from a context/API
const UNREAD_NOTIFS = 3;
const UNREAD_MESSAGES = 2;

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

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');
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
              width: '40px', height: '40px',
              background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <Award className="text-white" style={{ width: '24px', height: '24px' }} />
          </div>
          <span className="fw-bold fs-4" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'وسام' : 'Wesam'}
          </span>
        </Link>

        {/* Landing Nav */}
        {variant === 'landing' && (
          <div className="navbar-nav mx-auto d-none d-lg-flex gap-4">
            {[
              { to: '/student', label: { en: 'Find Tasks', ar: 'ابحث عن مهام' } },
              { to: '/how-it-works', label: { en: 'How It Works', ar: 'كيف يعمل' } },
              { to: '/about', label: { en: 'About', ar: 'من نحن' } },
              { to: '/contact', label: { en: 'Contact', ar: 'اتصل بنا' } },
            ].map(link => (
              <Link key={link.to} to={link.to} className="nav-link fw-medium"
                style={{ color: isActive(link.to) ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
                {language === 'ar' ? link.label.ar : link.label.en}
              </Link>
            ))}
          </div>
        )}

        {/* Student Dashboard Nav */}
        {variant === 'dashboard' && effectiveRole === 'student' && (
          <div className="navbar-nav mx-auto d-none d-lg-flex gap-3 align-items-center">
            {[
              { to: '/student', label: { en: 'Dashboard', ar: 'لوحة التحكم' }, exact: true },
              { to: '/tasks', label: { en: 'Tasks', ar: 'المهام' } },
              { to: '/applications', label: { en: 'Applications', ar: 'طلباتي' } },
              { to: '/student/passport', label: { en: 'Passport', ar: 'الجواز' } },
              { to: '/sit-tool', label: { en: 'SIT Tool', ar: 'أداة SIT' } },
              { to: '/earnings', label: { en: 'Earnings', ar: 'أرباحي' } },
            ].map(link => {
              const active = link.exact
                ? location.pathname === link.to
                : isActive(link.to);
              const isPassport = link.to === '/student/passport';
              return (
                <Link key={link.to} to={link.to} className="nav-link fw-medium d-flex align-items-center gap-1"
                  style={{
                    color: active ? 'var(--wesam-blue)' : 'var(--foreground)',
                    backgroundColor: isPassport && active ? '#EFF6FF' : isPassport ? '#F5F3FF' : 'transparent',
                    borderRadius: '0.4rem',
                    padding: isPassport ? '4px 10px' : undefined,
                    fontWeight: isPassport ? 600 : undefined,
                  }}>
                  {isPassport && <Award style={{ width: '13px', height: '13px', color: isPassport ? '#7C3AED' : undefined }} />}
                  {language === 'ar' ? link.label.ar : link.label.en}
                </Link>
              );
            })}
          </div>
        )}

        {/* Company Dashboard Nav */}
        {variant === 'dashboard' && effectiveRole === 'company' && (
          <div className="navbar-nav mx-auto d-none d-lg-flex gap-3">
            {[
              { to: '/company', label: { en: 'Dashboard', ar: 'لوحة التحكم' }, exact: true },
              { to: '/company/tasks/create', label: { en: 'Post Task', ar: 'نشر مهمة' } },
              { to: '/company/students', label: { en: 'Students', ar: 'الطلاب' } },
              { to: '/company/top-students', label: { en: 'Top Rated', ar: 'الأفضل' } },
              { to: '/company/completed', label: { en: 'Completed', ar: 'المكتملة' } },
            ].map(link => (
              <Link key={link.to} to={link.to} className="nav-link fw-medium"
                style={{ color: (link.exact ? location.pathname === link.to : isActive(link.to)) ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
                {language === 'ar' ? link.label.ar : link.label.en}
              </Link>
            ))}
          </div>
        )}

        {/* Right Side */}
        <div className="d-flex align-items-center gap-2">
          <LanguageToggle />

          {variant === 'landing' ? (
            <Link to="/role-selection" className="text-decoration-none">
              <button className="btn btn-primary px-4 py-2 fw-medium shadow-sm"
                style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)' }}>
                {t('nav.login')}
              </button>
            </Link>
          ) : (
            <>
              {/* Messages Icon */}
              <Link to="/messages" className="position-relative d-flex align-items-center justify-content-center text-decoration-none"
                style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: isActive('/messages') ? '#EFF6FF' : 'transparent', border: '1px solid var(--border)', transition: 'background-color 0.15s' }}
                onMouseEnter={e => { if (!isActive('/messages')) (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--wesam-bg)'; }}
                onMouseLeave={e => { if (!isActive('/messages')) (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}>
                <MessageSquare style={{ width: '17px', height: '17px', color: isActive('/messages') ? 'var(--wesam-blue)' : 'var(--muted-foreground)' }} />
                {UNREAD_MESSAGES > 0 && (
                  <span className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                    style={{ width: '16px', height: '16px', backgroundColor: '#EF4444', color: 'white', fontSize: '0.6rem', fontWeight: 700, top: '-2px', right: '-2px', border: '2px solid white' }}>
                    {UNREAD_MESSAGES}
                  </span>
                )}
              </Link>

              {/* Notifications Bell */}
              <Link to="/notifications" className="position-relative d-flex align-items-center justify-content-center text-decoration-none"
                style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: isActive('/notifications') ? '#EFF6FF' : 'transparent', border: '1px solid var(--border)', transition: 'background-color 0.15s' }}
                onMouseEnter={e => { if (!isActive('/notifications')) (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--wesam-bg)'; }}
                onMouseLeave={e => { if (!isActive('/notifications')) (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}>
                <Bell style={{ width: '17px', height: '17px', color: isActive('/notifications') ? 'var(--wesam-blue)' : 'var(--muted-foreground)' }} />
                {UNREAD_NOTIFS > 0 && (
                  <span className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                    style={{ width: '16px', height: '16px', backgroundColor: '#EF4444', color: 'white', fontSize: '0.6rem', fontWeight: 700, top: '-2px', right: '-2px', border: '2px solid white' }}>
                    {UNREAD_NOTIFS}
                  </span>
                )}
              </Link>

              {/* Profile Dropdown */}
              <div className="position-relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
                  className="btn btn-link text-decoration-none d-flex align-items-center gap-2 p-2 rounded"
                  style={{ backgroundColor: isDropdownOpen ? 'var(--wesam-bg)' : 'transparent' }}>
                  <div className="rounded-circle d-flex align-items-center justify-content-center text-white"
                    style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', flexShrink: 0 }}>
                    <User style={{ width: '18px', height: '18px' }} />
                  </div>
                  <ChevronDown style={{
                    width: '15px', height: '15px', color: 'var(--muted-foreground)',
                    transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s',
                  }} />
                </button>

                {isDropdownOpen && (
                  <div className="position-absolute bg-white border rounded shadow-lg overflow-hidden"
                    style={{ right: 0, top: '3.2rem', width: '14rem', borderColor: 'var(--border)', animation: 'fadeIn 0.2s ease-in-out', zIndex: 1000 }}>
                    <div className="px-3 py-3 border-bottom" style={{ backgroundColor: 'var(--wesam-bg)', borderColor: 'var(--border)' }}>
                      <p className="fw-semibold mb-0 small" style={{ color: 'var(--foreground)' }}>
                        {user?.name ?? (effectiveRole === 'company' ? 'Company' : 'Student')}
                      </p>
                      <p className="small mb-0" style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem' }}>
                        {effectiveRole === 'company'
                          ? (language === 'ar' ? 'شركة' : 'Company')
                          : (language === 'ar' ? 'طالب' : 'Student')}
                      </p>
                    </div>

                    {[
                      { to: effectiveRole === 'company' ? '/company' : '/student', icon: <LayoutDashboard style={{ width: '15px', height: '15px' }} />, label: t('nav.dashboard') },
                      { to: effectiveRole === 'company' ? '/company/profile' : '/student/profile', icon: <UserCircle style={{ width: '15px', height: '15px' }} />, label: t('nav.profile') },
                      ...(effectiveRole === 'student' ? [{ to: '/student/passport', icon: <Award style={{ width: '15px', height: '15px' }} />, label: language === 'ar' ? 'جواز المهارات' : 'Skills Passport' }] : []),
                      { to: '/settings', icon: <Settings style={{ width: '15px', height: '15px' }} />, label: language === 'ar' ? 'الإعدادات' : 'Settings' },
                    ].map(item => (
                      <Link key={item.to} to={item.to}
                        className="d-flex align-items-center gap-3 px-3 py-2 text-decoration-none"
                        style={{ color: 'var(--foreground)' }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--wesam-bg)')}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
                        {item.icon}
                        <span className="small">{item.label}</span>
                      </Link>
                    ))}

                    <div className="border-top" style={{ borderColor: 'var(--border)' }}>
                      <button onClick={handleLogout}
                        className="d-flex align-items-center gap-3 px-3 py-2 text-decoration-none w-100 border-0 bg-transparent text-start"
                        style={{ color: 'var(--wesam-red)', cursor: 'pointer' }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#fef2f2')}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}>
                        <LogOut style={{ width: '15px', height: '15px' }} />
                        <span className="small">{t('nav.logout')}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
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
