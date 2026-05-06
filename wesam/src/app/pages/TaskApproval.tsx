/**
 * MVC MAPPING - Task Approval / Workflow Page (Company)
 * Route: /company/task/:taskId/approval (GET/POST)
 * Controller: TaskController@approval
 * Model: Task + Application + WorkflowLog
 * View: TaskApproval.tsx (Full approval workflow dashboard)
 */

import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle, XCircle, Clock, ArrowLeft, User, FileText,
  Star, Download, AlertTriangle, MessageSquare, CreditCard,
  DollarSign, Shield, Building2, ExternalLink, RefreshCw, Info,
  Eye, ThumbsUp, ThumbsDown
} from 'lucide-react';
import { getTaskById, getApplicationsByTask, getStudentById } from '../data/mockData';

type WorkflowStage = 'draft' | 'active' | 'submitted' | 'review' | 'approved' | 'paid';

interface AuditEntry {
  id: number;
  action: string;
  actionAr: string;
  actor: string;
  actorRole: 'company' | 'student' | 'system';
  timestamp: string;
  note?: string;
}

const STAGES: { key: WorkflowStage; label: { en: string; ar: string }; icon: React.ReactNode }[] = [
  { key: 'draft', label: { en: 'Posted', ar: 'نُشرت' }, icon: <FileText style={{ width: '14px', height: '14px' }} /> },
  { key: 'active', label: { en: 'Assigned', ar: 'مُسندت' }, icon: <User style={{ width: '14px', height: '14px' }} /> },
  { key: 'submitted', label: { en: 'Work Submitted', ar: 'سُلِّمت' }, icon: <Download style={{ width: '14px', height: '14px' }} /> },
  { key: 'review', label: { en: 'Under Review', ar: 'قيد المراجعة' }, icon: <Eye style={{ width: '14px', height: '14px' }} /> },
  { key: 'approved', label: { en: 'Approved', ar: 'موافق عليها' }, icon: <CheckCircle style={{ width: '14px', height: '14px' }} /> },
  { key: 'paid', label: { en: 'Payment Released', ar: 'تم الدفع' }, icon: <DollarSign style={{ width: '14px', height: '14px' }} /> },
];

const INITIAL_AUDIT: AuditEntry[] = [
  { id: 1, action: 'Task posted', actionAr: 'تم نشر المهمة', actor: 'TechVision Saudi', actorRole: 'company', timestamp: '2026-04-10 09:00' },
  { id: 2, action: 'Application submitted by student', actionAr: 'قدّم الطالب طلبه', actor: 'Ahmed Al-Rashidi', actorRole: 'student', timestamp: '2026-04-11 14:22' },
  { id: 3, action: 'Application accepted', actionAr: 'تم قبول الطلب', actor: 'TechVision Saudi', actorRole: 'company', timestamp: '2026-04-12 10:05' },
  { id: 4, action: 'Work submitted for review', actionAr: 'سُلِّم العمل للمراجعة', actor: 'Ahmed Al-Rashidi', actorRole: 'student', timestamp: '2026-04-15 18:30' },
];

export default function TaskApproval() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const ar = language === 'ar';

  const task = getTaskById(taskId || 't2');
  const applications = getApplicationsByTask(taskId || 't2');
  const submittedApp = applications.find(a => a.status === 'submitted' || a.status === 'accepted');
  const student = submittedApp ? getStudentById(submittedApp.studentId) : getStudentById('s1');

  const [stageIdx, setStageIdx] = useState(3); // starts at 'review'
  const [audit, setAudit] = useState<AuditEntry[]>(INITIAL_AUDIT);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [approveNote, setApproveNote] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [requestRevision, setRequestRevision] = useState(false);
  const [revisionNote, setRevisionNote] = useState('');

  const addAudit = (action: string, actionAr: string, actor: string, role: AuditEntry['actorRole'], note?: string) => {
    const now = new Date().toLocaleString('en-GB', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    }).replace(',', '').replace(/\//g, '-');
    setAudit(prev => [...prev, { id: prev.length + 1, action, actionAr, actor, actorRole: role, timestamp: now, note }]);
  };

  const handleApprove = async () => {
    setActionLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setActionLoading(false);
    setShowApproveModal(false);
    addAudit('Work approved by company', 'تمت الموافقة على العمل من الشركة', 'TechVision Saudi', 'company', approveNote || undefined);
    setStageIdx(4);
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) return;
    setActionLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setActionLoading(false);
    setShowRejectModal(false);
    addAudit('Work rejected — revision requested', 'رُفض العمل — طُلبت مراجعة', 'TechVision Saudi', 'company', rejectionReason);
    setRejectionReason('');
  };

  const handleRevision = async () => {
    if (!revisionNote.trim()) return;
    setActionLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setActionLoading(false);
    setRequestRevision(false);
    addAudit('Revision requested', 'طُلبت مراجعة للعمل', 'TechVision Saudi', 'company', revisionNote);
    setRevisionNote('');
  };

  const handlePayment = async () => {
    setActionLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setActionLoading(false);
    setShowPayModal(false);
    addAudit('Payment released via bank transfer', 'تم إصدار الدفعة عبر التحويل البنكي', 'System', 'system');
    setStageIdx(5);
  };

  if (!task) {
    return (
      <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <Navbar variant="dashboard" userRole="company" />
        <div className="container py-5 text-center">
          <h2 style={{ color: 'var(--foreground)' }}>{ar ? 'المهمة غير موجودة' : 'Task not found'}</h2>
          <Link to="/company" className="btn btn-primary mt-3">{ar ? 'العودة' : 'Back'}</Link>
        </div>
      </div>
    );
  }

  const reward = task.reward;
  const platformFee = Math.round(reward * 0.05);
  const studentEarnings = reward - platformFee;

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="company" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <button
            onClick={() => navigate('/company')}
            className="btn btn-link p-0 mb-3 d-flex align-items-center gap-2 small"
            style={{ color: 'var(--muted-foreground)', textDecoration: 'none' }}
          >
            <ArrowLeft style={{ width: '16px', height: '16px' }} />
            {ar ? 'العودة للوحة التحكم' : 'Back to Dashboard'}
          </button>
          <div className="d-flex align-items-start justify-content-between flex-wrap gap-3">
            <div>
              <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
                {ar ? task.titleAr : task.title}
              </h1>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                {ar ? 'مراجعة المهمة والموافقة على العمل المسلَّم' : 'Review submitted work and manage task approval'}
              </p>
            </div>
            <span className={`badge px-3 py-2 ${stageIdx >= 4 ? 'bg-success' : 'bg-warning text-dark'}`}>
              {ar ? STAGES[stageIdx].label.ar : STAGES[stageIdx].label.en}
            </span>
          </div>
        </motion.div>

        {/* Workflow Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h6 fw-semibold mb-4" style={{ color: 'var(--foreground)' }}>
            {ar ? 'مراحل سير العمل' : 'Workflow Progress'}
          </h2>
          <div className="d-flex align-items-center position-relative">
            <div className="position-absolute"
              style={{ top: '18px', left: '30px', right: '30px', height: '2px', backgroundColor: 'var(--border)', zIndex: 0 }}>
              <div style={{
                width: `${(stageIdx / (STAGES.length - 1)) * 100}%`,
                height: '100%',
                backgroundColor: stageIdx >= 4 ? 'var(--wesam-green)' : 'var(--wesam-blue)',
                transition: 'width 0.5s ease'
              }} />
            </div>
            {STAGES.map((s, i) => {
              const done = stageIdx > i;
              const active = stageIdx === i;
              return (
                <div key={s.key} className="d-flex flex-column align-items-center flex-fill position-relative" style={{ zIndex: 1 }}>
                  <div
                    className="d-flex align-items-center justify-content-center mb-2"
                    style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      backgroundColor: done ? 'var(--wesam-green)' : active ? 'var(--wesam-blue)' : 'var(--border)',
                      color: (done || active) ? 'white' : 'var(--muted-foreground)',
                      transition: 'all 0.4s', flexShrink: 0,
                    }}
                  >
                    {done ? <CheckCircle style={{ width: '16px', height: '16px' }} /> : s.icon}
                  </div>
                  <span className="d-none d-sm-block text-center" style={{
                    fontSize: '0.65rem', fontWeight: active ? 600 : 400, maxWidth: '80px',
                    color: active ? 'var(--wesam-blue)' : done ? 'var(--wesam-green)' : 'var(--muted-foreground)',
                  }}>
                    {ar ? s.label.ar : s.label.en}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        <div className="row g-4">
          {/* Left Column */}
          <div className="col-lg-8">
            {/* Submitted Work */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card border shadow-sm mb-4 p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <h2 className="h6 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                <FileText style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)' }} />
                {ar ? 'العمل المُسلَّم' : 'Submitted Work'}
              </h2>

              {submittedApp?.submittedWork ? (
                <div>
                  <div className="p-3 rounded mb-3 d-flex align-items-center justify-content-between"
                    style={{ backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                    <div className="d-flex align-items-center gap-2">
                      <Download style={{ width: '16px', height: '16px', color: 'var(--wesam-blue)' }} />
                      <span className="small fw-medium" style={{ color: 'var(--wesam-blue)' }}>
                        {ar ? 'ملف العمل المُسلَّم' : 'Submitted Work File'}
                      </span>
                    </div>
                    <a
                      href={submittedApp.submittedWork}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm"
                      style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.5rem' }}
                    >
                      <ExternalLink style={{ width: '14px', height: '14px' }} className="me-1" />
                      {ar ? 'فتح' : 'Open'}
                    </a>
                  </div>

                  <div className="p-3 rounded mb-3" style={{ backgroundColor: 'var(--wesam-bg)', border: '1px solid var(--border)' }}>
                    <p className="small fw-medium mb-2" style={{ color: 'var(--foreground)' }}>
                      {ar ? 'ملاحظات الطالب:' : 'Student notes:'}
                    </p>
                    <p className="small mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
                      {submittedApp.coverLetter}
                    </p>
                  </div>

                  <div className="small d-flex align-items-center gap-2" style={{ color: 'var(--muted-foreground)' }}>
                    <Clock style={{ width: '14px', height: '14px' }} />
                    {ar ? `سُلِّم في: ${submittedApp.submittedAt}` : `Submitted: ${submittedApp.submittedAt}`}
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <Clock style={{ width: '36px', height: '36px', color: 'var(--muted-foreground)', marginBottom: '10px' }} />
                  <p className="fw-medium mb-1" style={{ color: 'var(--foreground)' }}>
                    {ar ? 'لم يُسلَّم العمل بعد' : 'Work not yet submitted'}
                  </p>
                  <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                    {ar ? "سيظهر العمل هنا عند تسليم الطالب" : "The student's work will appear here once submitted"}
                  </p>
                </div>
              )}
            </motion.div>

            {/* Action Buttons */}
            {stageIdx === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="card border shadow-sm mb-4 p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h2 className="h6 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
                  {ar ? 'قرار المراجعة' : 'Review Decision'}
                </h2>
                <p className="small mb-4" style={{ color: 'var(--muted-foreground)' }}>
                  {ar
                    ? 'راجع العمل بعناية قبل اتخاذ قرارك. يؤثر قرارك على الطالب ودفعته.'
                    : 'Review the work carefully before deciding. Your decision directly affects the student and their payment.'}
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <button
                    onClick={() => setShowApproveModal(true)}
                    className="btn d-flex align-items-center gap-2 px-4 py-2"
                    style={{ backgroundColor: 'var(--wesam-green)', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}
                  >
                    <ThumbsUp style={{ width: '16px', height: '16px' }} />
                    {ar ? 'الموافقة على العمل' : 'Approve Work'}
                  </button>
                  <button
                    onClick={() => setRequestRevision(true)}
                    className="btn d-flex align-items-center gap-2 px-4 py-2"
                    style={{ backgroundColor: '#F59E0B', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}
                  >
                    <RefreshCw style={{ width: '16px', height: '16px' }} />
                    {ar ? 'طلب مراجعة' : 'Request Revision'}
                  </button>
                  <button
                    onClick={() => setShowRejectModal(true)}
                    className="btn d-flex align-items-center gap-2 px-4 py-2 btn-outline-danger"
                    style={{ borderRadius: '0.75rem' }}
                  >
                    <ThumbsDown style={{ width: '16px', height: '16px' }} />
                    {ar ? 'رفض العمل' : 'Reject Work'}
                  </button>
                </div>

                {requestRevision && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
                    <div className="p-3 rounded" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDE68A' }}>
                      <h4 className="small fw-semibold mb-2" style={{ color: '#92400E' }}>
                        {ar ? 'تفاصيل طلب المراجعة' : 'Revision Request Details'}
                      </h4>
                      <textarea
                        className="form-control form-control-sm mb-2"
                        rows={3}
                        style={{ borderColor: '#FDE68A', backgroundColor: 'white' }}
                        placeholder={ar ? 'اشرح ما يحتاج إلى تعديل...' : 'Explain what needs to be changed...'}
                        value={revisionNote}
                        onChange={e => setRevisionNote(e.target.value)}
                      />
                      <div className="d-flex gap-2">
                        <button
                          onClick={handleRevision}
                          disabled={actionLoading || !revisionNote.trim()}
                          className="btn btn-sm"
                          style={{ backgroundColor: '#D97706', color: 'white', border: 'none', borderRadius: '0.5rem' }}
                        >
                          {actionLoading && <span className="spinner-border spinner-border-sm me-1" />}
                          {ar ? 'إرسال طلب المراجعة' : 'Send Revision Request'}
                        </button>
                        <button onClick={() => { setRequestRevision(false); setRevisionNote(''); }}
                          className="btn btn-sm btn-outline-secondary" style={{ borderRadius: '0.5rem' }}>
                          {ar ? 'إلغاء' : 'Cancel'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Approved — Payment Step */}
            {stageIdx === 4 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="card border shadow-sm mb-4 p-4"
                style={{ borderColor: '#BBF7D0', backgroundColor: '#F0FDF4', borderRadius: '1rem' }}
              >
                <div className="d-flex align-items-center gap-3 mb-4">
                  <CheckCircle style={{ width: '28px', height: '28px', color: 'var(--wesam-green)' }} />
                  <div>
                    <h2 className="h6 fw-bold mb-0" style={{ color: '#065F46' }}>
                      {ar ? 'تمت الموافقة على العمل' : 'Work Approved'}
                    </h2>
                    <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                      {ar ? 'الخطوة التالية: إصدار الدفعة للطالب' : 'Next step: Release payment to student'}
                    </p>
                  </div>
                </div>
                <div className="p-3 rounded mb-4" style={{ backgroundColor: 'white', border: '1px solid #BBF7D0' }}>
                  {[
                    { label: ar ? 'إجمالي الأجر' : 'Task Reward', val: `${reward.toLocaleString()} SAR`, bold: false },
                    { label: ar ? 'رسوم المنصة (5%)' : 'Platform Fee (5%)', val: `- ${platformFee} SAR`, bold: false },
                  ].map((r, i) => (
                    <div key={i} className="d-flex justify-content-between small mb-2">
                      <span style={{ color: 'var(--muted-foreground)' }}>{r.label}</span>
                      <span style={{ color: 'var(--foreground)' }}>{r.val}</span>
                    </div>
                  ))}
                  <div className="border-top pt-2 mt-2 d-flex justify-content-between">
                    <span className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{ar ? 'يستلم الطالب' : 'Student Receives'}</span>
                    <span className="fw-bold" style={{ color: 'var(--wesam-green)', fontSize: '1.1rem' }}>{studentEarnings.toLocaleString()} SAR</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowPayModal(true)}
                  className="btn d-flex align-items-center gap-2 px-4 py-2"
                  style={{ backgroundColor: 'var(--wesam-green)', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}
                >
                  <CreditCard style={{ width: '16px', height: '16px' }} />
                  {ar ? 'إصدار الدفعة' : 'Release Payment'}
                </button>
              </motion.div>
            )}

            {/* Payment Released */}
            {stageIdx === 5 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card border-0 shadow mb-4 p-4 text-center"
                style={{ background: 'linear-gradient(135deg, var(--wesam-green), #059669)', borderRadius: '1rem', color: 'white' }}
              >
                <DollarSign style={{ width: '48px', height: '48px', margin: '0 auto 1rem', opacity: 0.9 }} />
                <h2 className="fw-bold mb-2" style={{ fontSize: '1.25rem' }}>
                  {ar ? 'تم إصدار الدفعة بنجاح' : 'Payment Released Successfully'}
                </h2>
                <p className="mb-4" style={{ opacity: 0.9 }}>
                  {ar
                    ? `سيستلم ${student?.name || 'الطالب'} مبلغ ${studentEarnings.toLocaleString()} ريال سعودي خلال 3–5 أيام عمل`
                    : `${student?.name || 'The student'} will receive ${studentEarnings.toLocaleString()} SAR within 3–5 business days`}
                </p>
                <Link to="/company" className="btn btn-light px-4" style={{ color: 'var(--wesam-green)', borderRadius: '0.75rem' }}>
                  {ar ? 'العودة للوحة التحكم' : 'Back to Dashboard'}
                </Link>
              </motion.div>
            )}

            {/* Audit Log */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card border shadow-sm p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <h2 className="h6 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                <Clock style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)' }} />
                {ar ? 'سجل النشاط' : 'Activity Log'}
              </h2>
              <div className="ps-3" style={{ borderLeft: '2px solid var(--border)' }}>
                {[...audit].reverse().map((entry, i) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="mb-4 position-relative"
                  >
                    <div
                      className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: '22px', height: '22px', left: '-12px', top: '0',
                        backgroundColor: entry.actorRole === 'system' ? 'var(--wesam-blue)' : entry.actorRole === 'company' ? 'var(--wesam-green)' : '#F59E0B',
                        color: 'white', flexShrink: 0,
                      }}
                    >
                      {entry.actorRole === 'system'
                        ? <Shield style={{ width: '11px', height: '11px' }} />
                        : entry.actorRole === 'company'
                        ? <Building2 style={{ width: '11px', height: '11px' }} />
                        : <User style={{ width: '11px', height: '11px' }} />}
                    </div>
                    <div className="ms-3">
                      <div className="small fw-medium" style={{ color: 'var(--foreground)' }}>
                        {ar ? entry.actionAr : entry.action}
                      </div>
                      <div className="d-flex align-items-center gap-2 mt-1">
                        <span style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>{entry.actor}</span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>·</span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>{entry.timestamp}</span>
                      </div>
                      {entry.note && (
                        <div className="mt-1 p-2 rounded" style={{ backgroundColor: 'var(--wesam-bg)', border: '1px solid var(--border)' }}>
                          <p style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)', margin: 0 }}>{entry.note}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              {/* Student Card */}
              {student && (
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="card border shadow-sm p-4"
                  style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
                >
                  <h3 className="h6 fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                    <User style={{ width: '16px', height: '16px', color: 'var(--wesam-blue)' }} />
                    {ar ? 'بيانات الطالب' : 'Assigned Student'}
                  </h3>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded fw-bold"
                      style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', color: 'white', fontSize: '1.2rem', flexShrink: 0 }}
                    >
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <div className="fw-semibold" style={{ color: 'var(--foreground)' }}>{student.name}</div>
                      <div className="small" style={{ color: 'var(--muted-foreground)' }}>{student.university}</div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between small mb-2">
                    <span style={{ color: 'var(--muted-foreground)' }}>{ar ? 'التقييم' : 'Rating'}</span>
                    <span className="d-flex align-items-center gap-1 fw-semibold" style={{ color: '#D97706' }}>
                      <Star style={{ width: '12px', height: '12px', fill: '#D97706' }} />
                      {student.rating}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between small mb-3">
                    <span style={{ color: 'var(--muted-foreground)' }}>{ar ? 'المهام المكتملة' : 'Tasks Done'}</span>
                    <span className="fw-semibold" style={{ color: 'var(--foreground)' }}>{student.completedTasks}</span>
                  </div>
                  <div className="d-flex flex-wrap gap-1">
                    {student.skills.map(s => (
                      <span key={s} className="badge rounded-pill px-2 py-1"
                        style={{ backgroundColor: 'var(--wesam-bg)', color: 'var(--wesam-blue)', border: '1px solid var(--border)', fontSize: '0.7rem' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Task Summary */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h3 className="h6 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
                  {ar ? 'ملخص المهمة' : 'Task Summary'}
                </h3>
                {[
                  { label: ar ? 'الأجر' : 'Reward', val: `${reward.toLocaleString()} SAR`, color: 'var(--wesam-green)' },
                  { label: ar ? 'الموعد النهائي' : 'Deadline', val: task.deadline },
                  { label: ar ? 'المدة' : 'Duration', val: task.duration },
                  { label: ar ? 'المتقدمون' : 'Applicants', val: `${task.applicants}` },
                ].map((row, i) => (
                  <div key={i} className="d-flex justify-content-between align-items-center mb-2 small">
                    <span style={{ color: 'var(--muted-foreground)' }}>{row.label}</span>
                    <span className="fw-semibold" style={{ color: row.color || 'var(--foreground)' }}>{row.val}</span>
                  </div>
                ))}
              </motion.div>

              {/* Platform Protection */}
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
                      {ar ? 'حماية المنصة' : 'Platform Protection'}
                    </div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>
                      {ar
                        ? 'الدفع محمي من خلال ضمان وسام. لا يُصدر إلا بعد موافقتك على العمل.'
                        : 'Payment is secured through Wesam Escrow. Only released after your explicit approval.'}
                    </div>
                  </div>
                </div>
              </motion.div>

              <button
                className="btn w-100 d-flex align-items-center justify-content-center gap-2"
                style={{ border: '1px solid var(--border)', borderRadius: '0.75rem', color: 'var(--foreground)', backgroundColor: 'white' }}
              >
                <MessageSquare style={{ width: '16px', height: '16px' }} />
                {ar ? 'مراسلة الطالب' : 'Message Student'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Approve Modal */}
      <AnimatePresence>
        {showApproveModal && (
          <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000 }}
            onClick={() => setShowApproveModal(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-4" style={{ borderRadius: '1rem', maxWidth: '460px', width: '100%' }}
              onClick={e => e.stopPropagation()}>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="d-flex align-items-center justify-content-center rounded-circle"
                  style={{ width: '48px', height: '48px', backgroundColor: '#F0FDF4' }}>
                  <CheckCircle style={{ width: '24px', height: '24px', color: 'var(--wesam-green)' }} />
                </div>
                <div>
                  <h3 className="fw-bold mb-0" style={{ fontSize: '1.1rem', color: '#111827' }}>
                    {ar ? 'تأكيد الموافقة' : 'Confirm Approval'}
                  </h3>
                  <p className="small mb-0" style={{ color: '#6B7280' }}>
                    {ar ? 'هذا الإجراء غير قابل للتراجع' : 'This action cannot be undone'}
                  </p>
                </div>
              </div>
              <p className="small mb-3" style={{ color: '#374151', lineHeight: 1.6 }}>
                {ar
                  ? `بالموافقة، ستنتقل المهمة لمرحلة إصدار الدفعة (${reward.toLocaleString()} SAR) للطالب.`
                  : `By approving, the task moves to payment release (${reward.toLocaleString()} SAR) to the student.`}
              </p>
              <textarea className="form-control form-control-sm mb-4" rows={2}
                style={{ borderColor: '#E5E7EB' }}
                placeholder={ar ? 'ملاحظة اختيارية للطالب...' : 'Optional note to the student...'}
                value={approveNote}
                onChange={e => setApproveNote(e.target.value)} />
              <div className="d-flex gap-3">
                <button onClick={() => setShowApproveModal(false)}
                  className="btn btn-outline-secondary flex-fill" style={{ borderRadius: '0.75rem' }}>
                  {ar ? 'إلغاء' : 'Cancel'}
                </button>
                <button onClick={handleApprove} disabled={actionLoading}
                  className="btn flex-fill d-flex align-items-center justify-content-center gap-2"
                  style={{ backgroundColor: 'var(--wesam-green)', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}>
                  {actionLoading ? <span className="spinner-border spinner-border-sm" /> : <CheckCircle style={{ width: '16px', height: '16px' }} />}
                  {ar ? 'الموافقة' : 'Approve'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reject Modal */}
      <AnimatePresence>
        {showRejectModal && (
          <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000 }}
            onClick={() => setShowRejectModal(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-4" style={{ borderRadius: '1rem', maxWidth: '460px', width: '100%' }}
              onClick={e => e.stopPropagation()}>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="d-flex align-items-center justify-content-center rounded-circle"
                  style={{ width: '48px', height: '48px', backgroundColor: '#FEF2F2' }}>
                  <AlertTriangle style={{ width: '24px', height: '24px', color: '#DC2626' }} />
                </div>
                <div>
                  <h3 className="fw-bold mb-0" style={{ fontSize: '1.1rem', color: '#111827' }}>
                    {ar ? 'رفض العمل المُسلَّم' : 'Reject Submitted Work'}
                  </h3>
                  <p className="small mb-0" style={{ color: '#6B7280' }}>
                    {ar ? 'يجب تقديم سبب واضح' : 'A clear reason is required'}
                  </p>
                </div>
              </div>
              <div className="p-3 rounded mb-3" style={{ backgroundColor: '#FFF7ED', border: '1px solid #FDE68A' }}>
                <div className="d-flex align-items-start gap-2">
                  <Info style={{ width: '14px', height: '14px', color: '#D97706', flexShrink: 0, marginTop: '2px' }} />
                  <p className="small mb-0" style={{ color: '#92400E' }}>
                    {ar ? 'الرفض يعيد المهمة للمراجعة ويُخطر الطالب بالسبب.' : 'Rejection returns the task for revision and notifies the student.'}
                  </p>
                </div>
              </div>
              <label className="form-label small fw-medium" style={{ color: '#374151' }}>
                {ar ? 'سبب الرفض *' : 'Reason for rejection *'}
              </label>
              <textarea className="form-control mb-4" rows={4}
                style={{ borderColor: '#E5E7EB' }}
                placeholder={ar ? 'صف بالتفصيل ما لا يلبي المتطلبات...' : 'Describe in detail what does not meet the requirements...'}
                value={rejectionReason}
                onChange={e => setRejectionReason(e.target.value)} />
              <div className="d-flex gap-3">
                <button onClick={() => setShowRejectModal(false)}
                  className="btn btn-outline-secondary flex-fill" style={{ borderRadius: '0.75rem' }}>
                  {ar ? 'إلغاء' : 'Cancel'}
                </button>
                <button onClick={handleReject} disabled={actionLoading || !rejectionReason.trim()}
                  className="btn flex-fill d-flex align-items-center justify-content-center gap-2 btn-danger"
                  style={{ borderRadius: '0.75rem', fontWeight: 600 }}>
                  {actionLoading ? <span className="spinner-border spinner-border-sm" /> : <XCircle style={{ width: '16px', height: '16px' }} />}
                  {ar ? 'تأكيد الرفض' : 'Confirm Rejection'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPayModal && (
          <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000 }}
            onClick={() => setShowPayModal(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-4" style={{ borderRadius: '1rem', maxWidth: '460px', width: '100%' }}
              onClick={e => e.stopPropagation()}>
              <div className="text-center mb-4">
                <div className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-3"
                  style={{ width: '60px', height: '60px', backgroundColor: '#F0FDF4' }}>
                  <CreditCard style={{ width: '28px', height: '28px', color: 'var(--wesam-green)' }} />
                </div>
                <h3 className="fw-bold mb-1" style={{ color: '#111827' }}>
                  {ar ? 'إصدار الدفعة' : 'Release Payment'}
                </h3>
                <p className="small" style={{ color: '#6B7280' }}>
                  {ar ? 'مراجعة تفاصيل الدفعة قبل التأكيد' : 'Review payment details before confirming'}
                </p>
              </div>
              <div className="p-3 rounded mb-4" style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB' }}>
                {[
                  { label: ar ? 'إلى' : 'To', val: student?.name || 'Student' },
                  { label: ar ? 'الأجر الإجمالي' : 'Task Reward', val: `${reward.toLocaleString()} SAR` },
                  { label: ar ? 'رسوم المنصة (5%)' : 'Platform Fee (5%)', val: `- ${platformFee} SAR` },
                ].map((r, i) => (
                  <div key={i} className="d-flex justify-content-between small mb-2">
                    <span style={{ color: '#6B7280' }}>{r.label}</span>
                    <span className="fw-medium" style={{ color: '#111827' }}>{r.val}</span>
                  </div>
                ))}
                <div className="border-top pt-2 mt-2 d-flex justify-content-between">
                  <span className="fw-semibold" style={{ color: '#111827' }}>{ar ? 'المبلغ المُحوَّل' : 'Amount Transferred'}</span>
                  <span className="fw-bold" style={{ color: 'var(--wesam-green)', fontSize: '1.15rem' }}>
                    {studentEarnings.toLocaleString()} SAR
                  </span>
                </div>
              </div>
              <div className="d-flex gap-3">
                <button onClick={() => setShowPayModal(false)}
                  className="btn btn-outline-secondary flex-fill" style={{ borderRadius: '0.75rem' }}>
                  {ar ? 'إلغاء' : 'Cancel'}
                </button>
                <button onClick={handlePayment} disabled={actionLoading}
                  className="btn flex-fill d-flex align-items-center justify-content-center gap-2"
                  style={{ backgroundColor: 'var(--wesam-green)', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}>
                  {actionLoading ? <span className="spinner-border spinner-border-sm" /> : <DollarSign style={{ width: '16px', height: '16px' }} />}
                  {ar ? 'تأكيد الدفع' : 'Confirm Payment'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
