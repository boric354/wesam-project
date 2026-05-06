/**
 * MVC MAPPING - Company Profile Page
 * Route: /company/profile/:companyId (GET, PUT)
 * Controller: CompanyController@show, CompanyController@update
 * Model: Company { id, name, logo, industry, description, rating }
 * View: CompanyProfile.tsx (Bootstrap 5 Grid + Cards + Forms)
 */

import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { TaskCard } from '../components/TaskCard';
import { Badge } from '../components/Badge';
import { motion } from 'motion/react';
import { Building2, MapPin, Users, Star, CheckCircle, Clock, TrendingUp, Mail, Phone, Globe, Edit2, Award, Briefcase } from 'lucide-react';
import { companies, tasks, getCompanyById, getTasksByCompany } from '../data/mockData';

export default function CompanyProfile() {
  const { companyId } = useParams();
  const { language, t } = useLanguage();
  const [isEditMode, setIsEditMode] = useState(false);

  // For demo, use first company or find by ID
  const company = companyId ? getCompanyById(companyId) : companies[0];
  const companyTasks = company ? getTasksByCompany(company.id) : [];
  const activeTasks = companyTasks.filter(task => task.status === 'active');
  const completedTasks = companyTasks.filter(task => task.status === 'completed');

  if (!company) {
    return (
      <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <Navbar variant="dashboard" />
        <div className="container py-5 text-center" style={{ maxWidth: '1100px' }}>
          <h1 className="h4 fw-bold" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'الشركة غير موجودة' : 'Company not found'}
          </h1>
        </div>
      </div>
    );
  }

  const stats = [
    { label: language === 'ar' ? 'المهام المنشورة' : 'Posted Tasks', value: companyTasks.length.toString(), icon: <Briefcase style={{ width: '20px', height: '20px' }} /> },
    { label: language === 'ar' ? 'المهام النشطة' : 'Active Tasks', value: activeTasks.length.toString(), icon: <Clock style={{ width: '20px', height: '20px' }} /> },
    { label: language === 'ar' ? 'المكتملة' : 'Completed', value: completedTasks.length.toString(), icon: <CheckCircle style={{ width: '20px', height: '20px' }} /> },
    { label: language === 'ar' ? 'معدل الإنجاز' : 'Success Rate', value: '96%', icon: <TrendingUp style={{ width: '20px', height: '20px' }} /> },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" />

      <div className="container py-4" style={{ maxWidth: '1100px' }}>
        {/* Company Header Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="d-flex align-items-start justify-content-between mb-4">
            <div className="d-flex align-items-center gap-4">
              {/* Company Logo */}
              <div className="position-relative">
                <div
                  className="d-flex align-items-center justify-content-center shadow"
                  style={{
                    width: '128px',
                    height: '128px',
                    background: 'linear-gradient(135deg, var(--wesam-green) 0%, var(--wesam-green-light) 100%)',
                    borderRadius: '1rem',
                    fontSize: '4rem'
                  }}
                >
                  {company.logo}
                </div>
                {/* Verified Badge */}
                <div
                  className="position-absolute d-flex align-items-center justify-content-center border border-4 border-white shadow"
                  style={{
                    bottom: '-0.5rem',
                    right: '-0.5rem',
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'var(--wesam-blue)',
                    borderRadius: '50%'
                  }}
                >
                  <CheckCircle style={{ width: '24px', height: '24px', color: 'white' }} />
                </div>
              </div>

              <div>
                <div className="d-flex align-items-center gap-3 mb-2">
                  <h1 className="h3 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>{company.name}</h1>
                  <Badge status="approved" label={language === 'ar' ? 'موثق' : 'Verified'} />
                </div>
                <p className="mb-3" style={{ color: 'var(--muted-foreground)', fontSize: '1.125rem' }}>{company.industry}</p>

                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="d-flex align-items-center gap-1">
                    <MapPin style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                    <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                      {language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <Star style={{ width: '16px', height: '16px', color: '#EAB308', fill: '#EAB308' }} />
                    <span className="small fw-semibold" style={{ color: 'var(--foreground)' }}>4.8</span>
                    <span className="small" style={{ color: 'var(--muted-foreground)' }}>({companyTasks.length} {language === 'ar' ? 'مهام' : 'tasks'})</span>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <Users style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                    <span className="small" style={{ color: 'var(--muted-foreground)' }}>50-200 {language === 'ar' ? 'موظف' : 'employees'}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className="btn d-flex align-items-center gap-2 px-3 py-2"
              style={{ backgroundColor: 'var(--wesam-green)', color: 'white', borderRadius: '0.75rem' }}
            >
              <Edit2 style={{ width: '16px', height: '16px' }} />
              {isEditMode ? t('common.save') : t('common.edit')}
            </button>
          </div>

          {/* About Section */}
          <div className="mb-4">
            <h3 className="fw-semibold mb-3" style={{ color: 'var(--foreground)', fontSize: '1.125rem' }}>
              {language === 'ar' ? 'عن الشركة' : 'About Company'}
            </h3>
            <p style={{ color: 'var(--muted-foreground)', lineHeight: '1.6' }}>
              {company.description}. {language === 'ar'
                ? 'نحن ملتزمون بتوفير فرص تدريب عملية للطلاب الموهوبين ونؤمن ببناء جيل المستقبل من خلال التجربة العملية.'
                : 'We are committed to providing practical training opportunities for talented students and believe in building the future generation through hands-on experience.'}
            </p>
          </div>

          {/* Contact Info (Private/Edit Mode) */}
          {isEditMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="pt-4 border-top"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label small fw-medium d-block" style={{ color: 'var(--foreground)' }}>
                    <Mail style={{ width: '16px', height: '16px' }} className="me-2" />
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <input
                    type="email"
                    defaultValue="hr@techvision.sa"
                    className="form-control"
                    style={{
                      backgroundColor: 'var(--wesam-bg)',
                      borderColor: 'var(--border)'
                    }}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-medium d-block" style={{ color: 'var(--foreground)' }}>
                    <Phone style={{ width: '16px', height: '16px' }} className="me-2" />
                    {language === 'ar' ? 'الهاتف' : 'Phone'}
                  </label>
                  <input
                    type="tel"
                    defaultValue="+966 11 234 5678"
                    className="form-control"
                    style={{
                      backgroundColor: 'var(--wesam-bg)',
                      borderColor: 'var(--border)'
                    }}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-medium d-block" style={{ color: 'var(--foreground)' }}>
                    <Globe style={{ width: '16px', height: '16px' }} className="me-2" />
                    {language === 'ar' ? 'الموقع' : 'Website'}
                  </label>
                  <input
                    type="url"
                    defaultValue="www.techvision.sa"
                    className="form-control"
                    style={{
                      backgroundColor: 'var(--wesam-bg)',
                      borderColor: 'var(--border)'
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Stats Grid */}
        <div className="row g-3 mb-4">
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-md-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="card border shadow-sm p-4 text-center"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <div
                  className="d-inline-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'linear-gradient(135deg, var(--wesam-green) 0%, var(--wesam-green-light) 100%)',
                    borderRadius: '0.75rem',
                    color: 'white'
                  }}
                >
                  {stat.icon}
                </div>
                <div className="h3 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{stat.value}</div>
                <div className="small" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Tasks Tabs */}
        <div className="row g-4 mb-4">
          {/* Active Tasks */}
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card border shadow-sm p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h2 className="h5 fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <Clock style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
                  {language === 'ar' ? 'المهام النشطة' : 'Active Tasks'}
                </h2>
                <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                  {activeTasks.length} {language === 'ar' ? 'مهام' : 'tasks'}
                </span>
              </div>

              {activeTasks.length > 0 ? (
                <div className="d-flex flex-column gap-3">
                  {activeTasks.slice(0, 3).map(task => (
                    <Link key={task.id} to={`/task/${task.id}`} style={{ textDecoration: 'none' }}>
                      <div
                        className="p-3 border rounded"
                        style={{ borderColor: 'var(--border)', cursor: 'pointer' }}
                      >
                        <h3 className="fw-semibold mb-2" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                          {language === 'ar' ? task.titleAr : task.title}
                        </h3>
                        <div className="d-flex align-items-center justify-content-between small">
                          <span style={{ color: 'var(--muted-foreground)' }}>{task.deadline}</span>
                          <span className="fw-semibold" style={{ color: 'var(--wesam-green)' }}>{task.reward} {t('common.sar')}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-5" style={{ color: 'var(--muted-foreground)' }}>
                  {language === 'ar' ? 'لا توجد مهام نشطة' : 'No active tasks'}
                </div>
              )}
            </motion.div>
          </div>

          {/* Completed Tasks */}
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="card border shadow-sm p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h2 className="h5 fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <CheckCircle style={{ width: '24px', height: '24px', color: 'var(--wesam-green)' }} />
                  {language === 'ar' ? 'المهام المكتملة' : 'Completed Tasks'}
                </h2>
                <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                  {completedTasks.length} {language === 'ar' ? 'مهام' : 'tasks'}
                </span>
              </div>

              {completedTasks.length > 0 ? (
                <div className="d-flex flex-column gap-3">
                  {completedTasks.slice(0, 3).map(task => (
                    <Link key={task.id} to={`/task/${task.id}`} style={{ textDecoration: 'none' }}>
                      <div
                        className="p-3 border rounded"
                        style={{ borderColor: 'var(--border)', cursor: 'pointer' }}
                      >
                        <h3 className="fw-semibold mb-2" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                          {language === 'ar' ? task.titleAr : task.title}
                        </h3>
                        <div className="d-flex align-items-center gap-2">
                          <CheckCircle style={{ width: '16px', height: '16px', color: 'var(--wesam-green)' }} />
                          <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                            {language === 'ar' ? 'مكتمل' : 'Completed'}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-5" style={{ color: 'var(--muted-foreground)' }}>
                  {language === 'ar' ? 'لا توجد مهام مكتملة بعد' : 'No completed tasks yet'}
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Ratings & Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card border shadow-sm p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Star style={{ width: '24px', height: '24px', color: '#EAB308', fill: '#EAB308' }} />
            {language === 'ar' ? 'التقييمات والمراجعات' : 'Ratings & Reviews'}
          </h2>

          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="text-center p-4 rounded" style={{ background: 'linear-gradient(135deg, #FEF3C7 0%, #FED7AA 100%)', borderRadius: '1rem' }}>
                <div className="display-4 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>4.8</div>
                <div className="d-flex align-items-center justify-content-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} style={{ width: '20px', height: '20px', color: '#EAB308', fill: '#EAB308' }} />
                  ))}
                </div>
                <div className="small" style={{ color: 'var(--muted-foreground)' }}>
                  {language === 'ar' ? 'من 24 تقييم' : 'from 24 reviews'}
                </div>
              </div>
            </div>

            <div className="col-md-8">
              <div className="d-flex flex-column gap-3">
                {[
                  { stars: 5, count: 18, percentage: 75 },
                  { stars: 4, count: 4, percentage: 17 },
                  { stars: 3, count: 2, percentage: 8 },
                ].map(rating => (
                  <div key={rating.stars} className="d-flex align-items-center gap-3">
                    <span className="small fw-medium" style={{ color: 'var(--foreground)', width: '4rem' }}>
                      {rating.stars} {language === 'ar' ? 'نجوم' : 'stars'}
                    </span>
                    <div className="flex-fill rounded overflow-hidden" style={{ height: '12px', backgroundColor: '#E5E7EB' }}>
                      <div
                        className="h-100"
                        style={{
                          width: `${rating.percentage}%`,
                          background: 'linear-gradient(90deg, #FACC15 0%, #FB923C 100%)'
                        }}
                      />
                    </div>
                    <span className="small text-end" style={{ color: 'var(--muted-foreground)', width: '3rem' }}>
                      {rating.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sample Reviews */}
          <div className="d-flex flex-column gap-3">
            {[
              {
                student: 'Sarah Ahmed',
                rating: 5,
                comment: language === 'ar'
                  ? 'تجربة ممتازة! الشركة محترفة جداً وتوفر بيئة عمل رائعة للتعلم.'
                  : 'Excellent experience! Very professional company with a great learning environment.',
                date: '2026-03-20',
              },
              {
                student: 'Mohammed Al-Harthi',
                rating: 5,
                comment: language === 'ar'
                  ? 'مشروع مثير للاهتمام مع تغذية راجعة قيمة. أوصي به بشدة!'
                  : 'Interesting project with valuable feedback. Highly recommended!',
                date: '2026-03-15',
              },
            ].map((review, index) => (
              <div key={index} className="p-3 border rounded" style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-start justify-content-between mb-3">
                  <div>
                    <h4 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>{review.student}</h4>
                    <div className="d-flex align-items-center gap-1 mt-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} style={{ width: '16px', height: '16px', color: '#EAB308', fill: '#EAB308' }} />
                      ))}
                    </div>
                  </div>
                  <span className="small" style={{ color: 'var(--muted-foreground)' }}>{review.date}</span>
                </div>
                <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>{review.comment}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
