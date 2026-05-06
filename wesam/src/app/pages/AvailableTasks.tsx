/**
 * MVC MAPPING - Available Tasks Page (Student)
 * Route: /tasks (GET)
 * Controller: TaskController@index
 * Model: Task[] { id, title, company, budget, deadline, skills, applicants, difficulty }
 * View: AvailableTasks.tsx (Bootstrap 5 Grid + Cards)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Badge } from '../components/Badge';
import { motion } from 'motion/react';
import { Search, Filter, DollarSign, Clock, Users, Star, TrendingUp } from 'lucide-react';

export default function AvailableTasks() {
  const { language, t } = useLanguage();

  // Dummy Data - Available Tasks
  const availableTasks = [
    {
      id: 't1',
      title: 'Build React Dashboard',
      titleAr: 'بناء لوحة تحكم React',
      company: 'TechCorp',
      companyId: 'c1',
      logo: '🚀',
      budget: 850,
      deadline: '5 days',
      deadlineAr: '5 أيام',
      skills: ['React', 'TypeScript', 'API'],
      applicants: 12,
      difficulty: 'intermediate',
      rating: 4.8,
      description: 'Build a modern admin dashboard with charts and analytics',
      descriptionAr: 'بناء لوحة تحكم إدارية حديثة مع الرسوم البيانية والتحليلات'
    },
    {
      id: 't2',
      title: 'UI Design for Mobile App',
      titleAr: 'تصميم واجهة مستخدم لتطبيق جوال',
      company: 'DesignHub',
      companyId: 'c2',
      logo: '🎨',
      budget: 600,
      deadline: '7 days',
      deadlineAr: '7 أيام',
      skills: ['Figma', 'UI/UX', 'Mobile'],
      applicants: 8,
      difficulty: 'beginner',
      rating: 4.9,
      description: 'Design beautiful mobile app interface in Figma',
      descriptionAr: 'تصميم واجهة تطبيق جوال جميلة في Figma'
    },
    {
      id: 't3',
      title: 'API Integration Project',
      titleAr: 'مشروع تكامل API',
      company: 'DataFlow',
      companyId: 'c3',
      logo: '⚡',
      budget: 1200,
      deadline: '10 days',
      deadlineAr: '10 أيام',
      skills: ['Node.js', 'REST API', 'Database'],
      applicants: 15,
      difficulty: 'advanced',
      rating: 4.7,
      description: 'Integrate third-party APIs into existing system',
      descriptionAr: 'دمج واجهات برمجية خارجية في النظام الحالي'
    },
    {
      id: 't4',
      title: 'Landing Page Development',
      titleAr: 'تطوير صفحة هبوط',
      company: 'MarketPro',
      companyId: 'c4',
      logo: '🌟',
      budget: 400,
      deadline: '3 days',
      deadlineAr: '3 أيام',
      skills: ['HTML', 'CSS', 'Bootstrap'],
      applicants: 20,
      difficulty: 'beginner',
      rating: 4.6,
      description: 'Create responsive landing page with Bootstrap',
      descriptionAr: 'إنشاء صفحة هبوط متجاوبة باستخدام Bootstrap'
    },
    {
      id: 't5',
      title: 'E-commerce Backend',
      titleAr: 'خلفية متجر إلكتروني',
      company: 'ShopTech',
      companyId: 'c5',
      logo: '🛒',
      budget: 1500,
      deadline: '14 days',
      deadlineAr: '14 يوم',
      skills: ['Python', 'Django', 'PostgreSQL'],
      applicants: 6,
      difficulty: 'advanced',
      rating: 4.9,
      description: 'Build scalable e-commerce backend system',
      descriptionAr: 'بناء نظام خلفي قابل للتطوير للتجارة الإلكترونية'
    },
    {
      id: 't6',
      title: 'Content Writing - Arabic',
      titleAr: 'كتابة محتوى - عربي',
      company: 'ContentHub',
      companyId: 'c6',
      logo: '✍️',
      budget: 300,
      deadline: '5 days',
      deadlineAr: '5 أيام',
      skills: ['Writing', 'Arabic', 'SEO'],
      applicants: 25,
      difficulty: 'beginner',
      rating: 4.5,
      description: 'Write SEO-optimized Arabic content for blog',
      descriptionAr: 'كتابة محتوى عربي محسّن لمحركات البحث للمدونة'
    },
  ];

  const difficultyLabels = {
    beginner: { en: 'Beginner', ar: 'مبتدئ', color: 'success' },
    intermediate: { en: 'Intermediate', ar: 'متوسط', color: 'warning' },
    advanced: { en: 'Advanced', ar: 'متقدم', color: 'danger' },
  };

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
            {language === 'ar' ? 'المهام المتاحة' : 'Available Tasks'}
          </h1>
          <p style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'تصفح واختر المهام المناسبة لمهاراتك' : 'Browse and apply for tasks that match your skills'}
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="row g-3">
            <div className="col-md-6">
              <div className="position-relative">
                <Search
                  className="position-absolute"
                  style={{
                    left: language === 'ar' ? 'auto' : '12px',
                    right: language === 'ar' ? '12px' : 'auto',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '20px',
                    height: '20px',
                    color: 'var(--muted-foreground)'
                  }}
                />
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder={language === 'ar' ? 'ابحث عن مهام...' : 'Search tasks...'}
                  style={{
                    paddingLeft: language === 'ar' ? '1rem' : '3rem',
                    paddingRight: language === 'ar' ? '3rem' : '1rem',
                    borderColor: 'var(--border)'
                  }}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select className="form-select form-select-lg" style={{ borderColor: 'var(--border)' }}>
                <option>{language === 'ar' ? 'كل المستويات' : 'All Levels'}</option>
                <option>{language === 'ar' ? 'مبتدئ' : 'Beginner'}</option>
                <option>{language === 'ar' ? 'متوسط' : 'Intermediate'}</option>
                <option>{language === 'ar' ? 'متقدم' : 'Advanced'}</option>
              </select>
            </div>
            <div className="col-md-3">
              <button className="btn btn-lg w-100 d-flex align-items-center justify-content-center gap-2" style={{ backgroundColor: 'var(--wesam-blue)', color: 'white' }}>
                <Filter style={{ width: '20px', height: '20px' }} />
                {language === 'ar' ? 'تصفية' : 'Filter'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="row g-3 mb-4"
        >
          {[
            { label: language === 'ar' ? 'إجمالي المهام' : 'Total Tasks', value: availableTasks.length, icon: <TrendingUp style={{ width: '20px', height: '20px' }} /> },
            { label: language === 'ar' ? 'متوسط الميزانية' : 'Avg Budget', value: `${Math.round(availableTasks.reduce((acc, t) => acc + t.budget, 0) / availableTasks.length)} ${t('common.sar')}`, icon: <DollarSign style={{ width: '20px', height: '20px' }} /> },
            { label: language === 'ar' ? 'إجمالي المتقدمين' : 'Total Applicants', value: availableTasks.reduce((acc, t) => acc + t.applicants, 0), icon: <Users style={{ width: '20px', height: '20px' }} /> },
          ].map((stat, index) => (
            <div key={index} className="col-md-4">
              <div className="card border shadow-sm p-3" style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center justify-content-center rounded" style={{ width: '48px', height: '48px', backgroundColor: 'var(--wesam-bg)', color: 'var(--wesam-blue)' }}>
                    {stat.icon}
                  </div>
                  <div>
                    <div className="h5 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>{stat.value}</div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tasks Grid */}
        <div className="row g-4">
          {availableTasks.map((task, index) => {
            const diffLabel = difficultyLabels[task.difficulty];
            return (
              <div key={task.id} className="col-md-6 col-lg-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Link to={`/task/${task.id}`} style={{ textDecoration: 'none' }}>
                    <div className="card border shadow-sm h-100" style={{ borderColor: 'var(--border)', borderRadius: '1rem', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = '0 0.5rem 1.5rem rgba(0,0,0,0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '';
                      }}
                    >
                      <div className="card-body p-4">
                        {/* Company Header */}
                        <div className="d-flex align-items-center gap-3 mb-3">
                          <div className="d-flex align-items-center justify-content-center rounded" style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)', fontSize: '1.5rem' }}>
                            {task.logo}
                          </div>
                          <div className="flex-fill">
                            <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                              {language === 'ar' ? task.titleAr : task.title}
                            </h3>
                            <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{task.company}</p>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="small mb-3" style={{ color: 'var(--muted-foreground)', minHeight: '40px' }}>
                          {language === 'ar' ? task.descriptionAr : task.description}
                        </p>

                        {/* Skills */}
                        <div className="d-flex flex-wrap gap-2 mb-3">
                          {task.skills.map((skill) => (
                            <span key={skill} className="badge rounded-pill px-3 py-1" style={{ backgroundColor: 'var(--wesam-bg)', color: 'var(--wesam-blue)', fontSize: '0.75rem' }}>
                              {skill}
                            </span>
                          ))}
                        </div>

                        {/* Stats */}
                        <div className="row g-2 mb-3">
                          <div className="col-6">
                            <div className="d-flex align-items-center gap-2">
                              <DollarSign style={{ width: '16px', height: '16px', color: 'var(--wesam-green)' }} />
                              <span className="fw-bold" style={{ color: 'var(--wesam-green)' }}>{task.budget} {t('common.sar')}</span>
                            </div>
                          </div>
                          <div className="col-6">
                            <div className="d-flex align-items-center gap-2">
                              <Clock style={{ width: '16px', height: '16px', color: 'var(--wesam-orange)' }} />
                              <span className="small" style={{ color: 'var(--foreground)' }}>{language === 'ar' ? task.deadlineAr : task.deadline}</span>
                            </div>
                          </div>
                          <div className="col-6">
                            <div className="d-flex align-items-center gap-2">
                              <Users style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                              <span className="small" style={{ color: 'var(--muted-foreground)' }}>{task.applicants} {language === 'ar' ? 'متقدم' : 'applicants'}</span>
                            </div>
                          </div>
                          <div className="col-6">
                            <div className="d-flex align-items-center gap-2">
                              <Star style={{ width: '16px', height: '16px', color: '#F59E0B', fill: '#F59E0B' }} />
                              <span className="small fw-semibold" style={{ color: 'var(--foreground)' }}>{task.rating}</span>
                            </div>
                          </div>
                        </div>

                        {/* Difficulty Badge */}
                        <div className="d-flex align-items-center justify-content-between">
                          <span className={`badge bg-${diffLabel.color}`}>
                            {language === 'ar' ? diffLabel.ar : diffLabel.en}
                          </span>
                          <span className="small fw-semibold" style={{ color: 'var(--wesam-blue)' }}>
                            {language === 'ar' ? 'عرض التفاصيل ←' : 'View Details →'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-5"
        >
          <button className="btn btn-lg px-5" style={{ borderColor: 'var(--wesam-blue)', borderWidth: '2px', borderStyle: 'solid', color: 'var(--wesam-blue)', backgroundColor: 'transparent' }}>
            {language === 'ar' ? 'تحميل المزيد' : 'Load More Tasks'}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
