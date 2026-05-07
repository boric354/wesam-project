import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { LanguageToggle } from './LanguageToggle';
import {
  Award, User, LayoutDashboard, UserCircle, Settings, LogOut,
  ChevronDown, Bell, MessageSquare, CheckCircle, DollarSign,
  ArrowUpRight, RefreshCw, Menu, X,
} from 'lucide-react';

const UNREAD_NOTIFS = 3;
const UNREAD_MESSAGES = 2;

const PREVIEW_NOTIFS = [
  { icon: <DollarSign style={{ width: '14px', height: '14px' }} />, color: '#059669', bg: '#F0FDF4', title: { en: 'Payment Released', ar: 'تم إصدار الدفعة' }, body: { en: 'TechVision released 1,140 SAR', ar: 'أصدرت TechVision مبلغ 1,140 ريال' }, time: '5m', read: false },
  { icon: <CheckCircle style={{ width: '14px', height: '14px' }} />, color: '#059669', bg: '#F0FDF4', title: { en: 'Work Approved', ar: 'تمت الموافقة' }, body: { en: 'FinTech Arabia approved your work', ar: 'وافقت FinTech Arabia على عملك' }, time: '1h', read: false },
  { icon: <RefreshCw style={{ width: '14px', height: '14px' }} />, color: '#D97706', bg: '#FFF7ED', title: { en: 'Revision Requested', ar: 'طُلبت مراجعة' }, body: { en: 'Creative Studios: check feedback', ar: 'Creative Studios: راجع الملاحظات' }, time: '2h', read: true },
];

const PREVIEW_MESSAGES = [
  { name: 'TechVision Saudi', last: { en: 'Can you share your portfolio?', ar: 'هل يمكنك مشاركة محفظتك؟' }, time: '2m', unread: 2 },
  { name: 'Green Energy KSA', last: { en: 'The design looks perfect!', ar: 'التصميم رائع!' }, time: '1h', unread: 0 },
];

interface NavbarProps {
  variant?: 'landing' | 'dashboard';
  userRole?: 'student' | 'company';
}

type OpenPanel = 'messages' | 'notifications' | 'profile' | null;

export function Navbar({ variant = 'landing', userRole }: NavbarProps) {
  const { t, language } = useLanguage();
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const ar = language === 'ar';

  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + '/');
  const effectiveRole = role ?? userRole;

  const toggle = (panel: OpenPanel) =>
    setOpenPanel(prev => (prev === panel ? null : panel));

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenPanel(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    setOpenPanel(null);
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    setOpenPanel(null);
    setMobileOpen(false);
    logout();
    navigate('/role-selection', { replace: true });
  };

  // ── Landing nav links ──────────────────────────────────────────────────────
  const landingLinks = [
    { to: '/role-selection', label: { en: 'Find Tasks', ar: 'ابحث عن مهام' } },
    { to: '/how-it-works', label: { en: 'How It Works', ar: 'كيف يعمل' } },
    { to: '/about', label: { en: 'About', ar: 'من نحن' } },
    { to: '/contact', label: { en: 'Contact', ar: 'اتصل بنا' } },
  ];

  // ── Student dashboard links ────────────────────────────────────────────────
  const studentLinks = [
    { to: '/student', label: { en: 'Dashboard', ar: 'لوحة التحكم' }, exact: true },
    { to: '/tasks', label: { en: 'Tasks', ar: 'المهام' } },
    { to: '/applications', label: { en: 'Applications', ar: 'طلباتي' } },
    { to: '/student/passport', label: { en: 'Passport', ar: 'الجواز' }, passport: true },
    { to: '/sit-tool', label: { en: 'SIT Tool', ar: 'أداة SIT' } },
    { to: '/earnings', label: { en: 'Earnings', ar: 'أرباحي' } },
  ];

  // ── Company dashboard links ────────────────────────────────────────────────
  const companyLinks = [
    { to: '/company', label: { en: 'Dashboard', ar: 'لوحة التحكم' }, exact: true },
    { to: '/company/tasks/create', label: { en: 'Post Task', ar: 'نشر مهمة' } },
    { to: '/company/students', label: { en: 'Students', ar: 'الطلاب' } },
    { to: '/company/top-students', label: { en: 'Top Rated', ar: 'الأفضل' } },
    { to: '/company/completed', label: { en: 'Completed', ar: 'المكتملة' } },
  ];

  const activeLinks =
    variant === 'landing'
      ? landingLinks
      : effectiveRole === 'student'
      ? studentLinks
      : companyLinks;

  // ── Icon toggle button ─────────────────────────────────────────────────────
  const IconBtn = ({
    panel, icon, badge,
    activeColor = 'var(--wesam-blue)', activeBg = '#EFF6FF',
  }: {
    panel: OpenPanel; icon: React.ReactNode; badge?: number;
    activeColor?: string; activeBg?: string;
  }) => {
    const active = openPanel === panel;
    return (
      <button
        onClick={() => toggle(panel)}
        className="position-relative d-flex align-items-center justify-content-center"
        style={{
          width: '38px', height: '38px', borderRadius: '50%',
          backgroundColor: active ? activeBg : 'transparent',
          border: '1px solid var(--border)',
          outline: 'none', cursor: 'pointer', flexShrink: 0,
          transition: 'background-color 0.15s, transform 0.15s',
          transform: active ? 'scale(0.88)' : 'scale(1)',
        }}
        onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--wesam-bg)'; }}
        onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
      >
        <span style={{ color: active ? activeColor : 'var(--muted-foreground)', display: 'flex' }}>{icon}</span>
        {badge != null && badge > 0 && (
          <span className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: '16px', height: '16px', backgroundColor: '#EF4444',
              color: 'white', fontSize: '0.6rem', fontWeight: 700,
              top: '-2px', right: '-2px', border: '2px solid white',
              transition: 'transform 0.15s',
              transform: active ? 'scale(0)' : 'scale(1)',
            }}>
            {badge}
          </span>
        )}
      </button>
    );
  };

  return (
    <nav
      ref={navRef}
      className="navbar bg-white border-bottom shadow-sm sticky-top"
      style={{ borderColor: 'var(--border)', zIndex: 1100 }}
    >
      <div className="container-fluid px-3 px-md-4" style={{ minHeight: '60px' }}>

        {/* ── Logo ──────────────────────────────────────────────────────────── */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2 text-decoration-none">
          <div className="rounded d-flex align-items-center justify-content-center"
            style={{ width: '38px', height: '38px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', flexShrink: 0 }}>
            <Award className="text-white" style={{ width: '22px', height: '22px' }} />
          </div>
          <span className="fw-bold fs-5" style={{ color: 'var(--foreground)' }}>
            {ar ? 'وسام' : 'Wesam'}
          </span>
        </Link>

        {/* ── Desktop Nav Links ─────────────────────────────────────────────── */}
        <div className="navbar-nav mx-auto d-none d-lg-flex gap-1 align-items-center" style={{ flexDirection: 'row' }}>
          {activeLinks.map(link => {
            const active = (link as any).exact
              ? location.pathname === link.to
              : isActive(link.to);
            const isPassport = (link as any).passport;
            return (
              <Link key={link.to} to={link.to}
                className="nav-link fw-medium d-flex align-items-center gap-1 px-3 py-2"
                style={{
                  color: active ? 'var(--wesam-blue)' : 'var(--foreground)',
                  backgroundColor: isPassport
                    ? (active ? '#EFF6FF' : '#F5F3FF')
                    : active ? 'var(--wesam-bg)' : 'transparent',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: isPassport ? 600 : 500,
                  transition: 'background-color 0.15s, color 0.15s',
                }}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--wesam-bg)'; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = isPassport ? '#F5F3FF' : 'transparent'; }}>
                {isPassport && <Award style={{ width: '13px', height: '13px', color: '#7C3AED' }} />}
                {ar ? link.label.ar : link.label.en}
              </Link>
            );
          })}
        </div>

        {/* ── Right Side ───────────────────────────────────────────────────── */}
        <div className="d-flex align-items-center gap-2">
          <div className="d-none d-sm-flex">
            <LanguageToggle />
          </div>

          {variant === 'landing' ? (
            <>
              {/* Desktop login CTA */}
              <Link to="/role-selection" className="text-decoration-none d-none d-sm-block">
                <button className="btn btn-primary px-4 py-2 fw-medium"
                  style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)', fontSize: '0.875rem' }}>
                  {t('nav.login')}
                </button>
              </Link>
              {/* Mobile hamburger */}
              <button
                className="d-lg-none d-flex align-items-center justify-content-center border-0 rounded"
                onClick={() => setMobileOpen(o => !o)}
                style={{ width: '38px', height: '38px', backgroundColor: mobileOpen ? 'var(--wesam-bg)' : 'transparent', cursor: 'pointer', outline: 'none', flexShrink: 0 }}>
                {mobileOpen
                  ? <X style={{ width: '20px', height: '20px', color: 'var(--foreground)' }} />
                  : <Menu style={{ width: '20px', height: '20px', color: 'var(--foreground)' }} />}
              </button>
            </>
          ) : (
            <>
              {/* ── Messages Toggle ──────────────────────────────────────── */}
              <div className="position-relative">
                <IconBtn panel="messages" icon={<MessageSquare style={{ width: '17px', height: '17px' }} />} badge={UNREAD_MESSAGES} />
                {openPanel === 'messages' && (
                  <div className="position-absolute bg-white border shadow-lg"
                    style={{ right: 0, top: '3rem', width: '320px', borderColor: 'var(--border)', borderRadius: '0.875rem', overflow: 'hidden', animation: 'panelIn 0.18s ease-out', zIndex: 1200 }}>
                    <div className="d-flex align-items-center justify-content-between px-3 py-2 border-bottom"
                      style={{ backgroundColor: 'var(--wesam-bg)', borderColor: 'var(--border)' }}>
                      <span className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{ar ? 'الرسائل' : 'Messages'}</span>
                      <span className="badge rounded-pill" style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', fontSize: '0.65rem' }}>
                        {UNREAD_MESSAGES} {ar ? 'جديد' : 'new'}
                      </span>
                    </div>
                    {PREVIEW_MESSAGES.map((msg, i) => (
                      <Link key={i} to="/messages"
                        className="d-flex align-items-start gap-3 px-3 py-2 text-decoration-none"
                        style={{ borderBottom: i < PREVIEW_MESSAGES.length - 1 ? '1px solid var(--border)' : 'none', backgroundColor: msg.unread > 0 ? '#FAFEFF' : 'white' }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--wesam-bg)')}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = msg.unread > 0 ? '#FAFEFF' : 'white')}>
                        <div className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 fw-bold"
                          style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', color: 'white', fontSize: '0.9rem' }}>
                          {msg.name.charAt(0)}
                        </div>
                        <div className="flex-fill overflow-hidden">
                          <div className="d-flex align-items-center justify-content-between">
                            <span className="fw-semibold" style={{ fontSize: '0.78rem', color: 'var(--foreground)' }}>{msg.name}</span>
                            <div className="d-flex align-items-center gap-1">
                              <span style={{ fontSize: '0.65rem', color: 'var(--muted-foreground)' }}>{msg.time}</span>
                              {msg.unread > 0 && <span className="badge rounded-pill" style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', fontSize: '0.6rem' }}>{msg.unread}</span>}
                            </div>
                          </div>
                          <div className="text-truncate" style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)', fontWeight: msg.unread > 0 ? 600 : 400 }}>
                            {ar ? msg.last.ar : msg.last.en}
                          </div>
                        </div>
                      </Link>
                    ))}
                    <Link to="/messages"
                      className="d-flex align-items-center justify-content-center gap-1 py-2 text-decoration-none"
                      style={{ backgroundColor: 'var(--wesam-bg)', borderTop: '1px solid var(--border)', fontSize: '0.75rem', color: 'var(--wesam-blue)', fontWeight: 600 }}>
                      {ar ? 'عرض كل الرسائل' : 'View all messages'}
                      <ArrowUpRight style={{ width: '12px', height: '12px' }} />
                    </Link>
                  </div>
                )}
              </div>

              {/* ── Notifications Toggle ─────────────────────────────────── */}
              <div className="position-relative">
                <IconBtn panel="notifications" icon={<Bell style={{ width: '17px', height: '17px' }} />} badge={UNREAD_NOTIFS} />
                {openPanel === 'notifications' && (
                  <div className="position-absolute bg-white border shadow-lg"
                    style={{ right: 0, top: '3rem', width: '340px', borderColor: 'var(--border)', borderRadius: '0.875rem', overflow: 'hidden', animation: 'panelIn 0.18s ease-out', zIndex: 1200 }}>
                    <div className="d-flex align-items-center justify-content-between px-3 py-2 border-bottom"
                      style={{ backgroundColor: 'var(--wesam-bg)', borderColor: 'var(--border)' }}>
                      <span className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{ar ? 'الإشعارات' : 'Notifications'}</span>
                      <span className="badge rounded-pill" style={{ backgroundColor: '#EF4444', color: 'white', fontSize: '0.65rem' }}>
                        {UNREAD_NOTIFS} {ar ? 'غير مقروء' : 'unread'}
                      </span>
                    </div>
                    {PREVIEW_NOTIFS.map((n, i) => (
                      <Link key={i} to="/notifications"
                        className="d-flex align-items-start gap-3 px-3 py-2 text-decoration-none"
                        style={{ borderBottom: i < PREVIEW_NOTIFS.length - 1 ? '1px solid var(--border)' : 'none', backgroundColor: !n.read ? '#FAFEFF' : 'white' }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--wesam-bg)')}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = !n.read ? '#FAFEFF' : 'white')}>
                        <div className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                          style={{ width: '32px', height: '32px', backgroundColor: n.bg, color: n.color }}>
                          {n.icon}
                        </div>
                        <div className="flex-fill">
                          <div className="d-flex align-items-center gap-1 mb-0">
                            {!n.read && <div className="rounded-circle flex-shrink-0" style={{ width: '6px', height: '6px', backgroundColor: 'var(--wesam-blue)' }} />}
                            <span className="fw-semibold" style={{ fontSize: '0.75rem', color: 'var(--foreground)' }}>{ar ? n.title.ar : n.title.en}</span>
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)', lineHeight: 1.4 }}>{ar ? n.body.ar : n.body.en}</div>
                          <div style={{ fontSize: '0.65rem', color: 'var(--muted-foreground)' }}>{n.time} ago</div>
                        </div>
                      </Link>
                    ))}
                    <Link to="/notifications"
                      className="d-flex align-items-center justify-content-center gap-1 py-2 text-decoration-none"
                      style={{ backgroundColor: 'var(--wesam-bg)', borderTop: '1px solid var(--border)', fontSize: '0.75rem', color: 'var(--wesam-blue)', fontWeight: 600 }}>
                      {ar ? 'عرض كل الإشعارات' : 'View all notifications'}
                      <ArrowUpRight style={{ width: '12px', height: '12px' }} />
                    </Link>
                  </div>
                )}
              </div>

              {/* ── Profile Dropdown ─────────────────────────────────────── */}
              <div className="position-relative">
                <button
                  onClick={() => toggle('profile')}
                  className="btn btn-link text-decoration-none d-flex align-items-center gap-2 p-2 rounded border-0"
                  style={{ backgroundColor: openPanel === 'profile' ? 'var(--wesam-bg)' : 'transparent', outline: 'none' }}>
                  <div className="rounded-circle d-flex align-items-center justify-content-center text-white"
                    style={{ width: '34px', height: '34px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', flexShrink: 0 }}>
                    <User style={{ width: '16px', height: '16px' }} />
                  </div>
                  <ChevronDown className="d-none d-sm-block" style={{
                    width: '15px', height: '15px', color: 'var(--muted-foreground)',
                    transform: openPanel === 'profile' ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s',
                  }} />
                </button>
                {openPanel === 'profile' && (
                  <div className="position-absolute bg-white border shadow-lg overflow-hidden"
                    style={{ right: 0, top: '3.2rem', width: '14rem', borderColor: 'var(--border)', animation: 'panelIn 0.18s ease-out', zIndex: 1200, borderRadius: '0.875rem' }}>
                    <div className="px-3 py-3 border-bottom" style={{ backgroundColor: 'var(--wesam-bg)', borderColor: 'var(--border)' }}>
                      <p className="fw-semibold mb-0 small" style={{ color: 'var(--foreground)' }}>
                        {user?.name ?? (effectiveRole === 'company' ? 'Company' : 'Student')}
                      </p>
                      <p className="small mb-0" style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem' }}>
                        {effectiveRole === 'company' ? (ar ? 'شركة' : 'Company') : (ar ? 'طالب' : 'Student')}
                      </p>
                    </div>
                    {[
                      { to: effectiveRole === 'company' ? '/company' : '/student', icon: <LayoutDashboard style={{ width: '15px', height: '15px' }} />, label: t('nav.dashboard') },
                      { to: effectiveRole === 'company' ? '/company/profile' : '/student/profile', icon: <UserCircle style={{ width: '15px', height: '15px' }} />, label: t('nav.profile') },
                      ...(effectiveRole === 'student' ? [{ to: '/student/passport', icon: <Award style={{ width: '15px', height: '15px' }} />, label: ar ? 'جواز المهارات' : 'Skills Passport' }] : []),
                      { to: '/settings', icon: <Settings style={{ width: '15px', height: '15px' }} />, label: ar ? 'الإعدادات' : 'Settings' },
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
                        className="d-flex align-items-center gap-3 px-3 py-2 w-100 border-0 bg-transparent text-start"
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

              {/* Mobile hamburger (dashboard) */}
              <button
                className="d-lg-none d-flex align-items-center justify-content-center border-0 rounded"
                onClick={() => setMobileOpen(o => !o)}
                style={{ width: '36px', height: '36px', backgroundColor: mobileOpen ? 'var(--wesam-bg)' : 'transparent', cursor: 'pointer', outline: 'none', flexShrink: 0 }}>
                {mobileOpen
                  ? <X style={{ width: '18px', height: '18px', color: 'var(--foreground)' }} />
                  : <Menu style={{ width: '18px', height: '18px', color: 'var(--foreground)' }} />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── Mobile Menu ───────────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="d-lg-none bg-white border-top"
          style={{ borderColor: 'var(--border)', animation: 'mobileMenuIn 0.2s ease-out' }}>
          <div className="px-3 py-3 d-flex flex-column gap-1">
            {activeLinks.map(link => {
              const active = (link as any).exact
                ? location.pathname === link.to
                : isActive(link.to);
              return (
                <Link key={link.to} to={link.to}
                  className="d-flex align-items-center gap-2 px-3 py-2 text-decoration-none rounded fw-medium"
                  style={{
                    color: active ? 'var(--wesam-blue)' : 'var(--foreground)',
                    backgroundColor: active ? '#EFF6FF' : 'transparent',
                    fontSize: '0.9rem',
                  }}>
                  {(link as any).passport && <Award style={{ width: '14px', height: '14px', color: '#7C3AED' }} />}
                  {ar ? link.label.ar : link.label.en}
                </Link>
              );
            })}

            <div className="border-top mt-2 pt-2" style={{ borderColor: 'var(--border)' }}>
              <div className="d-sm-none mb-2">
                <LanguageToggle />
              </div>
              {variant === 'landing' && (
                <Link to="/role-selection" className="text-decoration-none">
                  <button className="btn btn-primary w-100 fw-medium"
                    style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)' }}>
                    {t('nav.login')}
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes panelIn {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes mobileMenuIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}
