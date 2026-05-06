/**
 * MVC MAPPING - Completed Projects Page (Company)
 * Route: /company/completed (GET)
 * Controller: CompanyController@completedProjects
 * Model: CompletedProject[] { id, title, student, completedDate, paid, rating, review }
 * View: CompletedProjects.tsx (Bootstrap 5 Grid + Cards + Table)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import { CheckCircle, Star, DollarSign, Calendar, User, TrendingUp, Award, Eye } from 'lucide-react';

export default function CompletedProjects() {
  const { language, t } = useLanguage();

  // Dummy Data - Completed Projects
  const completedProjects = [
    {
      id: 'proj1',
      taskId: 't101',
      title: 'Admin Dashboard Development',
      titleAr: 'تطوير لوحة تحكم الإدارة',
      student: 'Ahmed Ali',
      studentAr: 'أحمد علي',
      studentId: 's1',
      studentAvatar: '👨‍💻',
      completedDate: '2026-04-01',
      completedDateAr: '1 أبريل 2026',
      paid: 1200,
      rating: 4.9,
      review: 'Excellent work! Clean code and delivered on time.',
      reviewAr: 'عمل ممتاز! كود نظيف وتسليم في الموعد.',
      skills: ['React', 'TypeScript'],
      deliveryTime: '2 weeks',
      deliveryTimeAr: 'أسبوعان',
      quality: 'Excellent',
      qualityAr: 'ممتاز'
    },
    {
      id: 'proj2',
      taskId: 't102',
      title: 'Mobile App UI Design',
      titleAr: 'تصميم واجهة تطبيق جوال',
      student: 'Sara Mohamed',
      studentAr: 'سارة محمد',
      studentId: 's2',
      studentAvatar: '👩‍💼',
      completedDate: '2026-03-28',
      completedDateAr: '28 مارس 2026',
      paid: 800,
      rating: 5.0,
      review: 'Outstanding design! Exactly what we needed.',
      reviewAr: 'تصميم رائع! بالضبط ما نحتاجه.',
      skills: ['Figma', 'UI/UX'],
      deliveryTime: '1 week',
      deliveryTimeAr: 'أسبوع واحد',
      quality: 'Excellent',
      qualityAr: 'ممتاز'
    },
    {
      id: 'proj3',
      taskId: 't103',
      title: 'API Integration Project',
      titleAr: 'مشروع تكامل API',
      student: 'Khalid Hassan',
      studentAr: 'خالد حسن',
      studentId: 's3',
      studentAvatar: '👨‍🔬',
      completedDate: '2026-03-25',
      completedDateAr: '25 مارس 2026',
      paid: 1500,
      rating: 4.8,
      review: 'Professional API implementation with documentation.',
      reviewAr: 'تنفيذ احترافي لـ API مع توثيق.',
      skills: ['Node.js', 'API'],
      deliveryTime: '3 weeks',
      deliveryTimeAr: '3 أسابيع',
      quality: 'Very Good',
      qualityAr: 'جيد جداً'
    },
    {
      id: 'proj4',
      taskId: 't104',
      title: 'Landing Page Development',
      titleAr: 'تطوير صفحة هبوط',
      student: 'Fatima Ahmad',
      studentAr: 'فاطمة أحمد',
      studentId: 's4',
      studentAvatar: '👩‍💻',
      completedDate: '2026-03-20',
      completedDateAr: '20 مارس 2026',
      paid: 500,
      rating: 4.7,
      review: 'Great responsive design. Quick delivery.',
      reviewAr: 'تصميم متجاوب رائع. تسليم سريع.',
      skills: ['HTML', 'Bootstrap'],
      deliveryTime: '3 days',
      deliveryTimeAr: '3 أيام',
      quality: 'Very Good',
      qualityAr: 'جيد جداً'
    },
    {
      id: 'proj5',
      taskId: 't105',
      title: 'Content Writing - Arabic',
      titleAr: 'كتابة محتوى - عربي',
      student: 'Layla Saeed',
      studentAr: 'ليلى سعيد',
      studentId: 's6',
      studentAvatar: '👩‍🎨',
      completedDate: '2026-03-18',
      completedDateAr: '18 مارس 2026',
      paid: 400,
      rating: 4.9,
      review: 'Perfect Arabic content with excellent SEO.',
      reviewAr: 'محتوى عربي مثالي مع SEO ممتاز.',
      skills: ['Writing', 'SEO'],
      deliveryTime: '5 days',
      deliveryTimeAr: '5 أيام',
      quality: 'Excellent',
      qualityAr: 'ممتاز'
    },
    {
      id: 'proj6',
      taskId: 't106',
      title: 'Database Optimization',
      titleAr: 'تحسين قاعدة البيانات',
      student: 'Omar Abdullah',
      studentAr: 'عمر عبدالله',
      studentId: 's5',
      studentAvatar: '👨‍🎓',
      completedDate: '2026-03-15',
      completedDateAr: '15 مارس 2026',
      paid: 1100,
      rating: 4.8,
      review: 'Significantly improved performance. Expert work.',
      reviewAr: 'حسّن الأداء بشكل كبير. عمل خبير.',
      skills: ['MySQL', 'Performance'],
      deliveryTime: '2 weeks',
      deliveryTimeAr: 'أسبوعان',
      quality: 'Excellent',
      qualityAr: 'ممتاز'
    },
  ];

  const totalPaid = completedProjects.reduce((sum, p) => sum + p.paid, 0);
  const averageRating = (completedProjects.reduce((sum, p) => sum + p.rating, 0) / completedProjects.length).toFixed(1);

  const stats = [
    { label: language === 'ar' ? 'إجمالي المشاريع' : 'Total Projects', value: completedProjects.length, icon: <CheckCircle style={{ width: '24px', height: '24px' }} />, color: 'var(--wesam-green)' },
    { label: language === 'ar' ? 'إجمالي المدفوعات' : 'Total Paid', value: `${totalPaid.toLocaleString()} ${t('common.sar')}`, icon: <DollarSign style={{ width: '24px', height: '24px' }} />, color: 'var(--wesam-blue)' },
    { label: language === 'ar' ? 'متوسط التقييم' : 'Avg Rating', value: `${averageRating} ⭐`, icon: <Star style={{ width: '24px', height: '24px' }} />, color: '#F59E0B' },
    { label: language === 'ar' ? 'معدل النجاح' : 'Success Rate', value: '100%', icon: <TrendingUp style={{ width: '24px', height: '24px' }} />, color: '#8B5CF6' },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="company" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <h1 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'المشاريع المكتملة' : 'Completed Projects'}
          </h1>
          <p style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'عرض جميع المشاريع التي تم إنجازها بنجاح' : 'View all successfully completed projects'}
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

        {/* Projects Grid */}
        <div className="row g-4">
          {completedProjects.map((project, index) => (
            <div key={project.id} className="col-md-6 col-lg-4">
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
                      <div className="d-flex align-items-center gap-1">
                        <Star style={{ width: '16px', height: '16px', color: '#F59E0B', fill: '#F59E0B' }} />
                        <span className="fw-bold" style={{ color: '#F59E0B' }}>{project.rating}</span>
                      </div>
                    </div>

                    {/* Project Title */}
                    <h3 className="fw-semibold mb-3" style={{ color: 'var(--foreground)', fontSize: '1.125rem' }}>
                      {language === 'ar' ? project.titleAr : project.title}
                    </h3>

                    {/* Student Info */}
                    <div className="d-flex align-items-center gap-3 mb-3 p-3 rounded" style={{ backgroundColor: 'white' }}>
                      <div className="d-flex align-items-center justify-content-center rounded-circle" style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)', fontSize: '1.5rem' }}>
                        {project.studentAvatar}
                      </div>
                      <div className="flex-fill">
                        <div className="fw-semibold" style={{ color: 'var(--foreground)', fontSize: '0.875rem' }}>
                          {language === 'ar' ? project.studentAr : project.student}
                        </div>
                        <div className="d-flex align-items-center gap-1">
                          <User style={{ width: '12px', height: '12px', color: 'var(--muted-foreground)' }} />
                          <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                            {language === 'ar' ? 'الطالب' : 'Student'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Payment & Date */}
                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <div className="d-flex align-items-center gap-2">
                          <DollarSign style={{ width: '18px', height: '18px', color: 'var(--wesam-green)' }} />
                          <div>
                            <div className="fw-bold" style={{ color: 'var(--wesam-green)', fontSize: '1.125rem' }}>
                              {project.paid}
                            </div>
                            <div style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                              {language === 'ar' ? 'مدفوع' : 'Paid'}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="d-flex align-items-center gap-2">
                          <Calendar style={{ width: '18px', height: '18px', color: 'var(--muted-foreground)' }} />
                          <div>
                            <div className="fw-bold" style={{ color: 'var(--foreground)', fontSize: '0.875rem' }}>
                              {language === 'ar' ? project.deliveryTimeAr : project.deliveryTime}
                            </div>
                            <div style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                              {language === 'ar' ? 'المدة' : 'Duration'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {project.skills.map((skill) => (
                        <span key={skill} className="badge rounded-pill px-2 py-1" style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', color: 'var(--wesam-green)', fontSize: '0.75rem' }}>
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Review */}
                    <div className="p-3 rounded mb-3" style={{ backgroundColor: 'white', border: '1px solid #BBF7D0' }}>
                      <div className="d-flex align-items-start gap-2">
                        <Award style={{ width: '16px', height: '16px', color: 'var(--wesam-green)', flexShrink: 0, marginTop: '2px' }} />
                        <p className="small mb-0" style={{ color: 'var(--foreground)' }}>
                          "{language === 'ar' ? project.reviewAr : project.review}"
                        </p>
                      </div>
                    </div>

                    {/* Quality Badge & View Button */}
                    <div className="d-flex align-items-center justify-content-between">
                      <span className="badge bg-success">
                        {language === 'ar' ? project.qualityAr : project.quality}
                      </span>
                      <Link to={`/task/${project.taskId}`} className="btn btn-sm btn-success d-inline-flex align-items-center gap-1">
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

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card border shadow-sm mt-5 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem', background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)' }}
        >
          <div className="row align-items-center">
            <div className="col-md-8">
              <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? '🎉 إنجاز رائع!' : '🎉 Great Achievement!'}
              </h3>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                {language === 'ar'
                  ? `أكملت ${completedProjects.length} مشاريع بمتوسط تقييم ${averageRating} نجوم. استمر في العمل مع أفضل المواهب!`
                  : `You've completed ${completedProjects.length} projects with ${averageRating} star average. Keep working with top talent!`}
              </p>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <Link to="/company/tasks/create" className="btn btn-primary btn-lg">
                {language === 'ar' ? 'نشر مهمة جديدة' : 'Post New Task'}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
