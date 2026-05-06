/**
 * MVC MAPPING - My Applications Page (Student)
 * Route: /applications (GET)
 * Controller: ApplicationController@index
 * Model: Application[] { id, taskTitle, company, appliedDate, status, budget, response }
 * View: MyApplications.tsx (Bootstrap 5 Table + Cards)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Badge } from '../components/Badge';
import { motion } from 'motion/react';
import { Clock, CheckCircle, XCircle, AlertCircle, FileText, Calendar, DollarSign } from 'lucide-react';

export default function MyApplications() {
  const { language, t } = useLanguage();

  // Dummy Data - My Applications
  const applications = [
    {
      id: 'app1',
      taskId: 't1',
      taskTitle: 'Build React Dashboard',
      taskTitleAr: 'بناء لوحة تحكم React',
      company: 'TechCorp',
      companyId: 'c1',
      logo: '🚀',
      budget: 850,
      appliedDate: '2026-04-10',
      appliedDateAr: '10 أبريل 2026',
      status: 'pending',
      coverLetter: 'I have 3 years of experience with React and TypeScript...',
      response: null
    },
    {
      id: 'app2',
      taskId: 't5',
      taskTitle: 'E-commerce Backend',
      taskTitleAr: 'خلفية متجر إلكتروني',
      company: 'ShopTech',
      companyId: 'c5',
      logo: '🛒',
      budget: 1500,
      appliedDate: '2026-04-12',
      appliedDateAr: '12 أبريل 2026',
      status: 'accepted',
      coverLetter: 'Expert in Django and PostgreSQL with 5+ projects...',
      response: 'Great profile! Looking forward to working with you.'
    },
    {
      id: 'app3',
      taskId: 't3',
      taskTitle: 'API Integration Project',
      taskTitleAr: 'مشروع تكامل API',
      company: 'DataFlow',
      companyId: 'c3',
      logo: '⚡',
      budget: 1200,
      appliedDate: '2026-04-08',
      appliedDateAr: '8 أبريل 2026',
      status: 'rejected',
      coverLetter: 'Experienced in REST APIs and Node.js integration...',
      response: 'We selected a candidate with more specific experience. Thank you!'
    },
    {
      id: 'app4',
      taskId: 't2',
      taskTitle: 'UI Design for Mobile App',
      taskTitleAr: 'تصميم واجهة مستخدم لتطبيق جوال',
      company: 'DesignHub',
      companyId: 'c2',
      logo: '🎨',
      budget: 600,
      appliedDate: '2026-04-14',
      appliedDateAr: '14 أبريل 2026',
      status: 'pending',
      coverLetter: 'Portfolio includes 10+ mobile app designs in Figma...',
      response: null
    },
    {
      id: 'app5',
      taskId: 't4',
      taskTitle: 'Landing Page Development',
      taskTitleAr: 'تطوير صفحة هبوط',
      company: 'MarketPro',
      companyId: 'c4',
      logo: '🌟',
      budget: 400,
      appliedDate: '2026-04-13',
      appliedDateAr: '13 أبريل 2026',
      status: 'interview',
      coverLetter: 'Specialized in responsive Bootstrap landing pages...',
      response: 'Please schedule an interview call this week.'
    },
  ];

  const statusConfig = {
    pending: {
      label: { en: 'Pending', ar: 'قيد المراجعة' },
      icon: <Clock style={{ width: '16px', height: '16px' }} />,
      color: 'warning',
      bgColor: '#FFF7ED',
      textColor: '#F59E0B'
    },
    accepted: {
      label: { en: 'Accepted', ar: 'مقبول' },
      icon: <CheckCircle style={{ width: '16px', height: '16px' }} />,
      color: 'success',
      bgColor: '#F0FDF4',
      textColor: '#10B981'
    },
    rejected: {
      label: { en: 'Rejected', ar: 'مرفوض' },
      icon: <XCircle style={{ width: '16px', height: '16px' }} />,
      color: 'danger',
      bgColor: '#FEF2F2',
      textColor: '#EF4444'
    },
    interview: {
      label: { en: 'Interview', ar: 'مقابلة' },
      icon: <AlertCircle style={{ width: '16px', height: '16px' }} />,
      color: 'info',
      bgColor: '#EFF6FF',
      textColor: '#3B82F6'
    },
  };

  const stats = [
    { label: language === 'ar' ? 'إجمالي التقديمات' : 'Total Applications', value: applications.length, color: 'var(--wesam-blue)' },
    { label: language === 'ar' ? 'قيد المراجعة' : 'Pending', value: applications.filter(a => a.status === 'pending').length, color: '#F59E0B' },
    { label: language === 'ar' ? 'مقبول' : 'Accepted', value: applications.filter(a => a.status === 'accepted').length, color: '#10B981' },
    { label: language === 'ar' ? 'مرفوض' : 'Rejected', value: applications.filter(a => a.status === 'rejected').length, color: '#EF4444' },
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
            {language === 'ar' ? 'طلباتي' : 'My Applications'}
          </h1>
          <p style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'تتبع حالة طلباتك للمهام' : 'Track the status of your task applications'}
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="row g-3 mb-4"
        >
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-md-3">
              <div className="card border shadow-sm p-3 text-center" style={{ borderColor: 'var(--border)' }}>
                <div className="h2 fw-bold mb-1" style={{ color: stat.color }}>{stat.value}</div>
                <div className="small" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Applications Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card border shadow-sm" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead style={{ backgroundColor: 'var(--wesam-bg)' }}>
                  <tr>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'المهمة' : 'Task'}
                    </th>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'الشركة' : 'Company'}
                    </th>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'الميزانية' : 'Budget'}
                    </th>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'تاريخ التقديم' : 'Applied Date'}
                    </th>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'الحالة' : 'Status'}
                    </th>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'الإجراءات' : 'Actions'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app, index) => {
                    const statusInfo = statusConfig[app.status];
                    return (
                      <motion.tr
                        key={app.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-3">
                            <div className="d-flex align-items-center justify-content-center rounded" style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)', fontSize: '1.25rem' }}>
                              {app.logo}
                            </div>
                            <div>
                              <div className="fw-semibold" style={{ color: 'var(--foreground)' }}>
                                {language === 'ar' ? app.taskTitleAr : app.taskTitle}
                              </div>
                              <div className="small" style={{ color: 'var(--muted-foreground)' }}>ID: {app.taskId}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span style={{ color: 'var(--foreground)' }}>{app.company}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-1">
                            <DollarSign style={{ width: '16px', height: '16px', color: 'var(--wesam-green)' }} />
                            <span className="fw-semibold" style={{ color: 'var(--wesam-green)' }}>
                              {app.budget} {t('common.sar')}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-1">
                            <Calendar style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                            <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                              {language === 'ar' ? app.appliedDateAr : app.appliedDate}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`badge bg-${statusInfo.color} d-inline-flex align-items-center gap-1`}>
                            {statusInfo.icon}
                            {language === 'ar' ? statusInfo.label.ar : statusInfo.label.en}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Link to={`/task/${app.taskId}`} className="btn btn-sm btn-outline-primary">
                            {language === 'ar' ? 'عرض' : 'View'}
                          </Link>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Response Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4"
        >
          <h2 className="h5 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'الردود من الشركات' : 'Company Responses'}
          </h2>
          <div className="d-flex flex-column gap-3">
            {applications.filter(app => app.response).map((app, index) => {
              const statusInfo = statusConfig[app.status];
              return (
                <div
                  key={app.id}
                  className="card border p-3"
                  style={{ borderColor: 'var(--border)', backgroundColor: statusInfo.bgColor }}
                >
                  <div className="d-flex align-items-start gap-3">
                    <div className="d-flex align-items-center justify-content-center rounded-circle" style={{ width: '48px', height: '48px', backgroundColor: statusInfo.textColor, color: 'white' }}>
                      {statusInfo.icon}
                    </div>
                    <div className="flex-fill">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <div>
                          <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                            {language === 'ar' ? app.taskTitleAr : app.taskTitle}
                          </h3>
                          <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{app.company}</p>
                        </div>
                        <span className={`badge bg-${statusInfo.color}`}>
                          {language === 'ar' ? statusInfo.label.ar : statusInfo.label.en}
                        </span>
                      </div>
                      <div className="d-flex align-items-start gap-2">
                        <FileText style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)', flexShrink: 0, marginTop: '2px' }} />
                        <p className="mb-0" style={{ color: 'var(--foreground)' }}>{app.response}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
