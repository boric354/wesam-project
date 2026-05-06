/**
 * MVC MAPPING - Student Profile
 * Route: /student/profile (GET)
 * Controller: StudentController@profile
 * Model: Student { id, name, major, university, rating, skills, badges, portfolio }
 * View: StudentProfile.tsx (Professional profile with badge system)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import {
  Award, Briefcase, Star, MapPin, Mail, Edit2, ExternalLink, Download,
  CheckCircle, TrendingUp, Code, Palette, Database, Zap, Shield,
  Lock, BarChart2, Globe,
} from 'lucide-react';
import { students } from '../data/mockData';

interface BadgeDef {
  id: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  icon: React.ReactNode;
  name: { en: string; ar: string };
  desc: { en: string; ar: string };
  condition: { en: string; ar: string };
  earned: boolean;
  earnedDate?: string;
  progress?: number;
  progressMax?: number;
}

const TIER_STYLE: Record<string, { bg: string; border: string; text: string; label: { en: string; ar: string } }> = {
  bronze: { bg: '#FEF3C7', border: '#F59E0B', text: '#92400E', label: { en: 'Bronze', ar: 'برونز' } },
  silver: { bg: '#F3F4F6', border: '#9CA3AF', text: '#374151', label: { en: 'Silver', ar: 'فضة' } },
  gold: { bg: '#FFFBEB', border: '#EAB308', text: '#713F12', label: { en: 'Gold', ar: 'ذهب' } },
  platinum: { bg: '#EFF6FF', border: '#3B82F6', text: '#1E3A8A', label: { en: 'Platinum', ar: 'بلاتيني' } },
};

const BADGES: BadgeDef[] = [
  {
    id: 'first-task',
    tier: 'bronze',
    icon: <CheckCircle style={{ width: '22px', height: '22px' }} />,
    name: { en: 'First Task', ar: 'أول مهمة' },
    desc: { en: 'Completed your first task', ar: 'أكملت أول مهمة' },
    condition: { en: 'Complete 1 task', ar: 'أكمل مهمة واحدة' },
    earned: true, earnedDate: '2026-01-15',
  },
  {
    id: 'fast-delivery',
    tier: 'silver',
    icon: <Zap style={{ width: '22px', height: '22px' }} />,
    name: { en: 'Fast Delivery', ar: 'تسليم سريع' },
    desc: { en: 'Delivered 3 tasks ahead of schedule', ar: 'سلمت 3 مهام قبل موعدها' },
    condition: { en: 'Deliver 3 tasks early', ar: 'سلم 3 مهام مبكراً' },
    earned: true, earnedDate: '2026-02-08',
  },
  {
    id: 'react-expert',
    tier: 'gold',
    icon: <Code style={{ width: '22px', height: '22px' }} />,
    name: { en: 'React Expert', ar: 'خبير React' },
    desc: { en: 'Completed 5+ React tasks with 4.8+ rating', ar: 'أكملت 5+ مهام React بتقييم 4.8+' },
    condition: { en: '5 React tasks, 4.8+ rating', ar: '5 مهام React، 4.8+ تقييم' },
    earned: true, earnedDate: '2026-03-10',
  },
  {
    id: 'ui-designer',
    tier: 'gold',
    icon: <Palette style={{ width: '22px', height: '22px' }} />,
    name: { en: 'UI Designer', ar: 'مصمم واجهات' },
    desc: { en: 'Mastered UI/UX tasks with top ratings', ar: 'أتقنت مهام UI/UX بتقييمات مميزة' },
    condition: { en: '5 design tasks, 4.7+ rating', ar: '5 مهام تصميم، 4.7+ تقييم' },
    earned: true, earnedDate: '2026-03-25',
  },
  {
    id: 'backend-pro',
    tier: 'silver',
    icon: <Database style={{ width: '22px', height: '22px' }} />,
    name: { en: 'Backend Pro', ar: 'محترف الخلفية' },
    desc: { en: 'Completed 3+ backend tasks', ar: 'أكملت 3+ مهام خلفية' },
    condition: { en: '3 backend tasks', ar: '3 مهام خلفية' },
    earned: false, progress: 2, progressMax: 3,
  },
  {
    id: 'five-star',
    tier: 'platinum',
    icon: <Star style={{ width: '22px', height: '22px' }} />,
    name: { en: 'Five Star', ar: 'خمس نجوم' },
    desc: { en: 'Maintained 5.0 rating across 10 tasks', ar: 'حافظت على تقييم 5.0 في 10 مهام' },
    condition: { en: '10 tasks with 5.0 rating', ar: '10 مهام بتقييم 5.0' },
    earned: false, progress: 6, progressMax: 10,
  },
  {
    id: 'top-talent',
    tier: 'platinum',
    icon: <TrendingUp style={{ width: '22px', height: '22px' }} />,
    name: { en: 'Top Talent', ar: 'موهبة متميزة' },
    desc: { en: 'Ranked in top 5% of students', ar: 'في أعلى 5% من الطلاب' },
    condition: { en: 'Top 5% platform ranking', ar: 'في أعلى 5% من المنصة' },
    earned: false, progress: 0, progressMax: 1,
  },
  {
    id: 'verified',
    tier: 'gold',
    icon: <Shield style={{ width: '22px', height: '22px' }} />,
    name: { en: 'Verified Profile', ar: 'ملف موثق' },
    desc: { en: 'Identity and credentials verified', ar: 'تم التحقق من الهوية والوثائق' },
    condition: { en: 'Submit verified ID', ar: 'أرسل وثيقة موثقة' },
    earned: false, progress: 0, progressMax: 1,
  },
];

const PORTFOLIO = [
  {
    id: 1,
    title: 'E-commerce Admin Dashboard',
    company: 'TechVision Saudi',
    category: { en: 'Web Development', ar: 'تطوير الويب' },
    description: {
      en: 'Full-featured admin dashboard with real-time analytics, inventory management, and order tracking.',
      ar: 'لوحة تحكم متكاملة مع تحليلات آنية وإدارة المخزون وتتبع الطلبات.',
    },
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
    rating: 5.0,
    url: '#',
  },
  {
    id: 2,
    title: 'Fintech Mobile App Design',
    company: 'FinTech Arabia',
    category: { en: 'UI/UX Design', ar: 'تصميم UI/UX' },
    description: {
      en: 'Complete Figma design system and high-fidelity prototypes for a mobile banking application.',
      ar: 'نظام تصميم Figma كامل ونماذج عالية الدقة لتطبيق مصرفي جوال.',
    },
    skills: ['Figma', 'UI/UX', 'Prototyping'],
    rating: 4.9,
    url: '#',
  },
];

function BadgeCard({ badge, language }: { badge: BadgeDef; language: string }) {
  const ar = language === 'ar';
  const tier = TIER_STYLE[badge.tier];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-3 rounded-3 h-100 d-flex flex-column"
      style={{
        border: `1.5px solid ${badge.earned ? tier.border : 'var(--border)'}`,
        backgroundColor: badge.earned ? tier.bg : '#FAFAFA',
        opacity: badge.earned ? 1 : 0.75,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {!badge.earned && (
        <div className="position-absolute top-0 end-0 p-1">
          <Lock style={{ width: '12px', height: '12px', color: 'var(--muted-foreground)' }} />
        </div>
      )}

      <div className="d-flex align-items-center gap-2 mb-2">
        <div
          className="d-flex align-items-center justify-content-center rounded"
          style={{
            width: '36px', height: '36px', flexShrink: 0,
            color: badge.earned ? tier.text : 'var(--muted-foreground)',
            backgroundColor: badge.earned ? 'white' : 'var(--border)',
          }}
        >
          {badge.icon}
        </div>
        <div>
          <div className="fw-semibold" style={{ fontSize: '0.8rem', color: badge.earned ? tier.text : 'var(--muted-foreground)' }}>
            {ar ? badge.name.ar : badge.name.en}
          </div>
          <div
            className="badge px-1 py-0"
            style={{ backgroundColor: badge.earned ? tier.border + '30' : 'var(--border)', color: badge.earned ? tier.text : 'var(--muted-foreground)', fontSize: '0.65rem' }}
          >
            {ar ? TIER_STYLE[badge.tier].label.ar : TIER_STYLE[badge.tier].label.en}
          </div>
        </div>
      </div>

      <div className="small mb-2 flex-fill" style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem', lineHeight: 1.4 }}>
        {badge.earned ? (ar ? badge.desc.ar : badge.desc.en) : (ar ? badge.condition.ar : badge.condition.en)}
      </div>

      {badge.earned && badge.earnedDate ? (
        <div style={{ fontSize: '0.68rem', color: badge.earned ? tier.text : 'var(--muted-foreground)' }}>
          <CheckCircle style={{ width: '10px', height: '10px' }} /> {badge.earnedDate}
        </div>
      ) : badge.progress !== undefined ? (
        <div>
          <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.68rem', color: 'var(--muted-foreground)' }}>
            <span>{ar ? 'التقدم' : 'Progress'}</span>
            <span>{badge.progress}/{badge.progressMax}</span>
          </div>
          <div className="progress" style={{ height: '4px' }}>
            <div
              className="progress-bar"
              style={{ width: `${(badge.progress! / badge.progressMax!) * 100}%`, backgroundColor: tier.border }}
            />
          </div>
        </div>
      ) : null}
    </motion.div>
  );
}

export default function StudentProfile() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const ar = language === 'ar';
  const student = students[0];

  const displayName = user?.name || student.name;
  const earnedBadges = BADGES.filter(b => b.earned);
  const lockedBadges = BADGES.filter(b => !b.earned);

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border shadow-sm mb-4 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="d-flex align-items-start justify-content-between flex-wrap gap-3">
            <div className="d-flex align-items-center gap-4 flex-wrap">
              {/* Avatar */}
              <div className="position-relative">
                <div
                  className="d-flex align-items-center justify-content-center fw-bold"
                  style={{
                    width: '100px', height: '100px',
                    background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
                    borderRadius: '1rem', color: 'white', fontSize: '2rem',
                  }}
                >
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <div
                  className="position-absolute rounded-circle d-flex align-items-center justify-content-center border-3 border-white"
                  style={{ bottom: '-6px', right: '-6px', width: '28px', height: '28px', backgroundColor: 'var(--wesam-green)', border: '3px solid white' }}
                >
                  <CheckCircle style={{ width: '14px', height: '14px', color: 'white' }} />
                </div>
              </div>

              <div>
                <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                  <h1 className="h4 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>{displayName}</h1>
                  <span className="badge px-2 py-1" style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', fontSize: '0.7rem' }}>
                    {ar ? 'طالب موثق' : 'Verified Student'}
                  </span>
                </div>
                <p className="mb-2" style={{ color: 'var(--muted-foreground)' }}>{student.major}</p>
                <div className="d-flex align-items-center gap-4 flex-wrap small">
                  <div className="d-flex align-items-center gap-1">
                    <MapPin style={{ width: '14px', height: '14px', color: 'var(--muted-foreground)' }} />
                    <span style={{ color: 'var(--muted-foreground)' }}>{student.university}</span>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <Star style={{ width: '14px', height: '14px', color: '#EAB308', fill: '#EAB308' }} />
                    <span className="fw-semibold" style={{ color: 'var(--foreground)' }}>{student.rating}</span>
                    <span style={{ color: 'var(--muted-foreground)' }}>({student.completedTasks} {ar ? 'مهمة مكتملة' : 'tasks completed'})</span>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <Award style={{ width: '14px', height: '14px', color: 'var(--wesam-blue)' }} />
                    <span style={{ color: 'var(--muted-foreground)' }}>{earnedBadges.length} {ar ? 'شارة مكتسبة' : 'badges earned'}</span>
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-2 mt-3">
                  {student.skills.map(skill => (
                    <span key={skill} className="badge rounded-pill px-2 py-1"
                      style={{ backgroundColor: 'var(--wesam-bg)', color: 'var(--wesam-blue)', border: '1px solid var(--border)', fontSize: '0.75rem' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="d-flex flex-column gap-2">
              <Link to="/student/profile/edit">
                <button className="btn btn-primary d-flex align-items-center gap-2 w-100"
                  style={{ backgroundColor: 'var(--wesam-blue)', border: 'none', borderRadius: '0.75rem' }}>
                  <Edit2 style={{ width: '15px', height: '15px' }} />
                  {ar ? 'تعديل الملف' : 'Edit Profile'}
                </button>
              </Link>
              <button className="btn btn-outline-secondary d-flex align-items-center gap-2"
                style={{ borderRadius: '0.75rem' }}>
                <Globe style={{ width: '15px', height: '15px' }} />
                {ar ? 'مشاركة الملف' : 'Share Profile'}
              </button>
            </div>
          </div>
        </motion.div>

        <div className="row g-4">
          {/* Left Column */}
          <div className="col-lg-8">

            {/* Badge System */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card border shadow-sm mb-4 p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h2 className="h5 fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <Award style={{ width: '22px', height: '22px', color: 'var(--wesam-blue)' }} />
                  {ar ? 'شارات الإنجاز' : 'Achievement Badges'}
                </h2>
                <div className="d-flex align-items-center gap-2 small">
                  <span className="fw-semibold" style={{ color: 'var(--wesam-green)' }}>{earnedBadges.length}</span>
                  <span style={{ color: 'var(--muted-foreground)' }}>/ {BADGES.length} {ar ? 'مكتسبة' : 'earned'}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mb-4">
                <div className="progress" style={{ height: '6px', borderRadius: '3px' }}>
                  <div
                    className="progress-bar"
                    style={{ width: `${(earnedBadges.length / BADGES.length) * 100}%`, backgroundColor: 'var(--wesam-blue)', borderRadius: '3px' }}
                  />
                </div>
                <div className="d-flex justify-content-between mt-1 small" style={{ color: 'var(--muted-foreground)' }}>
                  <span>{ar ? 'تقدمك نحو جميع الشارات' : 'Progress toward all badges'}</span>
                  <span>{Math.round((earnedBadges.length / BADGES.length) * 100)}%</span>
                </div>
              </div>

              {/* Earned */}
              <div className="mb-4">
                <div className="small fw-semibold text-uppercase mb-3 d-flex align-items-center gap-2"
                  style={{ color: 'var(--muted-foreground)', letterSpacing: '0.05em' }}>
                  <CheckCircle style={{ width: '14px', height: '14px', color: 'var(--wesam-green)' }} />
                  {ar ? 'مكتسبة' : 'Earned'} ({earnedBadges.length})
                </div>
                <div className="row g-3">
                  {earnedBadges.map((badge, i) => (
                    <div key={badge.id} className="col-6 col-md-3">
                      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.07 }}>
                        <BadgeCard badge={badge} language={language} />
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Locked */}
              <div>
                <div className="small fw-semibold text-uppercase mb-3 d-flex align-items-center gap-2"
                  style={{ color: 'var(--muted-foreground)', letterSpacing: '0.05em' }}>
                  <Lock style={{ width: '14px', height: '14px' }} />
                  {ar ? 'غير مكتسبة' : 'Locked'} ({lockedBadges.length})
                </div>
                <div className="row g-3">
                  {lockedBadges.map((badge, i) => (
                    <div key={badge.id} className="col-6 col-md-3">
                      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.07 }}>
                        <BadgeCard badge={badge} language={language} />
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Portfolio */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card border shadow-sm p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                <Briefcase style={{ width: '22px', height: '22px', color: 'var(--wesam-green)' }} />
                {ar ? 'المشاريع المنجزة' : 'Portfolio'}
              </h2>

              <div className="d-flex flex-column gap-3">
                {PORTFOLIO.map((project, i) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="p-4 border rounded-3"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                          <h3 className="fw-semibold mb-0" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                            {project.title}
                          </h3>
                          <span className="badge px-2 py-1" style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', fontSize: '0.7rem' }}>
                            {ar ? project.category.ar : project.category.en}
                          </span>
                        </div>
                        <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{project.company}</p>
                      </div>
                      <div className="d-flex align-items-center gap-1 flex-shrink-0">
                        <Star style={{ width: '14px', height: '14px', color: '#EAB308', fill: '#EAB308' }} />
                        <span className="small fw-semibold" style={{ color: '#D97706' }}>{project.rating}</span>
                      </div>
                    </div>

                    <p className="small mb-3" style={{ color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
                      {ar ? project.description.ar : project.description.en}
                    </p>

                    <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                      <div className="d-flex flex-wrap gap-2">
                        {project.skills.map(skill => (
                          <span key={skill} className="badge rounded-pill px-2 py-1"
                            style={{ backgroundColor: 'var(--wesam-bg)', color: 'var(--wesam-blue)', border: '1px solid var(--border)', fontSize: '0.72rem' }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                      <a href={project.url} className="btn btn-link btn-sm p-0 d-flex align-items-center gap-1 text-decoration-none"
                        style={{ color: 'var(--wesam-blue)', fontSize: '0.8rem' }}>
                        <ExternalLink style={{ width: '13px', height: '13px' }} />
                        {ar ? 'عرض المشروع' : 'View Project'}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              {/* Performance Stats */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h3 className="fw-semibold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                  <BarChart2 style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)' }} />
                  {ar ? 'مؤشرات الأداء' : 'Performance'}
                </h3>

                {[
                  { label: ar ? 'معدل الإنجاز' : 'Completion Rate', value: 98, color: 'var(--wesam-green)' },
                  { label: ar ? 'الالتزام بالمواعيد' : 'On-Time Delivery', value: 95, color: 'var(--wesam-blue)' },
                  { label: ar ? 'رضا العملاء' : 'Client Satisfaction', value: 96, color: '#F59E0B' },
                ].map((stat, i) => (
                  <div key={i} className={i > 0 ? 'mt-4' : ''}>
                    <div className="d-flex justify-content-between mb-2 small">
                      <span style={{ color: 'var(--muted-foreground)' }}>{stat.label}</span>
                      <span className="fw-semibold" style={{ color: 'var(--foreground)' }}>{stat.value}%</span>
                    </div>
                    <div className="progress" style={{ height: '6px' }}>
                      <div className="progress-bar" style={{ width: `${stat.value}%`, backgroundColor: stat.color }} />
                    </div>
                  </div>
                ))}

                <div className="mt-4 pt-4 border-top" style={{ borderColor: 'var(--border)' }}>
                  {[
                    { label: ar ? 'إجمالي المهام' : 'Total Tasks', val: student.completedTasks },
                    { label: ar ? 'متوسط التقييم' : 'Avg. Rating', val: student.rating + ' / 5.0' },
                    { label: ar ? 'إجمالي الأرباح' : 'Total Earned', val: '18,500 SAR' },
                  ].map((row, i) => (
                    <div key={i} className="d-flex justify-content-between align-items-center mb-3 last-0">
                      <span className="small" style={{ color: 'var(--muted-foreground)' }}>{row.label}</span>
                      <span className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{row.val}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Contact */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h3 className="fw-semibold mb-3 small text-uppercase" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.05em' }}>
                  {ar ? 'التواصل' : 'Contact'}
                </h3>
                <div className="d-flex align-items-center gap-2 mb-2 small" style={{ color: 'var(--foreground)' }}>
                  <Mail style={{ width: '15px', height: '15px', color: 'var(--muted-foreground)' }} />
                  sarah.ahmed@ksu.edu.sa
                </div>
                <div className="d-flex align-items-center gap-2 small" style={{ color: 'var(--foreground)' }}>
                  <MapPin style={{ width: '15px', height: '15px', color: 'var(--muted-foreground)' }} />
                  Riyadh, Saudi Arabia
                </div>
              </motion.div>

              {/* Resume Download */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="card border-0 text-white p-4 shadow"
                style={{ background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', borderRadius: '1rem' }}
              >
                <Award style={{ width: '36px', height: '36px', marginBottom: '0.75rem', opacity: 0.9 }} />
                <h3 className="fw-semibold mb-1" style={{ fontSize: '1rem' }}>
                  {ar ? 'السيرة الذاتية الموثقة' : 'Verified Resume'}
                </h3>
                <p className="small mb-4" style={{ opacity: 0.85 }}>
                  {ar
                    ? 'حمل سيرتك الذاتية مع شارات وسام الموثقة'
                    : 'Download your resume with verified Wesam badges'}
                </p>
                <button className="btn btn-light w-100 d-flex align-items-center justify-content-center gap-2 fw-medium"
                  style={{ color: 'var(--wesam-blue)', borderRadius: '0.75rem' }}>
                  <Download style={{ width: '16px', height: '16px' }} />
                  {ar ? 'تحميل PDF' : 'Download PDF'}
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
