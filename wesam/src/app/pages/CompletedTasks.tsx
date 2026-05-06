/**
 * MVC MAPPING - Completed Tasks Page (Student)
 * Route: /completed (GET)
 * Controller: TaskController@completed
 * Model: CompletedTask[] { id, title, company, earnings, completedDate, rating, badge, review }
 * View: CompletedTasks.tsx (Bootstrap 5 Grid + Cards, no emoji avatars)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import {
  CheckCircle, Star, DollarSign, Calendar, Award, TrendingUp, Eye,
  Building2, Code, Palette, Database, Zap, PenTool, BarChart2,
} from 'lucide-react';

interface CompletedTask {
  id: string;
  title: string;
  titleAr: string;
  company: string;
  companyId: string;
  earnings: number;
  completedDate: string;
  completedDateAr: string;
  rating: number;
  badge: string;
  badgeAr: string;
  badgeColor: string;
  review: string;
  reviewAr: string;
  skills: string[];
  badgeIcon: React.ReactNode;
}

const TASKS: CompletedTask[] = [
  {
    id: 't101', title: 'Admin Dashboard Development', titleAr: 'تطوير لوحة تحكم الإدارة',
    company: 'TechVision', companyId: 'c1', earnings: 1200,
    completedDate: '2026-04-01', completedDateAr: '1 أبريل 2026',
    rating: 4.9, badge: 'UI Expert', badgeAr: 'خبير واجهات',
    badgeColor: '#7C3AED',
    review: 'Excellent work! Delivered ahead of schedule with clean code.',
    reviewAr: 'عمل ممتاز! سلم قبل الموعد مع كود نظيف.',
    skills: ['React', 'TypeScript', 'UI/UX'],
    badgeIcon: <Code style={{ width: '12px', height: '12px' }} />,
  },
  {
    id: 't102', title: 'Mobile App UI Design', titleAr: 'تصميم واجهة تطبيق جوال',
    company: 'DesignPro', companyId: 'c2', earnings: 800,
    completedDate: '2026-03-28', completedDateAr: '28 مارس 2026',
    rating: 5.0, badge: 'Design Master', badgeAr: 'ماستر التصميم',
    badgeColor: '#DB2777',
    review: 'Outstanding design quality! Highly recommended.',
    reviewAr: 'جودة تصميم رائعة! موصى به بشدة.',
    skills: ['Figma', 'UI/UX', 'Mobile'],
    badgeIcon: <Palette style={{ width: '12px', height: '12px' }} />,
  },
  {
    id: 't103', title: 'API Integration', titleAr: 'تكامل API',
    company: 'DataHub', companyId: 'c3', earnings: 1500,
    completedDate: '2026-03-25', completedDateAr: '25 مارس 2026',
    rating: 4.8, badge: 'Backend Pro', badgeAr: 'محترف الخلفية',
    badgeColor: '#0891B2',
    review: 'Professional API implementation with good documentation.',
    reviewAr: 'تنفيذ احترافي لـ API مع توثيق جيد.',
    skills: ['Node.js', 'REST API', 'PostgreSQL'],
    badgeIcon: <Database style={{ width: '12px', height: '12px' }} />,
  },
  {
    id: 't104', title: 'Landing Page', titleAr: 'صفحة هبوط',
    company: 'MarketFlow', companyId: 'c4', earnings: 500,
    completedDate: '2026-03-20', completedDateAr: '20 مارس 2026',
    rating: 4.7, badge: 'Fast Delivery', badgeAr: 'تسليم سريع',
    badgeColor: '#059669',
    review: 'Quick turnaround and responsive design. Great work!',
    reviewAr: 'استجابة سريعة وتصميم متجاوب. عمل رائع!',
    skills: ['HTML', 'CSS', 'Bootstrap'],
    badgeIcon: <Zap style={{ width: '12px', height: '12px' }} />,
  },
  {
    id: 't105', title: 'Content Writing — Arabic', titleAr: 'كتابة محتوى عربي',
    company: 'ContentHub', companyId: 'c5', earnings: 400,
    completedDate: '2026-03-18', completedDateAr: '18 مارس 2026',
    rating: 4.9, badge: 'Content Creator', badgeAr: 'صانع محتوى',
    badgeColor: '#D97706',
    review: 'High-quality Arabic content with perfect SEO optimization.',
    reviewAr: 'محتوى عربي عالي الجودة مع تحسين مثالي لمحركات البحث.',
    skills: ['Arabic', 'Writing', 'SEO'],
    badgeIcon: <PenTool style={{ width: '12px', height: '12px' }} />,
  },
  {
    id: 't106', title: 'Database Optimization', titleAr: 'تحسين قاعدة البيانات',
    company: 'DataSystems', companyId: 'c6', earnings: 1100,
    completedDate: '2026-03-15', completedDateAr: '15 مارس 2026',
    rating: 4.8, badge: 'Database Expert', badgeAr: 'خبير قواعد بيانات',
    badgeColor: '#2563EB',
    review: 'Significantly improved query performance. Expert level work.',
    reviewAr: 'حسّن أداء الاستعلامات بشكل كبير. عمل بمستوى خبير.',
    skills: ['MySQL', 'Performance', 'Optimization'],
    badgeIcon: <Database style={{ width: '12px', height: '12px' }} />,
  },
];

const ACHIEVEMENTS = [
  {
    icon: <CheckCircle style={{ width: '28px', height: '28px' }} />,
    title: { en: 'First Task', ar: 'أول مهمة' },
    desc: { en: 'Successfully completed first task', ar: 'أكملت أول مهمة بنجاح' },
    color: '#059669', bg: '#F0FDF4',
  },
  {
    icon: <Zap style={{ width: '28px', height: '28px' }} />,
    title: { en: 'Fast Delivery', ar: 'تسليم سريع' },
    desc: { en: 'Delivered 3 tasks ahead of schedule', ar: 'سلمت 3 مهام قبل موعدها' },
    color: '#D97706', bg: '#FFF7ED',
  },
  {
    icon: <Star style={{ width: '28px', height: '28px' }} />,
    title: { en: '5-Star Rating', ar: 'تقييم 5 نجوم' },
    desc: { en: 'Received a perfect 5.0 rating', ar: 'حصلت على تقييم 5.0 مثالي' },
    color: '#EAB308', bg: '#FFFBEB',
  },
  {
    icon: <TrendingUp style={{ width: '28px', height: '28px' }} />,
    title: { en: 'Top Expert', ar: 'خبير متميز' },
    desc: { en: '4.8+ rating across 6 tasks', ar: 'تقييم 4.8+ في 6 مهام' },
    color: '#7C3AED', bg: '#F5F3FF',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="d-flex align-items-center gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <Star
          key={n}
          style={{
            width: '13px', height: '13px',
            fill: n <= Math.round(rating) ? '#EAB308' : 'none',
            color: n <= Math.round(rating) ? '#EAB308' : '#D1D5DB',
          }}
        />
      ))}
      <span className="ms-1 small fw-semibold" style={{ color: '#D97706' }}>{rating}</span>
    </div>
  );
}

export default function CompletedTasks() {
  const { language, t } = useLanguage();
  const ar = language === 'ar';

  const totalEarnings = TASKS.reduce((s, t) => s + t.earnings, 0);
  const avgRating = (TASKS.reduce((s, t) => s + t.rating, 0) / TASKS.length).toFixed(1);

  const stats = [
    { label: ar ? 'إجمالي المهام' : 'Total Tasks', value: TASKS.length, icon: <CheckCircle style={{ width: '22px', height: '22px' }} />, color: '#059669', bg: '#F0FDF4' },
    { label: ar ? 'إجمالي الأرباح' : 'Total Earnings', value: `${totalEarnings.toLocaleString()} SAR`, icon: <DollarSign style={{ width: '22px', height: '22px' }} />, color: 'var(--wesam-blue)', bg: '#EFF6FF' },
    { label: ar ? 'متوسط التقييم' : 'Avg. Rating', value: avgRating, icon: <Star style={{ width: '22px', height: '22px' }} />, color: '#D97706', bg: '#FFFBEB' },
    { label: ar ? 'شارات مكتسبة' : 'Badges Earned', value: TASKS.length, icon: <Award style={{ width: '22px', height: '22px' }} />, color: '#7C3AED', bg: '#F5F3FF' },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
            {ar ? 'المهام المكتملة' : 'Completed Tasks'}
          </h1>
          <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
            {ar ? 'عرض جميع المهام التي أكملتها بنجاح وتقييماتها' : 'All successfully completed tasks and their ratings'}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="row g-3 mb-4">
          {stats.map((s, i) => (
            <div key={i} className="col-6 col-lg-3">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="card border shadow-sm p-3 h-100"
                style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }}
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center justify-content-center rounded"
                    style={{ width: '44px', height: '44px', backgroundColor: s.bg, color: s.color, flexShrink: 0 }}>
                    {s.icon}
                  </div>
                  <div>
                    <div className="fw-bold mb-0" style={{ color: 'var(--foreground)', fontSize: '1.1rem' }}>{s.value}</div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>{s.label}</div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Task Cards */}
        <div className="row g-4 mb-5">
          {TASKS.map((task, i) => (
            <div key={task.id} className="col-md-6 col-lg-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="card border shadow-sm h-100"
                style={{ borderColor: '#BBF7D0', backgroundColor: '#F0FDF4', borderRadius: '1rem' }}
              >
                <div className="card-body p-4 d-flex flex-column">
                  {/* Top row: status + badge */}
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="badge d-inline-flex align-items-center gap-1 bg-success">
                      <CheckCircle style={{ width: '12px', height: '12px' }} />
                      {ar ? 'مكتمل' : 'Completed'}
                    </span>
                    <span
                      className="badge d-inline-flex align-items-center gap-1 px-2 py-1"
                      style={{ backgroundColor: task.badgeColor + '20', color: task.badgeColor, border: `1px solid ${task.badgeColor}40`, fontSize: '0.72rem' }}
                    >
                      {task.badgeIcon}
                      {ar ? task.badgeAr : task.badge}
                    </span>
                  </div>

                  {/* Company Row */}
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded fw-bold flex-shrink-0"
                      style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, var(--wesam-green), #059669)', color: 'white', fontSize: '1.1rem' }}
                    >
                      {task.company.charAt(0)}
                    </div>
                    <div className="flex-fill">
                      <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>
                        {ar ? task.titleAr : task.title}
                      </div>
                      <div className="d-flex align-items-center gap-1 small" style={{ color: 'var(--muted-foreground)' }}>
                        <Building2 style={{ width: '11px', height: '11px' }} />
                        {task.company}
                      </div>
                    </div>
                  </div>

                  {/* Earnings & Rating */}
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <div className="small" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'الأرباح' : 'Earnings'}</div>
                      <div className="fw-bold" style={{ color: 'var(--wesam-green)', fontSize: '1.1rem' }}>
                        {task.earnings.toLocaleString()}
                      </div>
                      <div style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem' }}>SAR</div>
                    </div>
                    <div className="col-6">
                      <div className="small" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'التقييم' : 'Rating'}</div>
                      <StarRating rating={task.rating} />
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {task.skills.map(skill => (
                      <span key={skill} className="badge rounded-pill px-2"
                        style={{ backgroundColor: 'rgba(16,185,129,0.15)', color: 'var(--wesam-green)', fontSize: '0.7rem' }}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Review */}
                  <div className="p-3 rounded mb-3 flex-fill" style={{ backgroundColor: 'white', border: '1px solid #BBF7D0' }}>
                    <div className="d-flex align-items-start gap-2">
                      <TrendingUp style={{ width: '14px', height: '14px', color: 'var(--wesam-green)', flexShrink: 0, marginTop: '2px' }} />
                      <p className="small mb-0 fst-italic" style={{ color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
                        "{ar ? task.reviewAr : task.review}"
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-1 small" style={{ color: 'var(--muted-foreground)' }}>
                      <Calendar style={{ width: '12px', height: '12px' }} />
                      {ar ? task.completedDateAr : task.completedDate}
                    </div>
                    <Link to={`/task/${task.id}`}
                      className="btn btn-sm d-inline-flex align-items-center gap-1 bg-success text-white border-0"
                      style={{ borderRadius: '0.5rem', fontSize: '0.75rem' }}>
                      <Eye style={{ width: '12px', height: '12px' }} />
                      {ar ? 'عرض' : 'View'}
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card border shadow-sm p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem', background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)' }}
        >
          <h2 className="h6 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Award style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />
            {ar ? 'إنجازاتك' : 'Your Achievements'}
          </h2>
          <div className="row g-3">
            {ACHIEVEMENTS.map((a, i) => (
              <div key={i} className="col-6 col-md-3">
                <div className="text-center">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-3"
                    style={{ width: '56px', height: '56px', backgroundColor: a.bg, color: a.color }}
                  >
                    {a.icon}
                  </div>
                  <div className="fw-semibold small mb-1" style={{ color: 'var(--foreground)' }}>
                    {ar ? a.title.ar : a.title.en}
                  </div>
                  <div style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem' }}>
                    {ar ? a.desc.ar : a.desc.en}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
