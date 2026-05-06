/**
 * MVC MAPPING - Task Detail Page
 * Route: /task/:taskId (GET)
 * Controller: TaskController@show
 * Model: Task { id, title, description, reward, duration, deadline, skills, applicants, status, companyId }
 * View: TaskDetail.tsx (Bootstrap 5 Grid + Cards + Modal)
 */

import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { motion } from 'motion/react';
import {
  Building2,
  Calendar,
  Clock,
  DollarSign,
  Users,
  FileText,
  CheckCircle,
  ArrowLeft,
  ExternalLink,
  Star,
} from 'lucide-react';
import { getTaskById, getCompanyById } from '../data/mockData';

export default function TaskDetail() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  const task = getTaskById(taskId || 't1');
  const company = task ? getCompanyById(task.companyId) : null;

  if (!task || !company) {
    return (
      <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <Navbar variant="dashboard" />
        <div className="container py-5 text-center" style={{ maxWidth: '1000px' }}>
          <h1 className="h4 fw-bold" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'المهمة غير موجودة' : 'Task not found'}
          </h1>
        </div>
      </div>
    );
  }

  const title = language === 'ar' ? task.titleAr : task.title;
  const description = language === 'ar' ? task.descriptionAr : task.description;

  const statusLabels = {
    draft: t('task.status.draft'),
    active: t('task.status.active'),
    review: t('task.status.review'),
    approved: t('task.status.approved'),
    rejected: t('task.status.rejected'),
    completed: t('task.status.approved'),
  };

  const handleApply = () => {
    setShowApplyModal(false);
    // Navigate to applications
    navigate('/student');
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" />

      <div className="container py-4" style={{ maxWidth: '1000px' }}>
        {/* Back Button */}
        <Link
          to="/student"
          className="d-inline-flex align-items-center gap-2 mb-4"
          style={{ color: 'var(--muted-foreground)', textDecoration: 'none' }}
        >
          <ArrowLeft style={{ width: '20px', height: '20px' }} />
          {language === 'ar' ? 'العودة للمهام' : 'Back to Tasks'}
        </Link>

        {/* Task Header Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="d-flex align-items-start justify-content-between mb-4">
            <div className="d-flex align-items-start gap-3 flex-fill">
              <div
                className="d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-blue-light) 100%)',
                  borderRadius: '1rem',
                  fontSize: '2.5rem'
                }}
              >
                {company.logo}
              </div>
              <div className="flex-fill">
                <div className="d-flex align-items-start justify-content-between mb-2">
                  <div>
                    <h1 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{title}</h1>
                    <Link
                      to={`/company/${company.id}/profile`}
                      className="d-inline-flex align-items-center gap-2"
                      style={{ color: 'var(--muted-foreground)', textDecoration: 'none', fontSize: '1.125rem' }}
                    >
                      {company.name}
                      <ExternalLink style={{ width: '16px', height: '16px' }} />
                    </Link>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3 mt-3">
                  <Badge status={task.status} label={statusLabels[task.status]} />
                  <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                    {language === 'ar' ? 'نشر في' : 'Posted on'} {task.createdAt}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="row g-3 p-3 rounded" style={{ backgroundColor: 'var(--wesam-bg)' }}>
            <div className="col-6 col-md-3 text-center">
              <div className="d-flex align-items-center justify-content-center gap-2 mb-1" style={{ color: 'var(--foreground)' }}>
                <DollarSign style={{ width: '20px', height: '20px', color: 'var(--wesam-green)' }} />
                <span className="h4 fw-bold mb-0">{task.reward}</span>
              </div>
              <div className="small" style={{ color: 'var(--muted-foreground)' }}>{t('common.sar')}</div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="d-flex align-items-center justify-content-center gap-2 mb-1" style={{ color: 'var(--foreground)' }}>
                <Clock style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />
                <span className="h5 fw-bold mb-0">{task.duration}</span>
              </div>
              <div className="small" style={{ color: 'var(--muted-foreground)' }}>{t('task.duration')}</div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="d-flex align-items-center justify-content-center gap-2 mb-1" style={{ color: 'var(--foreground)' }}>
                <Calendar style={{ width: '20px', height: '20px', color: 'var(--wesam-orange)' }} />
                <span className="h5 fw-bold mb-0">{task.deadline.split('-')[2]}</span>
              </div>
              <div className="small" style={{ color: 'var(--muted-foreground)' }}>{language === 'ar' ? 'الموعد النهائي' : 'Deadline'}</div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="d-flex align-items-center justify-content-center gap-2 mb-1" style={{ color: 'var(--foreground)' }}>
                <Users style={{ width: '20px', height: '20px', color: '#8B5CF6' }} />
                <span className="h4 fw-bold mb-0">{task.applicants}</span>
              </div>
              <div className="small" style={{ color: 'var(--muted-foreground)' }}>{language === 'ar' ? 'متقدمين' : 'Applicants'}</div>
            </div>
          </div>
        </motion.div>

        <div className="row g-4">
          {/* Left Column - Details */}
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-4">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <FileText style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
                  {language === 'ar' ? 'وصف المهمة' : 'Task Description'}
                </h2>
                <p style={{ color: 'var(--foreground)', lineHeight: '1.6', whiteSpace: 'pre-line' }}>{description}</p>
              </motion.div>

              {/* Required Skills */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h2 className="h5 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
                  {t('task.skills')}
                </h2>
                <div className="d-flex flex-wrap gap-3">
                  {task.skills.map(skill => (
                    <span
                      key={skill}
                      className="badge px-3 py-2 fw-medium"
                      style={{
                        backgroundColor: 'var(--wesam-bg)',
                        color: 'var(--wesam-blue)',
                        border: '1px solid var(--wesam-blue-light)',
                        borderRadius: '0.75rem'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Deliverables */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h2 className="h5 fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <CheckCircle style={{ width: '24px', height: '24px', color: 'var(--wesam-green)' }} />
                  {language === 'ar' ? 'المطلوب تسليمه' : 'Deliverables'}
                </h2>
                <div className="d-flex flex-column gap-3">
                  {[
                    language === 'ar' ? 'كود المشروع النهائي' : 'Final project code',
                    language === 'ar' ? 'الوثائق الفنية' : 'Technical documentation',
                    language === 'ar' ? 'اختبارات الجودة' : 'Quality tests',
                  ].map((item, index) => (
                    <div key={index} className="d-flex align-items-center gap-3" style={{ color: 'var(--foreground)' }}>
                      <div
                        className="d-flex align-items-center justify-content-center flex-shrink-0 rounded-circle"
                        style={{ width: '24px', height: '24px', backgroundColor: '#D1FAE5' }}
                      >
                        <CheckCircle style={{ width: '16px', height: '16px', color: 'var(--wesam-green)' }} />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column - Actions & Company Info */}
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              {/* Apply Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="p-4 text-white shadow sticky-top"
                style={{
                  background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-blue-light) 100%)',
                  borderRadius: '1rem',
                  top: '1.5rem'
                }}
              >
                <h3 className="h5 fw-bold mb-3">{language === 'ar' ? 'هل أنت مهتم؟' : 'Interested?'}</h3>
                <p className="small mb-4" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                  {language === 'ar'
                    ? 'قدم الآن وابدأ رحلتك مع هذه الشركة الرائدة'
                    : 'Apply now and start your journey with this leading company'}
                </p>

                <div className="d-flex flex-column gap-3 mb-4">
                  <div className="d-flex align-items-center justify-content-between small">
                    <span style={{ color: 'rgba(255, 255, 255, 0.8)' }}>{language === 'ar' ? 'المتقدمون' : 'Applicants'}</span>
                    <span className="fw-semibold">{task.applicants}</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between small">
                    <span style={{ color: 'rgba(255, 255, 255, 0.8)' }}>{language === 'ar' ? 'متوسط وقت القبول' : 'Avg. Response Time'}</span>
                    <span className="fw-semibold">{language === 'ar' ? '2 يوم' : '2 days'}</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  className="w-100 bg-white justify-center"
                  style={{ color: 'var(--wesam-blue)' }}
                  onClick={() => setShowApplyModal(true)}
                >
                  {t('task.apply')}
                </Button>
              </motion.div>

              {/* Company Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h3 className="fw-semibold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <Building2 style={{ width: '20px', height: '20px', color: 'var(--wesam-green)' }} />
                  {language === 'ar' ? 'عن الشركة' : 'About Company'}
                </h3>

                <div className="d-flex align-items-center gap-3 mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      width: '48px',
                      height: '48px',
                      background: 'linear-gradient(135deg, var(--wesam-green) 0%, var(--wesam-green-light) 100%)',
                      borderRadius: '0.75rem',
                      fontSize: '1.5rem'
                    }}
                  >
                    {company.logo}
                  </div>
                  <div>
                    <h4 className="fw-semibold mb-0" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>{company.name}</h4>
                    <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{company.industry}</p>
                  </div>
                </div>

                <p className="small mb-3" style={{ color: 'var(--muted-foreground)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                  {company.description}
                </p>

                <div className="d-flex align-items-center gap-3 small mb-3">
                  <div className="d-flex align-items-center gap-1">
                    <Star style={{ width: '16px', height: '16px', color: '#EAB308', fill: '#EAB308' }} />
                    <span className="fw-semibold">4.8</span>
                  </div>
                  <div style={{ color: 'var(--muted-foreground)' }}>
                    {language === 'ar' ? '24 تقييم' : '24 reviews'}
                  </div>
                </div>

                <Link to={`/company/${company.id}/profile`} style={{ textDecoration: 'none' }}>
                  <button
                    className="btn w-100 py-2 px-3 fw-medium"
                    style={{
                      borderColor: 'var(--wesam-green)',
                      color: 'var(--wesam-green)',
                      borderRadius: '0.75rem',
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      backgroundColor: 'transparent'
                    }}
                  >
                    {language === 'ar' ? 'عرض الملف الكامل' : 'View Full Profile'}
                  </button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1050 }}
          onClick={() => setShowApplyModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-4"
            style={{
              borderRadius: '1rem',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="h4 fw-bold mb-4" style={{ color: 'var(--foreground)' }}>
              {language === 'ar' ? 'التقديم على المهمة' : 'Apply for Task'}
            </h2>

            <div className="mb-4">
              <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>{title}</h3>
              <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>{company.name}</p>
            </div>

            <div className="mb-4">
              <label className="form-label fw-medium d-block" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'خطاب التقديم' : 'Cover Letter'}
              </label>
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={6}
                className="form-control"
                style={{
                  borderColor: 'var(--border)',
                  borderRadius: '0.75rem'
                }}
                placeholder={language === 'ar' ? 'اشرح لماذا أنت مناسب لهذه المهمة...' : 'Explain why you are a good fit for this task...'}
              />
            </div>

            <div className="d-flex gap-3">
              <Button variant="primary" className="flex-fill justify-center" onClick={handleApply}>
                {language === 'ar' ? 'إرسال التقديم' : 'Submit Application'}
              </Button>
              <Button
                variant="ghost"
                className="flex-fill justify-center"
                onClick={() => setShowApplyModal(false)}
              >
                {t('common.cancel')}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
