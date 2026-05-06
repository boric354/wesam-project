/**
 * MVC MAPPING - Completed Tasks Page (Student)
 * Route: /completed (GET)
 * Controller: TaskController@completed
 * Model: CompletedTask[] { id, title, company, earnings, completedDate, rating, badge, review }
 * View: CompletedTasks.tsx (Bootstrap 5 Grid + Cards)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import { CheckCircle, Star, DollarSign, Calendar, Award, TrendingUp, Eye } from 'lucide-react';

export default function CompletedTasks() {
  const { language, t } = useLanguage();

  // Dummy Data - Completed Tasks
  const completedTasks = [
    {
      id: 't101',
      title: 'Admin Dashboard Development',
      titleAr: 'تطوير لوحة تحكم الإدارة',
      company: 'TechVision',
      companyId: 'c1',
      logo: '🚀',
      earnings: 1200,
      completedDate: '2026-04-01',
      completedDateAr: '1 أبريل 2026',
      rating: 4.9,
      badge: 'UI Expert',
      badgeAr: 'خبير واجهات',
      review: 'Excellent work! Delivered ahead of schedule with clean code.',
      reviewAr: 'عمل ممتاز! سلم قبل الموعد مع كود نظيف.',
      skills: ['React', 'TypeScript', 'UI/UX']
    },
    {
      id: 't102',
      title: 'Mobile App UI Design',
      titleAr: 'تصميم واجهة تطبيق جوال',
      company: 'DesignPro',
      companyId: 'c2',
      logo: '🎨',
      earnings: 800,
      completedDate: '2026-03-28',
      completedDateAr: '28 مارس 2026',
      rating: 5.0,
      badge: 'Design Master',
      badgeAr: 'ماستر التصميم',
      review: 'Outstanding design quality! Highly recommended.',
      reviewAr: 'جودة تصميم رائعة! موصى به بشدة.',
      skills: ['Figma', 'UI/UX', 'Mobile']
    },
    {
      id: 't103',
      title: 'API Integration',
      titleAr: 'تكامل API',
      company: 'DataHub',
      companyId: 'c3',
      logo: '⚡',
      earnings: 1500,
      completedDate: '2026-03-25',
      completedDateAr: '25 مارس 2026',
      rating: 4.8,
      badge: 'Backend Pro',
      badgeAr: 'محترف الخلفية',
      review: 'Professional API implementation with good documentation.',
      reviewAr: 'تنفيذ احترافي لـ API مع توثيق جيد.',
      skills: ['Node.js', 'REST API', 'PostgreSQL']
    },
    {
      id: 't104',
      title: 'Landing Page',
      titleAr: 'صفحة هبوط',
      company: 'MarketFlow',
      companyId: 'c4',
      logo: '🌟',
      earnings: 500,
      completedDate: '2026-03-20',
      completedDateAr: '20 مارس 2026',
      rating: 4.7,
      badge: 'Fast Delivery',
      badgeAr: 'تسليم سريع',
      review: 'Quick turnaround and responsive design. Great work!',
      reviewAr: 'استجابة سريعة وتصميم متجاوب. عمل رائع!',
      skills: ['HTML', 'CSS', 'Bootstrap']
    },
    {
      id: 't105',
      title: 'Content Writing - Arabic',
      titleAr: 'كتابة محتوى - عربي',
      company: 'ContentHub',
      companyId: 'c5',
      logo: '✍️',
      earnings: 400,
      completedDate: '2026-03-18',
      completedDateAr: '18 مارس 2026',
      rating: 4.9,
      badge: 'Content Creator',
      badgeAr: 'صانع محتوى',
      review: 'High-quality Arabic content with perfect SEO optimization.',
      reviewAr: 'محتوى عربي عالي الجودة مع تحسين مثالي لمحركات البحث.',
      skills: ['Arabic', 'Writing', 'SEO']
    },
    {
      id: 't106',
      title: 'Database Optimization',
      titleAr: 'تحسين قاعدة البيانات',
      company: 'DataSystems',
      companyId: 'c6',
      logo: '💾',
      earnings: 1100,
      completedDate: '2026-03-15',
      completedDateAr: '15 مارس 2026',
      rating: 4.8,
      badge: 'Database Expert',
      badgeAr: 'خبير قواعد بيانات',
      review: 'Significantly improved query performance. Expert level work.',
      reviewAr: 'حسّن أداء الاستعلامات بشكل كبير. عمل بمستوى خبير.',
      skills: ['MySQL', 'Performance', 'Optimization']
    },
  ];

  const totalEarnings = completedTasks.reduce((sum, task) => sum + task.earnings, 0);
  const averageRating = (completedTasks.reduce((sum, task) => sum + task.rating, 0) / completedTasks.length).toFixed(1);

  const stats = [
    { label: language === 'ar' ? 'إجمالي المهام' : 'Total Tasks', value: completedTasks.length, icon: <CheckCircle style={{ width: '24px', height: '24px' }} />, color: 'var(--wesam-green)' },
    { label: language === 'ar' ? 'إجمالي الأرباح' : 'Total Earnings', value: `${totalEarnings} ${t('common.sar')}`, icon: <DollarSign style={{ width: '24px', height: '24px' }} />, color: 'var(--wesam-blue)' },
    { label: language === 'ar' ? 'متوسط التقييم' : 'Avg Rating', value: `${averageRating} ⭐`, icon: <Star style={{ width: '24px', height: '24px' }} />, color: '#F59E0B' },
    { label: language === 'ar' ? 'الشارات المكتسبة' : 'Badges Earned', value: completedTasks.length, icon: <Award style={{ width: '24px', height: '24px' }} />, color: '#8B5CF6' },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <h1 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'المهام المكتملة' : 'Completed Tasks'}
          </h1>
          <p style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'عرض جميع المهام التي أكملتها بنجاح' : 'View all tasks you\'ve successfully completed'}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="row g-3 mb-4"
        >
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-lg-3">
              <div className="card border shadow-sm p-3 h-100" style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center justify-content-center rounded" style={{ width: '48px', height: '48px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: stat.color }}>
                    {stat.icon}
                  </div>
                  <div>
                    <div className="fw-bold mb-1" style={{ color: 'var(--foreground)', fontSize: '1.125rem' }}>{stat.value}</div>
                    <div style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>{stat.label}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Completed Tasks Grid */}
        <div className="row g-4">
          {completedTasks.map((task, index) => (
            <div key={task.id} className="col-md-6 col-lg-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
              >
                <div className="card border shadow-sm h-100" style={{ borderColor: '#BBF7D0', backgroundColor: '#F0FDF4', borderRadius: '1rem' }}>
                  <div className="card-body p-4">
                    {/* Success Badge */}
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="badge bg-success d-inline-flex align-items-center gap-1">
                        <CheckCircle style={{ width: '14px', height: '14px' }} />
                        {language === 'ar' ? 'مكتمل' : 'Completed'}
                      </span>
                      <span className="badge" style={{ backgroundColor: '#8B5CF6', color: 'white' }}>
                        <Award style={{ width: '14px', height: '14px' }} className="me-1" />
                        {language === 'ar' ? task.badgeAr : task.badge}
                      </span>
                    </div>

                    {/* Company Header */}
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="d-flex align-items-center justify-content-center rounded" style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, var(--wesam-green) 0%, #059669 100%)', fontSize: '1.5rem' }}>
                        {task.logo}
                      </div>
                      <div className="flex-fill">
                        <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                          {language === 'ar' ? task.titleAr : task.title}
                        </h3>
                        <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{task.company}</p>
                      </div>
                    </div>

                    {/* Earnings & Rating */}
                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <div className="d-flex align-items-center gap-2">
                          <DollarSign style={{ width: '18px', height: '18px', color: 'var(--wesam-green)' }} />
                          <div>
                            <div className="fw-bold" style={{ color: 'var(--wesam-green)', fontSize: '1.125rem' }}>
                              {task.earnings}
                            </div>
                            <div style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>{t('common.sar')}</div>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="d-flex align-items-center gap-2">
                          <Star style={{ width: '18px', height: '18px', color: '#F59E0B', fill: '#F59E0B' }} />
                          <div>
                            <div className="fw-bold" style={{ color: '#F59E0B', fontSize: '1.125rem' }}>
                              {task.rating}
                            </div>
                            <div style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                              {language === 'ar' ? 'تقييم' : 'Rating'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {task.skills.map((skill) => (
                        <span key={skill} className="badge rounded-pill px-2 py-1" style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', color: 'var(--wesam-green)', fontSize: '0.75rem' }}>
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Review */}
                    <div className="p-3 rounded mb-3" style={{ backgroundColor: 'white', border: '1px solid #BBF7D0' }}>
                      <div className="d-flex align-items-start gap-2">
                        <TrendingUp style={{ width: '16px', height: '16px', color: 'var(--wesam-green)', flexShrink: 0, marginTop: '2px' }} />
                        <p className="small mb-0" style={{ color: 'var(--foreground)' }}>
                          "{language === 'ar' ? task.reviewAr : task.review}"
                        </p>
                      </div>
                    </div>

                    {/* Completed Date & View Button */}
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-1">
                        <Calendar style={{ width: '14px', height: '14px', color: 'var(--muted-foreground)' }} />
                        <span style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                          {language === 'ar' ? task.completedDateAr : task.completedDate}
                        </span>
                      </div>
                      <Link to={`/task/${task.id}`} className="btn btn-sm btn-success d-inline-flex align-items-center gap-1">
                        <Eye style={{ width: '14px', height: '14px' }} />
                        {language === 'ar' ? 'عرض' : 'View'}
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-5"
        >
          <h2 className="h5 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'إنجازاتك' : 'Your Achievements'}
          </h2>
          <div className="card border shadow-sm p-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem', background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)' }}>
            <div className="row g-3">
              {[
                { badge: '🏆', title: language === 'ar' ? 'أول مهمة مكتملة' : 'First Task Completed', desc: language === 'ar' ? 'أكملت أول مهمة بنجاح' : 'Successfully completed first task' },
                { badge: '⚡', title: language === 'ar' ? 'تسليم سريع' : 'Fast Delivery', desc: language === 'ar' ? 'سلمت 3 مهام قبل الموعد' : 'Delivered 3 tasks ahead of schedule' },
                { badge: '⭐', title: language === 'ar' ? 'تقييم 5 نجوم' : '5-Star Rating', desc: language === 'ar' ? 'حصلت على تقييم 5 نجوم' : 'Received 5-star rating' },
                { badge: '💎', title: language === 'ar' ? 'خبير متميز' : 'Top Expert', desc: language === 'ar' ? 'تقييم 4.8+ في 6 مهام' : '4.8+ rating across 6 tasks' },
              ].map((achievement, index) => (
                <div key={index} className="col-6 col-md-3">
                  <div className="text-center">
                    <div className="display-4 mb-2">{achievement.badge}</div>
                    <div className="fw-bold mb-1" style={{ color: 'var(--foreground)', fontSize: '0.875rem' }}>{achievement.title}</div>
                    <div style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>{achievement.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
