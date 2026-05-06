/**
 * MVC MAPPING - Task Detail Page
 * Route: /task/:taskId (GET)
 * Controller: TaskController@show
 * Model: Task { id, title, description, reward, duration, deadline, skills, applicants, status, companyId }
 * View: TaskDetail.tsx (Bootstrap 5 Grid + Cards + Modal — no emojis)
 */

import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2, Calendar, Clock, DollarSign, Users, FileText,
  CheckCircle, ArrowLeft, ExternalLink, Star, AlertCircle,
  Shield, X,
} from 'lucide-react';
import { getTaskById, getCompanyById } from '../data/mockData';

export default function TaskDetail() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const ar = language === 'ar';

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [proposedBudget, setProposedBudget] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const task = getTaskById(taskId || 't1');
  const company = task ? getCompanyById(task.companyId) : null;

  if (!task || !company) {
    return (
      <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <Navbar variant="dashboard" />
        <div className="container py-5 text-center" style={{ maxWidth: '600px' }}>
          <AlertCircle style={{ width: '48px', height: '48px', color: 'var(--muted-foreground)', marginBottom: '16px' }} />
          <h1 className="h5 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
            {ar ? 'المهمة غير موجودة' : 'Task not found'}
          </h1>
          <p className="small mb-4" style={{ color: 'var(--muted-foreground)' }}>
            {ar ? 'قد تكون المهمة أُزيلت أو الرابط خاطئ.' : 'This task may have been removed or the link is invalid.'}
          </p>
          <button onClick={() => navigate('/student')} className="btn btn-primary"
            style={{ backgroundColor: 'var(--wesam-blue)', border: 'none', borderRadius: '0.75rem' }}>
            {ar ? 'تصفح المهام المتاحة' : 'Browse Available Tasks'}
          </button>
        </div>
      </div>
    );
  }

  const title = ar ? task.titleAr : task.title;
  const description = ar ? task.descriptionAr : task.description;

  const statusLabels: Record<string, string> = {
    draft: t('task.status.draft'),
    active: t('task.status.active'),
    review: t('task.status.review'),
    approved: t('task.status.approved'),
    rejected: t('task.status.rejected'),
    completed: t('task.status.approved'),
    in_progress: ar ? 'قيد التنفيذ' : 'In Progress',
  };

  const validateApply = () => {
    const e: Record<string, string> = {};
    if (coverLetter.length < 50)
      e.coverLetter = ar ? 'خطاب التقديم يجب أن يكون 50 حرف على الأقل' : 'Cover letter must be at least 50 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleApply = async () => {
    if (!validateApply()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const daysLeft = Math.max(0, Math.ceil((new Date(task.deadline).getTime() - Date.now()) / 86400000));

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" />

      <div className="container py-4" style={{ maxWidth: '1050px' }}>
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="btn btn-link p-0 mb-4 d-flex align-items-center gap-2 small"
          style={{ color: 'var(--muted-foreground)', textDecoration: 'none' }}
        >
          <ArrowLeft style={{ width: '16px', height: '16px' }} />
          {ar ? 'العودة' : 'Back'}
        </button>

        {/* Task Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="d-flex align-items-start gap-4 mb-4 flex-wrap">
            <div
              className="d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
              style={{
                width: '80px', height: '80px',
                background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-light))',
                borderRadius: '1rem', color: 'white', fontSize: '2rem',
              }}
            >
              {company.name.charAt(0)}
            </div>
            <div className="flex-fill">
              <h1 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{title}</h1>
              <Link
                to={`/company/${company.id}/profile`}
                className="d-inline-flex align-items-center gap-2 mb-3"
                style={{ color: 'var(--muted-foreground)', textDecoration: 'none', fontSize: '1rem' }}
              >
                <Building2 style={{ width: '16px', height: '16px' }} />
                {company.name} · {company.industry}
                <ExternalLink style={{ width: '14px', height: '14px' }} />
              </Link>
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <Badge status={task.status} label={statusLabels[task.status] || task.status} />
                <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                  {ar ? 'نُشر في' : 'Posted'} {task.createdAt}
                </span>
                {daysLeft > 0 && (
                  <span className="badge px-2 py-1" style={{ backgroundColor: '#FFF7ED', color: '#D97706', border: '1px solid #FDE68A', fontSize: '0.72rem' }}>
                    {ar ? `متبقٍ ${daysLeft} يوم` : `${daysLeft} days left`}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="row g-3 p-3 rounded" style={{ backgroundColor: 'var(--wesam-bg)' }}>
            {[
              { icon: <DollarSign style={{ width: '20px', height: '20px', color: 'var(--wesam-green)' }} />, value: task.reward.toLocaleString(), label: t('common.sar') },
              { icon: <Clock style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />, value: task.duration, label: t('task.duration') },
              { icon: <Calendar style={{ width: '20px', height: '20px', color: '#D97706' }} />, value: task.deadline, label: ar ? 'الموعد النهائي' : 'Deadline' },
              { icon: <Users style={{ width: '20px', height: '20px', color: '#7C3AED' }} />, value: task.applicants, label: ar ? 'متقدمون' : 'Applicants' },
            ].map((stat, i) => (
              <div key={i} className="col-6 col-md-3 text-center">
                <div className="d-flex align-items-center justify-content-center gap-2 mb-1">
                  {stat.icon}
                  <span className="h5 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>{stat.value}</span>
                </div>
                <div className="small" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="row g-4">
          {/* Left Column */}
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-4">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h2 className="h6 fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <FileText style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)' }} />
                  {ar ? 'وصف المهمة' : 'Task Description'}
                </h2>
                <p style={{ color: 'var(--foreground)', lineHeight: '1.7', whiteSpace: 'pre-line' }}>{description}</p>
              </motion.div>

              {/* Required Skills */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h2 className="h6 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
                  {t('task.skills')}
                </h2>
                <div className="d-flex flex-wrap gap-2">
                  {task.skills.map(skill => (
                    <span key={skill} className="badge px-3 py-2"
                      style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', border: '1px solid #BFDBFE', borderRadius: '0.75rem', fontSize: '0.8rem' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Deliverables */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h2 className="h6 fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <CheckCircle style={{ width: '18px', height: '18px', color: 'var(--wesam-green)' }} />
                  {ar ? 'المطلوب تسليمه' : 'Deliverables'}
                </h2>
                <div className="d-flex flex-column gap-2">
                  {[
                    { en: 'Final project code', ar: 'كود المشروع النهائي' },
                    { en: 'Technical documentation', ar: 'الوثائق الفنية' },
                    { en: 'Quality tests', ar: 'اختبارات الجودة' },
                  ].map((item, i) => (
                    <div key={i} className="d-flex align-items-center gap-3" style={{ color: 'var(--foreground)' }}>
                      <div className="d-flex align-items-center justify-content-center flex-shrink-0 rounded-circle"
                        style={{ width: '22px', height: '22px', backgroundColor: '#D1FAE5' }}>
                        <CheckCircle style={{ width: '14px', height: '14px', color: 'var(--wesam-green)' }} />
                      </div>
                      <span className="small">{ar ? item.ar : item.en}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              {/* Apply Card */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white shadow sticky-top"
                style={{ background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-light))', borderRadius: '1rem', top: '1.5rem' }}
              >
                <div className="p-4">
                  <h3 className="h6 fw-bold mb-2">{ar ? 'هل أنت مهتم؟' : 'Interested?'}</h3>
                  <p className="small mb-4" style={{ opacity: 0.9 }}>
                    {ar ? 'قدّم الآن وابدأ رحلتك مع هذه الشركة' : 'Apply now and start your journey with this company'}
                  </p>
                  <div className="d-flex flex-column gap-2 mb-4">
                    {[
                      { label: ar ? 'المتقدمون' : 'Applicants', val: task.applicants },
                      { label: ar ? 'متوسط وقت الرد' : 'Avg. Response', val: ar ? 'يومان' : '2 days' },
                    ].map((row, i) => (
                      <div key={i} className="d-flex justify-content-between small">
                        <span style={{ opacity: 0.8 }}>{row.label}</span>
                        <span className="fw-semibold">{row.val}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowApplyModal(true)}
                    disabled={task.status !== 'active'}
                    className="btn w-100 fw-semibold d-flex align-items-center justify-content-center gap-2"
                    style={{ backgroundColor: 'white', color: 'var(--wesam-blue)', borderRadius: '0.75rem', border: 'none', opacity: task.status === 'active' ? 1 : 0.6 }}
                  >
                    {task.status === 'active' ? t('task.apply') : (ar ? 'المهمة مغلقة' : 'Task Closed')}
                  </button>
                </div>
              </motion.div>

              {/* Company Card */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h3 className="h6 fw-semibold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <Building2 style={{ width: '18px', height: '18px', color: 'var(--wesam-green)' }} />
                  {ar ? 'عن الشركة' : 'About Company'}
                </h3>

                <div className="d-flex align-items-center gap-3 mb-3">
                  <div
                    className="d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                    style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, var(--wesam-green), #059669)', borderRadius: '0.75rem', color: 'white', fontSize: '1.2rem' }}
                  >
                    {company.name.charAt(0)}
                  </div>
                  <div>
                    <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{company.name}</div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>{company.industry}</div>
                  </div>
                </div>

                <p className="small mb-3" style={{ color: 'var(--muted-foreground)', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                  {company.description}
                </p>

                <div className="d-flex align-items-center gap-3 small mb-4">
                  <div className="d-flex align-items-center gap-1">
                    <Star style={{ width: '14px', height: '14px', color: '#EAB308', fill: '#EAB308' }} />
                    <span className="fw-semibold" style={{ color: 'var(--foreground)' }}>4.8</span>
                  </div>
                  <span style={{ color: 'var(--muted-foreground)' }}>24 {ar ? 'تقييم' : 'reviews'}</span>
                </div>

                <Link to={`/company/${company.id}/profile`} style={{ textDecoration: 'none' }}>
                  <button
                    className="btn w-100 small"
                    style={{ borderColor: 'var(--wesam-green)', color: 'var(--wesam-green)', border: '1px solid var(--wesam-green)', borderRadius: '0.75rem', backgroundColor: 'transparent' }}
                  >
                    {ar ? 'عرض الملف الكامل' : 'View Full Profile'}
                  </button>
                </Link>
              </motion.div>

              {/* Trust Badge */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="p-3 rounded"
                style={{ backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}
              >
                <div className="d-flex align-items-start gap-2">
                  <Shield style={{ width: '16px', height: '16px', color: 'var(--wesam-blue)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div className="small fw-semibold mb-1" style={{ color: 'var(--wesam-blue)' }}>
                      {ar ? 'مدفوع بضمان وسام' : 'Wesam Escrow Protected'}
                    </div>
                    <div className="small" style={{ color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
                      {ar
                        ? 'مدفوعاتك محمية ولن تُصدر إلا بعد إنجاز المهمة.'
                        : 'Your earnings are secured and only released after task completion.'}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <AnimatePresence>
        {showApplyModal && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}
            onClick={() => { if (!submitted) setShowApplyModal(false); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.93 }}
              className="bg-white"
              style={{ borderRadius: '1rem', maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
              onClick={e => e.stopPropagation()}
            >
              {submitted ? (
                <div className="text-center p-5">
                  <div className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-4"
                    style={{ width: '72px', height: '72px', backgroundColor: '#F0FDF4' }}>
                    <CheckCircle style={{ width: '36px', height: '36px', color: 'var(--wesam-green)' }} />
                  </div>
                  <h2 className="fw-bold mb-2" style={{ color: '#111827' }}>
                    {ar ? 'تم إرسال طلبك بنجاح' : 'Application Submitted!'}
                  </h2>
                  <p className="small mb-4" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                    {ar
                      ? `تم إرسال طلبك لـ ${company.name}. ستصلك إشعار عند مراجعة الشركة لطلبك.`
                      : `Your application was sent to ${company.name}. You'll be notified when they review it.`}
                  </p>
                  <div className="d-flex gap-3">
                    <button
                      onClick={() => { setShowApplyModal(false); setSubmitted(false); setCoverLetter(''); setProposedBudget(''); }}
                      className="btn btn-outline-secondary flex-fill" style={{ borderRadius: '0.75rem' }}>
                      {ar ? 'إغلاق' : 'Close'}
                    </button>
                    <Link to="/applications"
                      className="btn flex-fill d-flex align-items-center justify-content-center gap-2"
                      style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem' }}>
                      {ar ? 'عرض طلباتي' : 'View My Applications'}
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {/* Modal Header */}
                  <div className="p-4 border-bottom d-flex align-items-center justify-content-between"
                    style={{ borderColor: '#E5E7EB' }}>
                    <div>
                      <h2 className="fw-bold mb-0" style={{ color: '#111827', fontSize: '1.1rem' }}>
                        {ar ? 'التقديم على المهمة' : 'Apply for Task'}
                      </h2>
                      <p className="small mb-0" style={{ color: '#6B7280' }}>
                        {title} · {company.name}
                      </p>
                    </div>
                    <button onClick={() => setShowApplyModal(false)} className="btn btn-link p-0">
                      <X style={{ width: '20px', height: '20px', color: '#9CA3AF' }} />
                    </button>
                  </div>

                  <div className="p-4">
                    {/* Budget */}
                    <div className="mb-4">
                      <label className="form-label small fw-medium" style={{ color: '#374151' }}>
                        {ar ? 'ميزانيتك المقترحة (SAR)' : 'Your Proposed Budget (SAR)'}
                        <span className="ms-1 small" style={{ color: '#9CA3AF', fontWeight: 400 }}>
                          {ar ? `· الحد الأقصى: ${task.reward.toLocaleString()} SAR` : `· Max: ${task.reward.toLocaleString()} SAR`}
                        </span>
                      </label>
                      <div className="input-group">
                        <span className="input-group-text" style={{ borderColor: '#E5E7EB', backgroundColor: '#F9FAFB', color: '#6B7280' }}>SAR</span>
                        <input
                          type="number"
                          className="form-control"
                          style={{ borderColor: '#E5E7EB' }}
                          placeholder={task.reward.toString()}
                          value={proposedBudget}
                          onChange={e => setProposedBudget(e.target.value)}
                          max={task.reward}
                        />
                      </div>
                    </div>

                    {/* Cover Letter */}
                    <div className="mb-4">
                      <label className="form-label small fw-medium" style={{ color: '#374151' }}>
                        {ar ? 'خطاب التقديم' : 'Cover Letter'} <span style={{ color: '#EF4444' }}>*</span>
                      </label>
                      <textarea
                        value={coverLetter}
                        onChange={e => { setCoverLetter(e.target.value); if (errors.coverLetter) setErrors({}); }}
                        rows={6}
                        className="form-control"
                        style={{ borderColor: errors.coverLetter ? '#EF4444' : '#E5E7EB', borderRadius: '0.75rem', resize: 'vertical' }}
                        placeholder={ar
                          ? 'اشرح لماذا أنت مناسب لهذه المهمة، ما خبرتك ذات الصلة، وما الذي يميزك عن غيرك...'
                          : 'Explain why you are a great fit, your relevant experience, and what sets you apart from other applicants...'}
                      />
                      <div className="d-flex justify-content-between mt-1">
                        {errors.coverLetter && (
                          <small style={{ color: '#EF4444' }}>
                            <AlertCircle style={{ width: '12px', height: '12px' }} /> {errors.coverLetter}
                          </small>
                        )}
                        <small className="ms-auto" style={{ color: coverLetter.length >= 50 ? 'var(--wesam-green)' : '#9CA3AF' }}>
                          {coverLetter.length} {ar ? 'حرف' : 'chars'}
                        </small>
                      </div>
                    </div>

                    {/* Tips */}
                    <div className="p-3 rounded mb-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                      <p className="small mb-1 fw-semibold" style={{ color: '#065F46' }}>
                        {ar ? 'نصيحة لزيادة فرص القبول:' : 'Tips to improve your chances:'}
                      </p>
                      <ul className="small mb-0" style={{ color: '#059669', paddingLeft: '1.25rem' }}>
                        <li>{ar ? 'اذكر تجاربك المشابهة لهذه المهمة' : 'Mention relevant past experience'}</li>
                        <li>{ar ? 'اشرح كيف ستنجز المهمة خطوة بخطوة' : 'Explain your approach step by step'}</li>
                        <li>{ar ? 'أضف رابط لمحفظة أعمالك' : 'Add a link to your portfolio'}</li>
                      </ul>
                    </div>

                    <div className="d-flex gap-3">
                      <button onClick={() => setShowApplyModal(false)}
                        className="btn btn-outline-secondary flex-fill" style={{ borderRadius: '0.75rem' }}>
                        {ar ? 'إلغاء' : 'Cancel'}
                      </button>
                      <button
                        onClick={handleApply}
                        disabled={loading}
                        className="btn flex-fill d-flex align-items-center justify-content-center gap-2"
                        style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}
                      >
                        {loading
                          ? <><span className="spinner-border spinner-border-sm" /> {ar ? 'جاري الإرسال...' : 'Submitting...'}</>
                          : (ar ? 'إرسال الطلب' : 'Submit Application')
                        }
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
