/**
 * MVC MAPPING - Student Profile
 * Route: /student/profile (GET)
 * Controller: StudentController@profile
 * Model: Student { id, name, avatar, major, university, rating, skills, badges, portfolio }
 * View: StudentProfile.tsx (Bootstrap 5 Grid + Cards)
 */

import { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Badge } from '../components/Badge';
import { motion } from 'motion/react';
import { Award, Briefcase, Star, MapPin, Mail, Phone, Edit2, ExternalLink, Download } from 'lucide-react';
import { students } from '../data/mockData';

export default function StudentProfile() {
  const { language, t } = useLanguage();
  const [isEditMode, setIsEditMode] = useState(false);
  const student = students[0]; // Sarah Ahmed

  const badges = [
    { id: 1, name: language === 'ar' ? 'مبتدئ' : 'Beginner', icon: '🏅', earned: '2026-01-15' },
    { id: 2, name: language === 'ar' ? 'محترف' : 'Professional', icon: '🏆', earned: '2026-02-20' },
    { id: 3, name: language === 'ar' ? 'خبير React' : 'React Expert', icon: '⚛️', earned: '2026-03-10' },
    { id: 4, name: language === 'ar' ? 'مصمم UI' : 'UI Designer', icon: '🎨', earned: '2026-03-25' },
  ];

  const portfolio = [
    {
      id: 1,
      title: 'E-commerce Dashboard',
      company: 'TechVision Saudi',
      image: '📊',
      description: language === 'ar' ? 'لوحة تحكم متكاملة للتجارة الإلكترونية' : 'Complete e-commerce admin dashboard',
      skills: ['React', 'Tailwind CSS', 'Charts'],
      rating: 5,
    },
    {
      id: 2,
      title: 'Mobile App Design',
      company: 'الابتكار الرقمي',
      image: '📱',
      description: language === 'ar' ? 'تصميم تطبيق جوال للخدمات المالية' : 'Mobile app design for fintech services',
      skills: ['Figma', 'UI/UX', 'Prototyping'],
      rating: 5,
    },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Profile Header Card - Bootstrap Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border shadow-sm mb-4 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="d-flex align-items-start justify-content-between mb-4">
            <div className="d-flex align-items-center gap-4">
              <div className="position-relative">
                <div
                  className="rounded d-flex align-items-center justify-content-center"
                  style={{
                    width: '128px',
                    height: '128px',
                    background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
                    fontSize: '4rem',
                    borderRadius: '1rem',
                  }}
                >
                  {student.avatar}
                </div>
                <div
                  className="position-absolute rounded-circle d-flex align-items-center justify-content-center text-white border border-4 border-white"
                  style={{
                    bottom: '-0.5rem',
                    right: '-0.5rem',
                    width: '40px',
                    height: '40px',
                    backgroundColor: 'var(--wesam-green)',
                  }}
                >
                  <span className="small">✓</span>
                </div>
              </div>

              <div>
                <h1 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
                  {student.name}
                </h1>
                <p className="fs-5 mb-3" style={{ color: 'var(--muted-foreground)' }}>
                  {student.major}
                </p>

                <div className="d-flex align-items-center gap-4 mb-3">
                  <div className="d-flex align-items-center gap-1">
                    <MapPin style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                    <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                      {student.university}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-1">
                    <Star style={{ width: '16px', height: '16px', color: '#EAB308', fill: '#EAB308' }} />
                    <span className="small fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {student.rating}
                    </span>
                    <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                      ({student.completedTasks} {language === 'ar' ? 'مهام' : 'tasks'})
                    </span>
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-2">
                  {student.skills.map((skill) => (
                    <span
                      key={skill}
                      className="badge rounded-pill px-3 py-2"
                      style={{
                        backgroundColor: 'var(--wesam-bg)',
                        color: 'var(--wesam-blue)',
                        fontWeight: 500,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/student/profile/edit" className="text-decoration-none">
              <button
                className="btn btn-primary d-flex align-items-center gap-2"
                style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)' }}
              >
                <Edit2 style={{ width: '16px', height: '16px' }} />
                {t('common.edit')}
              </button>
            </Link>
          </div>

          {/* Contact Info (Private View Only) - Bootstrap Form */}
          {isEditMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="pt-4 border-top"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-medium d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                    <Mail style={{ width: '16px', height: '16px' }} />
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    defaultValue="sarah.ahmed@ksu.edu.sa"
                    style={{ backgroundColor: 'var(--wesam-bg)', borderColor: 'var(--border)' }}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-medium d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                    <Phone style={{ width: '16px', height: '16px' }} />
                    {language === 'ar' ? 'رقم الجوال' : 'Phone'}
                  </label>
                  <input
                    type="tel"
                    className="form-control form-control-lg"
                    defaultValue="+966 50 123 4567"
                    style={{ backgroundColor: 'var(--wesam-bg)', borderColor: 'var(--border)' }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        <div className="row g-4">
          {/* Badge Cabinet & Portfolio - Bootstrap Grid */}
          <div className="col-lg-8">
            {/* Badge Cabinet */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card border shadow-sm mb-4 p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <h2 className="h4 fw-bold mb-4 d-flex align-items-center gap-3" style={{ color: 'var(--foreground)' }}>
                <Award style={{ width: '28px', height: '28px', color: 'var(--wesam-blue)' }} />
                {language === 'ar' ? 'خزانة شارات وسام' : 'Wesam Badge Cabinet'}
              </h2>

              <div className="row g-3">
                {badges.map((badge, index) => (
                  <div key={badge.id} className="col-6 col-md-3">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="card text-center p-3 border-2"
                      style={{
                        background: 'linear-gradient(135deg, #EFF6FF, #ECFDF5)',
                        borderColor: 'var(--wesam-blue-light)',
                        borderRadius: '0.75rem',
                        transition: 'transform 0.3s ease',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <div className="display-6 mb-2">{badge.icon}</div>
                      <div className="fw-semibold small mb-1" style={{ color: 'var(--foreground)' }}>
                        {badge.name}
                      </div>
                      <div className="small" style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                        {badge.earned}
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Portfolio - Bootstrap Cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card border shadow-sm p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <h2 className="h4 fw-bold mb-4 d-flex align-items-center gap-3" style={{ color: 'var(--foreground)' }}>
                <Briefcase style={{ width: '28px', height: '28px', color: 'var(--wesam-green)' }} />
                {language === 'ar' ? 'الأعمال المنجزة' : 'Portfolio'}
              </h2>

              <div className="d-flex flex-column gap-3">
                {portfolio.map((project) => (
                  <motion.div
                    key={project.id}
                    whileHover={{ scale: 1.02 }}
                    className="card border p-3"
                    style={{
                      borderColor: 'var(--border)',
                      borderRadius: '0.75rem',
                      transition: 'box-shadow 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 0.5rem 1rem rgba(0,0,0,.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div className="d-flex align-items-start gap-3">
                      <div
                        className="rounded d-flex align-items-center justify-content-center"
                        style={{
                          width: '80px',
                          height: '80px',
                          background: 'linear-gradient(135deg, var(--wesam-bg), #F3F4F6)',
                          fontSize: '2.5rem',
                          flexShrink: 0,
                        }}
                      >
                        {project.image}
                      </div>
                      <div className="flex-fill">
                        <div className="d-flex align-items-start justify-content-between mb-2">
                          <div>
                            <h3 className="fw-semibold mb-1" style={{ fontSize: '1.125rem', color: 'var(--foreground)' }}>
                              {project.title}
                            </h3>
                            <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                              {project.company}
                            </p>
                          </div>
                          <div className="d-flex align-items-center gap-1">
                            {[...Array(project.rating)].map((_, i) => (
                              <Star key={i} style={{ width: '16px', height: '16px', color: '#EAB308', fill: '#EAB308' }} />
                            ))}
                          </div>
                        </div>
                        <p className="small mb-3" style={{ color: 'var(--muted-foreground)' }}>
                          {project.description}
                        </p>
                        <div className="d-flex flex-wrap gap-2 mb-3">
                          {project.skills.map((skill) => (
                            <span
                              key={skill}
                              className="badge rounded-pill"
                              style={{
                                backgroundColor: 'var(--wesam-bg)',
                                color: 'var(--wesam-blue)',
                                fontSize: '0.75rem',
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        <button
                          className="btn btn-link btn-sm p-0 text-decoration-none d-flex align-items-center gap-2"
                          style={{ color: 'var(--wesam-blue)' }}
                        >
                          <ExternalLink style={{ width: '16px', height: '16px' }} />
                          {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats & Info Sidebar - Bootstrap Column */}
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              {/* Performance Stats - Bootstrap Progress */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h3 className="fw-semibold mb-4" style={{ color: 'var(--foreground)' }}>
                  {language === 'ar' ? 'الإحصائيات' : 'Performance'}
                </h3>
                <div className="d-flex flex-column gap-4">
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                        {language === 'ar' ? 'معدل الإنجاز' : 'Completion Rate'}
                      </span>
                      <span className="fw-semibold" style={{ color: 'var(--foreground)' }}>
                        98%
                      </span>
                    </div>
                    <div className="progress" style={{ height: '8px' }}>
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{ width: '98%', backgroundColor: 'var(--wesam-green)' }}
                        aria-valuenow={98}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                        {language === 'ar' ? 'الالتزام بالمواعيد' : 'On-Time Delivery'}
                      </span>
                      <span className="fw-semibold" style={{ color: 'var(--foreground)' }}>
                        95%
                      </span>
                    </div>
                    <div className="progress" style={{ height: '8px' }}>
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{ width: '95%', backgroundColor: 'var(--wesam-blue)' }}
                        aria-valuenow={95}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      />
                    </div>
                  </div>
                  <div className="pt-4 border-top" style={{ borderColor: 'var(--border)' }}>
                    <div className="text-center">
                      <div className="display-6 fw-bold mb-1" style={{ color: 'var(--wesam-green)' }}>
                        18,500
                      </div>
                      <div className="small" style={{ color: 'var(--muted-foreground)' }}>
                        {language === 'ar' ? 'ريال إجمالي الأرباح' : 'Total Earnings (SAR)'}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Download Resume - Bootstrap Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="card border-0 text-white p-4 shadow"
                style={{
                  background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))',
                  borderRadius: '1rem',
                }}
              >
                <Award style={{ width: '48px', height: '48px', marginBottom: '1rem' }} />
                <h3 className="fw-semibold mb-2" style={{ fontSize: '1.125rem' }}>
                  {language === 'ar' ? 'السيرة الذاتية' : 'Resume'}
                </h3>
                <p className="small mb-4" style={{ opacity: 0.9 }}>
                  {language === 'ar' ? 'قم بتحميل سيرتك الذاتية مع شارات وسام الموثقة' : 'Download your resume with verified Wesam badges'}
                </p>
                <button
                  className="btn btn-light w-100 d-flex align-items-center justify-content-center gap-2 fw-medium"
                  style={{ color: 'var(--wesam-blue)' }}
                >
                  <Download style={{ width: '20px', height: '20px' }} />
                  {language === 'ar' ? 'تحميل السيرة' : 'Download Resume'}
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
