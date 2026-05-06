/**
 * MVC MAPPING - Top Students Page (Company)
 * Route: /company/top-students (GET)
 * Controller: CompanyController@topStudents
 * Model: Student[] { id, name, avatar, rating, completedTasks, skills, university, earnings }
 * View: TopStudents.tsx (Bootstrap 5 Grid + Cards)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import { Star, Award, CheckCircle, TrendingUp, GraduationCap, Briefcase, Mail } from 'lucide-react';

export default function TopStudents() {
  const { language, t } = useLanguage();

  // Dummy Data - Top Students
  const topStudents = [
    {
      id: 's1',
      name: 'Ahmed Ali',
      nameAr: 'أحمد علي',
      avatar: '👨‍💻',
      rating: 4.9,
      completedTasks: 24,
      skills: ['React', 'TypeScript', 'Node.js', 'UI/UX'],
      university: 'King Saud University',
      universityAr: 'جامعة الملك سعود',
      major: 'Computer Science',
      majorAr: 'علوم الحاسب',
      totalEarnings: 18500,
      successRate: 98,
      badges: ['UI Expert', 'Fast Delivery', 'Top Rated'],
      badgesAr: ['خبير واجهات', 'تسليم سريع', 'الأعلى تقييماً']
    },
    {
      id: 's2',
      name: 'Sara Mohamed',
      nameAr: 'سارة محمد',
      avatar: '👩‍💼',
      rating: 4.8,
      completedTasks: 19,
      skills: ['Figma', 'UI/UX', 'Graphic Design', 'Branding'],
      university: 'King Abdulaziz University',
      universityAr: 'جامعة الملك عبدالعزيز',
      major: 'Graphic Design',
      majorAr: 'التصميم الجرافيكي',
      totalEarnings: 15200,
      successRate: 96,
      badges: ['Design Master', 'Creative Pro', 'Client Favorite'],
      badgesAr: ['ماستر التصميم', 'محترف إبداعي', 'مفضل العملاء']
    },
    {
      id: 's3',
      name: 'Khalid Hassan',
      nameAr: 'خالد حسن',
      avatar: '👨‍🔬',
      rating: 4.9,
      completedTasks: 31,
      skills: ['Python', 'Django', 'PostgreSQL', 'API'],
      university: 'KFUPM',
      universityAr: 'جامعة الملك فهد',
      major: 'Software Engineering',
      majorAr: 'هندسة البرمجيات',
      totalEarnings: 22800,
      successRate: 99,
      badges: ['Backend Pro', 'Database Expert', 'Quality Code'],
      badgesAr: ['محترف الخلفية', 'خبير قواعد بيانات', 'كود عالي الجودة']
    },
    {
      id: 's4',
      name: 'Fatima Ahmad',
      nameAr: 'فاطمة أحمد',
      avatar: '👩‍💻',
      rating: 4.7,
      completedTasks: 16,
      skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      university: 'Princess Nourah University',
      universityAr: 'جامعة الأميرة نورة',
      major: 'Information Technology',
      majorAr: 'تقنية المعلومات',
      totalEarnings: 12400,
      successRate: 94,
      badges: ['Frontend Dev', 'Responsive Design', 'Clean Code'],
      badgesAr: ['مطور واجهات', 'تصميم متجاوب', 'كود نظيف']
    },
    {
      id: 's5',
      name: 'Omar Abdullah',
      nameAr: 'عمر عبدالله',
      avatar: '👨‍🎓',
      rating: 4.8,
      completedTasks: 21,
      skills: ['Mobile Dev', 'Flutter', 'Firebase', 'API'],
      university: 'Imam University',
      universityAr: 'جامعة الإمام',
      major: 'Mobile Development',
      majorAr: 'تطوير الجوال',
      totalEarnings: 16900,
      successRate: 97,
      badges: ['Mobile Expert', 'App Developer', 'Innovation'],
      badgesAr: ['خبير الجوال', 'مطور تطبيقات', 'إبداع']
    },
    {
      id: 's6',
      name: 'Layla Saeed',
      nameAr: 'ليلى سعيد',
      avatar: '👩‍🎨',
      rating: 4.9,
      completedTasks: 18,
      skills: ['Content Writing', 'SEO', 'Arabic', 'Marketing'],
      university: 'King Saud University',
      universityAr: 'جامعة الملك سعود',
      major: 'Digital Marketing',
      majorAr: 'التسويق الرقمي',
      totalEarnings: 11800,
      successRate: 95,
      badges: ['Content Creator', 'SEO Master', 'Native Arabic'],
      badgesAr: ['صانع محتوى', 'ماستر SEO', 'لغة عربية أصيلة']
    },
  ];

  const stats = [
    { label: language === 'ar' ? 'إجمالي الطلاب' : 'Total Students', value: topStudents.length, icon: <Award style={{ width: '24px', height: '24px' }} />, color: 'var(--wesam-blue)' },
    { label: language === 'ar' ? 'متوسط التقييم' : 'Avg Rating', value: '4.8 ⭐', icon: <Star style={{ width: '24px', height: '24px' }} />, color: '#F59E0B' },
    { label: language === 'ar' ? 'إجمالي المهام' : 'Total Tasks', value: topStudents.reduce((sum, s) => sum + s.completedTasks, 0), icon: <CheckCircle style={{ width: '24px', height: '24px' }} />, color: 'var(--wesam-green)' },
    { label: language === 'ar' ? 'معدل النجاح' : 'Success Rate', value: '97%', icon: <TrendingUp style={{ width: '24px', height: '24px' }} />, color: '#8B5CF6' },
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
            {language === 'ar' ? 'أفضل الطلاب' : 'Top Students'}
          </h1>
          <p style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'تعرف على أفضل الطلاب المتميزين في المنصة' : 'Discover the best performing students on the platform'}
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
              <div className="card border shadow-sm p-3 text-center h-100" style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-center justify-content-center mb-2" style={{ color: stat.color }}>
                  {stat.icon}
                </div>
                <div className="h4 fw-bold mb-1" style={{ color: stat.color }}>{stat.value}</div>
                <div className="small" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Students Grid */}
        <div className="row g-4">
          {topStudents.map((student, index) => (
            <div key={student.id} className="col-md-6 col-lg-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
              >
                <div className="card border shadow-sm h-100" style={{ borderColor: 'var(--border)', borderRadius: '1rem', cursor: 'pointer', transition: 'transform 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div className="card-body p-4">
                    {/* Rank Badge */}
                    {index < 3 && (
                      <div className="position-absolute" style={{ top: '1rem', right: '1rem' }}>
                        <span className="badge" style={{ backgroundColor: index === 0 ? '#F59E0B' : index === 1 ? '#9CA3AF' : '#CD7F32', fontSize: '1.25rem' }}>
                          #{index + 1}
                        </span>
                      </div>
                    )}

                    {/* Student Avatar & Info */}
                    <div className="text-center mb-4">
                      <div className="d-inline-flex align-items-center justify-content-center mb-3" style={{
                        width: '96px',
                        height: '96px',
                        background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)',
                        borderRadius: '50%',
                        fontSize: '3rem',
                        border: '4px solid white',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                      }}>
                        {student.avatar}
                      </div>
                      <h3 className="h5 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
                        {language === 'ar' ? student.nameAr : student.name}
                      </h3>
                      <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
                        <GraduationCap style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                        <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                          {language === 'ar' ? student.majorAr : student.major}
                        </p>
                      </div>
                      <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                        {language === 'ar' ? student.universityAr : student.university}
                      </p>
                    </div>

                    {/* Rating & Stats */}
                    <div className="row g-2 mb-3 pb-3 border-bottom" style={{ borderColor: 'var(--border)' }}>
                      <div className="col-4 text-center">
                        <div className="d-flex align-items-center justify-content-center gap-1 mb-1">
                          <Star style={{ width: '18px', height: '18px', color: '#F59E0B', fill: '#F59E0B' }} />
                          <span className="fw-bold" style={{ color: '#F59E0B', fontSize: '1.125rem' }}>{student.rating}</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                          {language === 'ar' ? 'تقييم' : 'Rating'}
                        </div>
                      </div>
                      <div className="col-4 text-center">
                        <div className="fw-bold mb-1" style={{ color: 'var(--wesam-green)', fontSize: '1.125rem' }}>
                          {student.completedTasks}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                          {language === 'ar' ? 'مهام' : 'Tasks'}
                        </div>
                      </div>
                      <div className="col-4 text-center">
                        <div className="fw-bold mb-1" style={{ color: 'var(--wesam-blue)', fontSize: '1.125rem' }}>
                          {student.successRate}%
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                          {language === 'ar' ? 'نجاح' : 'Success'}
                        </div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-3">
                      <div className="small fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                        {language === 'ar' ? 'المهارات' : 'Skills'}
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        {student.skills.slice(0, 4).map((skill) => (
                          <span key={skill} className="badge rounded-pill px-2 py-1" style={{ backgroundColor: 'var(--wesam-bg)', color: 'var(--wesam-blue)', fontSize: '0.7rem' }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="mb-3">
                      <div className="small fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                        {language === 'ar' ? 'الشارات' : 'Badges'}
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        {(language === 'ar' ? student.badgesAr : student.badges).slice(0, 2).map((badge, i) => (
                          <span key={i} className="badge d-inline-flex align-items-center gap-1" style={{ backgroundColor: '#8B5CF6', color: 'white', fontSize: '0.7rem' }}>
                            <Award style={{ width: '12px', height: '12px' }} />
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Earnings */}
                    <div className="p-3 rounded mb-3" style={{ backgroundColor: 'var(--wesam-bg)' }}>
                      <div className="d-flex align-items-center justify-content-between">
                        <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                          {language === 'ar' ? 'إجمالي الأرباح' : 'Total Earnings'}
                        </span>
                        <span className="fw-bold" style={{ color: 'var(--wesam-green)' }}>
                          {student.totalEarnings.toLocaleString()} {t('common.sar')}
                        </span>
                      </div>
                    </div>

                    {/* Contact Button */}
                    <button className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2">
                      <Mail style={{ width: '16px', height: '16px' }} />
                      {language === 'ar' ? 'تواصل' : 'Contact'}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Hire Top Talent CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card border shadow-sm mt-5 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem', background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)' }}
        >
          <div className="row align-items-center">
            <div className="col-md-8 text-white">
              <h3 className="h5 fw-bold mb-2">
                {language === 'ar' ? 'وظّف أفضل المواهب' : 'Hire Top Talent'}
              </h3>
              <p className="mb-0">
                {language === 'ar'
                  ? 'جميع هؤلاء الطلاب حاصلون على تقييم 4.5+ ومعدل نجاح أعلى من 90٪'
                  : 'All these students have 4.5+ rating and 90%+ success rate'}
              </p>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <Link to="/company/tasks/create" className="btn btn-light btn-lg">
                {language === 'ar' ? 'نشر مهمة جديدة' : 'Post New Task'}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
