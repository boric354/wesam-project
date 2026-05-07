import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Award, Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

export function Footer() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const cols = [
    {
      heading: ar ? 'للطلاب' : 'For Students',
      links: [
        { to: '/auth/student', label: ar ? 'إنشاء حساب' : 'Create Account' },
        { to: '/how-it-works', label: ar ? 'كيف يعمل' : 'How It Works' },
        { to: '/auth/student', label: ar ? 'تصفح المهام' : 'Browse Tasks' },
        { to: '/auth/student', label: ar ? 'جواز المهارات' : 'Skills Passport' },
      ],
    },
    {
      heading: ar ? 'للشركات' : 'For Companies',
      links: [
        { to: '/auth/company', label: ar ? 'انضم كشركة' : 'Join as Company' },
        { to: '/auth/company', label: ar ? 'نشر مهمة' : 'Post a Task' },
        { to: '/how-it-works', label: ar ? 'كيف يعمل' : 'How It Works' },
        { to: '/auth/company', label: ar ? 'دليل الطلاب' : 'Student Directory' },
      ],
    },
    {
      heading: ar ? 'الشركة' : 'Company',
      links: [
        { to: '/about', label: ar ? 'من نحن' : 'About Us' },
        { to: '/contact', label: ar ? 'اتصل بنا' : 'Contact' },
        { to: '/how-it-works', label: ar ? 'كيف يعمل' : 'How It Works' },
        { to: '/contact', label: ar ? 'الدعم' : 'Support' },
      ],
    },
  ];

  const socials = [
    { icon: <Twitter style={{ width: '18px', height: '18px' }} />, href: '#', label: 'Twitter' },
    { icon: <Linkedin style={{ width: '18px', height: '18px' }} />, href: '#', label: 'LinkedIn' },
    { icon: <Instagram style={{ width: '18px', height: '18px' }} />, href: '#', label: 'Instagram' },
    { icon: <Mail style={{ width: '18px', height: '18px' }} />, href: 'mailto:support@wesam.sa', label: 'Email' },
  ];

  return (
    <footer style={{ backgroundColor: '#0F172A', color: '#CBD5E1' }}>
      {/* Main footer body */}
      <div className="container py-5" style={{ maxWidth: '1200px' }}>
        <div className="row g-4">
          {/* Brand col */}
          <div className="col-lg-4 col-md-12 mb-2">
            <Link to="/" className="text-decoration-none d-flex align-items-center gap-2 mb-3">
              <div className="rounded d-flex align-items-center justify-content-center"
                style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', flexShrink: 0 }}>
                <Award style={{ width: '22px', height: '22px', color: 'white' }} />
              </div>
              <span className="fw-bold fs-4 text-white">{ar ? 'وسام' : 'Wesam'}</span>
            </Link>
            <p style={{ color: '#94A3B8', lineHeight: 1.7, maxWidth: '320px', fontSize: '0.9rem' }}>
              {ar
                ? 'منصة التدريب المصغر الأولى في المملكة العربية السعودية. نربط طلاب الجامعات بالشركات عبر مشاريع قصيرة حقيقية.'
                : "Saudi Arabia's first micro-internship platform. Connecting university students with companies through real short-term projects."}
            </p>
            <div className="d-flex gap-2 mt-3">
              {socials.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="d-flex align-items-center justify-content-center rounded"
                  style={{ width: '36px', height: '36px', backgroundColor: '#1E293B', color: '#94A3B8', textDecoration: 'none', transition: 'background-color 0.15s, color 0.15s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--wesam-blue)'; (e.currentTarget as HTMLElement).style.color = 'white'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#1E293B'; (e.currentTarget as HTMLElement).style.color = '#94A3B8'; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.heading} className="col-lg col-sm-4 col-6">
              <h6 className="fw-semibold mb-3 text-white" style={{ fontSize: '0.85rem', letterSpacing: '0.03em' }}>
                {col.heading}
              </h6>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link to={l.to}
                      style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.15s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#94A3B8')}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #1E293B' }}>
        <div className="container d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 py-3" style={{ maxWidth: '1200px' }}>
          <span style={{ fontSize: '0.8rem', color: '#475569' }}>
            © 2026 Wesam.{' '}{ar ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </span>
          <div className="d-flex gap-3">
            {[
              { to: '/about', label: ar ? 'سياسة الخصوصية' : 'Privacy Policy' },
              { to: '/about', label: ar ? 'الشروط والأحكام' : 'Terms of Service' },
            ].map(l => (
              <Link key={l.label} to={l.to}
                style={{ fontSize: '0.8rem', color: '#475569', textDecoration: 'none', transition: 'color 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#94A3B8')}
                onMouseLeave={e => (e.currentTarget.style.color = '#475569')}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
