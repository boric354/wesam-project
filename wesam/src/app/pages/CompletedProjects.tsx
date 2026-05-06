/**
 * MVC MAPPING - Completed Projects Page (Company)
 * Route: /company/completed (GET)
 * Controller: CompanyController@completedProjects
 * Model: CompletedProject[] { id, title, student, completedDate, paid, rating, review }
 * View: CompletedProjects.tsx (Bootstrap 5 Grid + Cards — no emojis)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import {
  CheckCircle, Star, DollarSign, Calendar, User, TrendingUp,
  Eye, Building2, Plus, ArrowUpRight, Download, FileText,
} from 'lucide-react';

interface CompletedProject {
  id: string;
  taskId: string;
  title: string;
  titleAr: string;
  student: string;
  studentAr: string;
  studentId: string;
  completedDate: string;
  completedDateAr: string;
  paid: number;
  rating: number;
  review: string;
  reviewAr: string;
  skills: string[];
  deliveryTime: string;
  deliveryTimeAr: string;
  quality: string;
  qualityAr: string;
  invoiceId: string;
}

const PROJECTS: CompletedProject[] = [
  {
    id: 'proj1', taskId: 't101',
    title: 'Admin Dashboard Development', titleAr: 'تطوير لوحة تحكم الإدارة',
    student: 'Ahmed Ali', studentAr: 'أحمد علي', studentId: 's1',
    completedDate: '2026-04-01', completedDateAr: '1 أبريل 2026',
    paid: 1200, rating: 4.9,
    review: 'Excellent work! Clean code and delivered on time.',
    reviewAr: 'عمل ممتاز! كود نظيف وتسليم في الموعد.',
    skills: ['React', 'TypeScript'], deliveryTime: '2 weeks', deliveryTimeAr: 'أسبوعان',
    quality: 'Excellent', qualityAr: 'ممتاز', invoiceId: 'INV-2026-0041',
  },
  {
    id: 'proj2', taskId: 't102',
    title: 'Mobile App UI Design', titleAr: 'تصميم واجهة تطبيق جوال',
    student: 'Sara Mohamed', studentAr: 'سارة محمد', studentId: 's2',
    completedDate: '2026-03-28', completedDateAr: '28 مارس 2026',
    paid: 800, rating: 5.0,
    review: 'Outstanding design! Exactly what we needed.',
    reviewAr: 'تصميم رائع! بالضبط ما نحتاجه.',
    skills: ['Figma', 'UI/UX'], deliveryTime: '1 week', deliveryTimeAr: 'أسبوع واحد',
    quality: 'Excellent', qualityAr: 'ممتاز', invoiceId: 'INV-2026-0038',
  },
  {
    id: 'proj3', taskId: 't103',
    title: 'API Integration Project', titleAr: 'مشروع تكامل API',
    student: 'Khalid Hassan', studentAr: 'خالد حسن', studentId: 's3',
    completedDate: '2026-03-25', completedDateAr: '25 مارس 2026',
    paid: 1500, rating: 4.8,
    review: 'Professional API implementation with documentation.',
    reviewAr: 'تنفيذ احترافي لـ API مع توثيق.',
    skills: ['Node.js', 'API'], deliveryTime: '3 weeks', deliveryTimeAr: '3 أسابيع',
    quality: 'Very Good', qualityAr: 'جيد جداً', invoiceId: 'INV-2026-0035',
  },
  {
    id: 'proj4', taskId: 't104',
    title: 'Landing Page Development', titleAr: 'تطوير صفحة هبوط',
    student: 'Fatima Ahmad', studentAr: 'فاطمة أحمد', studentId: 's4',
    completedDate: '2026-03-20', completedDateAr: '20 مارس 2026',
    paid: 500, rating: 4.7,
    review: 'Great responsive design. Quick delivery.',
    reviewAr: 'تصميم متجاوب رائع. تسليم سريع.',
    skills: ['HTML', 'Bootstrap'], deliveryTime: '3 days', deliveryTimeAr: '3 أيام',
    quality: 'Very Good', qualityAr: 'جيد جداً', invoiceId: 'INV-2026-0031',
  },
  {
    id: 'proj5', taskId: 't105',
    title: 'Content Writing — Arabic', titleAr: 'كتابة محتوى عربي',
    student: 'Layla Saeed', studentAr: 'ليلى سعيد', studentId: 's5',
    completedDate: '2026-03-18', completedDateAr: '18 مارس 2026',
    paid: 400, rating: 4.9,
    review: 'Perfect Arabic content with excellent SEO.',
    reviewAr: 'محتوى عربي مثالي مع SEO ممتاز.',
    skills: ['Writing', 'SEO'], deliveryTime: '5 days', deliveryTimeAr: '5 أيام',
    quality: 'Excellent', qualityAr: 'ممتاز', invoiceId: 'INV-2026-0029',
  },
  {
    id: 'proj6', taskId: 't106',
    title: 'Database Optimization', titleAr: 'تحسين قاعدة البيانات',
    student: 'Omar Abdullah', studentAr: 'عمر عبدالله', studentId: 's6',
    completedDate: '2026-03-15', completedDateAr: '15 مارس 2026',
    paid: 1100, rating: 4.8,
    review: 'Significantly improved performance. Expert work.',
    reviewAr: 'حسّن الأداء بشكل كبير. عمل خبير.',
    skills: ['MySQL', 'Performance'], deliveryTime: '2 weeks', deliveryTimeAr: 'أسبوعان',
    quality: 'Excellent', qualityAr: 'ممتاز', invoiceId: 'INV-2026-0026',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="d-flex align-items-center gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <Star key={n} style={{ width: '12px', height: '12px', fill: n <= Math.round(rating) ? '#EAB308' : 'none', color: n <= Math.round(rating) ? '#EAB308' : '#D1D5DB' }} />
      ))}
      <span className="ms-1 small fw-semibold" style={{ color: '#D97706' }}>{rating}</span>
    </div>
  );
}

export default function CompletedProjects() {
  const { language, t } = useLanguage();
  const ar = language === 'ar';

  const totalPaid = PROJECTS.reduce((s, p) => s + p.paid, 0);
  const avgRating = (PROJECTS.reduce((s, p) => s + p.rating, 0) / PROJECTS.length).toFixed(1);

  const stats = [
    { label: ar ? 'إجمالي المشاريع' : 'Total Projects', value: PROJECTS.length, icon: <CheckCircle style={{ width: '22px', height: '22px' }} />, color: '#059669', bg: '#F0FDF4' },
    { label: ar ? 'إجمالي المدفوعات' : 'Total Paid', value: `${totalPaid.toLocaleString()} SAR`, icon: <DollarSign style={{ width: '22px', height: '22px' }} />, color: 'var(--wesam-blue)', bg: '#EFF6FF' },
    { label: ar ? 'متوسط التقييم' : 'Avg. Rating', value: avgRating, icon: <Star style={{ width: '22px', height: '22px' }} />, color: '#D97706', bg: '#FFFBEB' },
    { label: ar ? 'معدل النجاح' : 'Success Rate', value: '100%', icon: <TrendingUp style={{ width: '22px', height: '22px' }} />, color: '#7C3AED', bg: '#F5F3FF' },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="company" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
            {ar ? 'المشاريع المكتملة' : 'Completed Projects'}
          </h1>
          <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
            {ar ? 'سجل كامل لجميع المشاريع المنجزة والمدفوعات' : 'Complete record of all finished projects and payments'}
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

        {/* Projects Grid */}
        <div className="row g-4 mb-5">
          {PROJECTS.map((project, i) => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06 }}
                className="card border shadow-sm h-100"
                style={{ borderColor: '#BBF7D0', backgroundColor: '#F0FDF4', borderRadius: '1rem' }}
              >
                <div className="card-body p-4 d-flex flex-column">
                  {/* Top row */}
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="badge d-inline-flex align-items-center gap-1 bg-success">
                      <CheckCircle style={{ width: '12px', height: '12px' }} />
                      {ar ? 'مكتمل' : 'Completed'}
                    </span>
                    <StarRating rating={project.rating} />
                  </div>

                  {/* Title */}
                  <h3 className="fw-semibold mb-3" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                    {ar ? project.titleAr : project.title}
                  </h3>

                  {/* Student Info */}
                  <div className="d-flex align-items-center gap-3 mb-3 p-3 rounded"
                    style={{ backgroundColor: 'white', border: '1px solid #BBF7D0' }}>
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle fw-bold flex-shrink-0"
                      style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', color: 'white' }}
                    >
                      {project.student.charAt(0)}
                    </div>
                    <div className="flex-fill">
                      <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>
                        {ar ? project.studentAr : project.student}
                      </div>
                      <div className="d-flex align-items-center gap-1 small" style={{ color: 'var(--muted-foreground)' }}>
                        <User style={{ width: '11px', height: '11px' }} />
                        {ar ? 'طالب' : 'Student'}
                      </div>
                    </div>
                  </div>

                  {/* Payment & Duration */}
                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <div className="small" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'المدفوع' : 'Paid'}</div>
                      <div className="fw-bold" style={{ color: 'var(--wesam-green)', fontSize: '1.1rem' }}>
                        {project.paid.toLocaleString()}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>SAR</div>
                    </div>
                    <div className="col-6">
                      <div className="small" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'المدة' : 'Duration'}</div>
                      <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>
                        {ar ? project.deliveryTimeAr : project.deliveryTime}
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="d-flex flex-wrap gap-1 mb-3">
                    {project.skills.map(skill => (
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
                        "{ar ? project.reviewAr : project.review}"
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex flex-column">
                      <span className="badge bg-success mb-1" style={{ fontSize: '0.68rem', width: 'fit-content' }}>
                        {ar ? project.qualityAr : project.quality}
                      </span>
                      <div className="d-flex align-items-center gap-1 small" style={{ color: 'var(--muted-foreground)', fontSize: '0.7rem' }}>
                        <Calendar style={{ width: '11px', height: '11px' }} />
                        {ar ? project.completedDateAr : project.completedDate}
                      </div>
                    </div>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm d-inline-flex align-items-center gap-1"
                        style={{ border: '1px solid #BBF7D0', borderRadius: '0.5rem', fontSize: '0.72rem', color: 'var(--wesam-green)', backgroundColor: 'white' }}
                        title={ar ? 'تحميل الفاتورة' : 'Download Invoice'}
                      >
                        <FileText style={{ width: '12px', height: '12px' }} />
                        {project.invoiceId}
                      </button>
                      <Link to={`/task/${project.taskId}`}
                        className="btn btn-sm bg-success text-white border-0 d-inline-flex align-items-center gap-1"
                        style={{ borderRadius: '0.5rem', fontSize: '0.72rem' }}>
                        <Eye style={{ width: '12px', height: '12px' }} />
                        {ar ? 'عرض' : 'View'}
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card border shadow-sm p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem', background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)' }}
        >
          <div className="row align-items-center g-3">
            <div className="col-md-8">
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="d-flex align-items-center justify-content-center rounded"
                  style={{ width: '44px', height: '44px', backgroundColor: 'var(--wesam-blue)', color: 'white', flexShrink: 0 }}>
                  <TrendingUp style={{ width: '22px', height: '22px' }} />
                </div>
                <h3 className="h6 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>
                  {ar ? 'إنجاز رائع!' : 'Great Achievement!'}
                </h3>
              </div>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
                {ar
                  ? `أكملت ${PROJECTS.length} مشاريع بمتوسط تقييم ${avgRating} نجوم وإجمالي إنفاق ${totalPaid.toLocaleString()} ريال. استمر في العمل مع أفضل المواهب!`
                  : `You've completed ${PROJECTS.length} projects with a ${avgRating}-star average and ${totalPaid.toLocaleString()} SAR total spend. Keep working with top talent!`}
              </p>
            </div>
            <div className="col-md-4 d-flex flex-column flex-md-row gap-2 justify-content-md-end">
              <Link to="/company/tasks/create" className="btn btn-primary d-flex align-items-center gap-2"
                style={{ backgroundColor: 'var(--wesam-blue)', border: 'none', borderRadius: '0.75rem' }}>
                <Plus style={{ width: '16px', height: '16px' }} />
                {ar ? 'نشر مهمة جديدة' : 'Post New Task'}
              </Link>
              <button
                className="btn btn-outline-secondary d-flex align-items-center gap-2"
                style={{ borderRadius: '0.75rem' }}>
                <Download style={{ width: '16px', height: '16px' }} />
                {ar ? 'تصدير' : 'Export'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
