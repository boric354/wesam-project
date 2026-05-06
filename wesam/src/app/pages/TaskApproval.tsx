/**
 * MVC MAPPING - Task Approval Page (Power Apps-Style Workflow)
 * Route: /company/tasks/:taskId/approval (GET, PUT)
 * Controller: ApprovalController@show, ApprovalController@update
 * Model: Task { id, title, status, stages, auditLog }, Student { id, name, avatar }
 * View: TaskApproval.tsx (Bootstrap 5 Grid + Cards + Custom Workflow Progress)
 */

import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { motion } from 'motion/react';
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Clock,
  FileText,
  User,
  Calendar,
  Share2,
  Save,
  Download,
  MessageSquare,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import { tasks, students, getTaskById, getCompanyById, workflowStages } from '../data/mockData';

export default function TaskApproval() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { t, language, direction } = useLanguage();
  const [currentStage, setCurrentStage] = useState(4);

  const task = getTaskById(taskId || 't2');
  const company = task ? getCompanyById(task.companyId) : null;
  const assignedStudent = students[1];

  if (!task) {
    return <div>Task not found</div>;
  }

  const title = language === 'ar' ? task.titleAr : task.title;
  const description = language === 'ar' ? task.descriptionAr : task.description;

  const auditLog = [
    { date: '2026-04-14 10:30', user: 'Sarah Ahmed', action: language === 'ar' ? 'عمل مُسلّم' : 'Work submitted' },
    { date: '2026-04-14 14:15', user: 'Review System', action: language === 'ar' ? 'بدأت المراجعة' : 'Review started' },
    { date: '2026-04-14 15:00', user: 'Mohammed Al-Harthi', action: language === 'ar' ? 'التحقق من الجودة تم' : 'Quality check completed' },
  ];

  const ChevronIcon = direction === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" />

      <div className="container py-4" style={{ maxWidth: '1600px' }}>
        {/* Breadcrumbs & Actions Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="d-flex align-items-center justify-content-between mb-4"
        >
          <div className="d-flex align-items-center gap-2 small" style={{ color: 'var(--muted-foreground)' }}>
            <Link
              to="/company"
              style={{ color: 'var(--muted-foreground)', textDecoration: 'none' }}
            >
              {t('nav.dashboard')}
            </Link>
            <ChevronIcon style={{ width: '16px', height: '16px' }} />
            <Link
              to="/company"
              style={{ color: 'var(--muted-foreground)', textDecoration: 'none' }}
            >
              {t('nav.tasks')}
            </Link>
            <ChevronIcon style={{ width: '16px', height: '16px' }} />
            <span className="fw-medium" style={{ color: 'var(--foreground)' }}>{title}</span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-sm d-flex align-items-center gap-2"
              style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
            >
              <Share2 style={{ width: '16px', height: '16px' }} />
              {language === 'ar' ? 'مشاركة' : 'Share'}
            </button>
            <button
              className="btn btn-sm d-flex align-items-center gap-2"
              style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
            >
              <Save style={{ width: '16px', height: '16px' }} />
              {t('common.save')}
            </button>
          </div>
        </motion.div>

        {/* Workflow Progress Tracker - Power Apps Style */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="small fw-semibold text-uppercase mb-4" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.05em' }}>
            {language === 'ar' ? 'تقدم سير العمل' : 'Workflow Progress'}
          </h2>

          <div className="d-flex align-items-center justify-content-between position-relative">
            {/* Progress Line */}
            <div
              className="position-absolute rounded"
              style={{
                top: '24px',
                left: '24px',
                right: '24px',
                height: '4px',
                backgroundColor: '#E5E7EB',
                width: 'calc(100% - 48px)',
                zIndex: 0
              }}
            >
              <div
                className="h-100 rounded"
                style={{
                  width: `${(currentStage / (workflowStages.length - 1)) * 100}%`,
                  background: 'linear-gradient(90deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)',
                  transition: 'width 0.5s ease'
                }}
              />
            </div>

            {/* Stages */}
            {workflowStages.map((stage, index) => {
              const isActive = index === currentStage;
              const isCompleted = index < currentStage;
              const stageLabel = language === 'ar' ? stage.labelAr : stage.label;

              return (
                <div key={stage.id} className="d-flex flex-column align-items-center flex-fill position-relative" style={{ zIndex: 10 }}>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="d-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      ...(isActive
                        ? {
                            background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-blue-light) 100%)',
                            color: 'white',
                            boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.1), 0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                          }
                        : isCompleted
                        ? { backgroundColor: 'var(--wesam-green)', color: 'white' }
                        : { backgroundColor: '#E5E7EB', color: '#9CA3AF' }),
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {isCompleted ? (
                      <CheckCircle style={{ width: '24px', height: '24px' }} />
                    ) : (
                      <span className="fw-bold">{stage.id}</span>
                    )}
                  </motion.div>
                  <div className="text-center px-2 small" style={{ color: isActive ? 'var(--wesam-blue)' : 'var(--muted-foreground)', fontWeight: isActive ? 600 : 400 }}>
                    {stageLabel}
                  </div>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="position-absolute rounded-circle"
                      style={{
                        bottom: '-8px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '8px',
                        height: '8px',
                        backgroundColor: 'var(--wesam-blue)'
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Main Content - Two Column Layout */}
        <div className="row g-4">
          {/* Left Panel - Task Details */}
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-4">
              {/* Task Information */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <div className="d-flex align-items-start justify-content-between mb-4">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center"
                      style={{
                        width: '56px',
                        height: '56px',
                        background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-blue-light) 100%)',
                        borderRadius: '1rem',
                        fontSize: '1.5rem'
                      }}
                    >
                      {company?.logo}
                    </div>
                    <div>
                      <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{title}</h1>
                      <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>{company?.name}</p>
                    </div>
                  </div>
                  <Badge status={task.status} label={t('task.status.review')} />
                </div>

                <div className="d-flex flex-column gap-4">
                  <div>
                    <h3 className="fw-semibold mb-2 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                      <FileText style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />
                      {language === 'ar' ? 'الوصف' : 'Description'}
                    </h3>
                    <p style={{ color: 'var(--muted-foreground)', lineHeight: '1.6' }}>{description}</p>
                  </div>

                  <div className="row g-3 pt-3 border-top" style={{ borderColor: 'var(--border)' }}>
                    <div className="col-6">
                      <div className="small mb-1" style={{ color: 'var(--muted-foreground)' }}>{t('task.duration')}</div>
                      <div className="fw-semibold" style={{ color: 'var(--foreground)' }}>{task.duration}</div>
                    </div>
                    <div className="col-6">
                      <div className="small mb-1" style={{ color: 'var(--muted-foreground)' }}>{t('task.reward')}</div>
                      <div className="fw-semibold" style={{ color: 'var(--foreground)' }}>{task.reward} {t('common.sar')}</div>
                    </div>
                    <div className="col-6">
                      <div className="small mb-1" style={{ color: 'var(--muted-foreground)' }}>{t('task.deadline')}</div>
                      <div className="fw-semibold" style={{ color: 'var(--foreground)' }}>{task.deadline}</div>
                    </div>
                    <div className="col-6">
                      <div className="small mb-1" style={{ color: 'var(--muted-foreground)' }}>{language === 'ar' ? 'الحالة' : 'Status'}</div>
                      <div className="fw-semibold" style={{ color: 'var(--wesam-orange)' }}>{language === 'ar' ? 'قيد المراجعة' : 'Under Review'}</div>
                    </div>
                  </div>

                  <div className="pt-3 border-top" style={{ borderColor: 'var(--border)' }}>
                    <div className="small mb-2" style={{ color: 'var(--muted-foreground)' }}>{t('task.skills')}</div>
                    <div className="d-flex flex-wrap gap-2">
                      {task.skills.map((skill) => (
                        <span
                          key={skill}
                          className="badge px-3 py-2 small fw-medium"
                          style={{
                            backgroundColor: 'var(--wesam-bg)',
                            color: 'var(--wesam-blue)',
                            borderRadius: '0.75rem'
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Student Info & Submission */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h3 className="fw-semibold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                  <User style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />
                  {language === 'ar' ? 'الطالب المسند' : 'Assigned Student'}
                </h3>

                <div className="d-flex align-items-center gap-3 p-3 mb-3 rounded" style={{ backgroundColor: 'var(--wesam-bg)' }}>
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      width: '64px',
                      height: '64px',
                      background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)',
                      borderRadius: '50%',
                      fontSize: '2rem'
                    }}
                  >
                    {assignedStudent.avatar}
                  </div>
                  <div className="flex-fill">
                    <h4 className="fw-semibold mb-0" style={{ color: 'var(--foreground)', fontSize: '1.125rem' }}>{assignedStudent.name}</h4>
                    <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{assignedStudent.university}</p>
                    <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{assignedStudent.major}</p>
                  </div>
                  <div className="text-end">
                    <div className="h4 fw-bold mb-0" style={{ color: 'var(--wesam-blue)' }}>★ {assignedStudent.rating}</div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>{assignedStudent.completedTasks} {language === 'ar' ? 'مهام' : 'tasks'}</div>
                  </div>
                </div>

                <div className="d-flex flex-column gap-3">
                  <div className="d-flex align-items-center justify-content-between p-3 border rounded" style={{ backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' }}>
                    <div className="d-flex align-items-center gap-3">
                      <Download style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />
                      <div>
                        <div className="fw-medium" style={{ color: 'var(--foreground)' }}>Market_Research_Report_Final.pdf</div>
                        <div className="small" style={{ color: 'var(--muted-foreground)' }}>{language === 'ar' ? 'تم الإرسال في 14 أبريل 2026' : 'Submitted on April 14, 2026'}</div>
                      </div>
                    </div>
                    <button className="btn btn-link small fw-medium" style={{ color: 'var(--wesam-blue)', textDecoration: 'none' }}>
                      {language === 'ar' ? 'تحميل' : 'Download'}
                    </button>
                  </div>

                  <div className="p-3 rounded" style={{ backgroundColor: '#F9FAFB' }}>
                    <div className="small fw-medium mb-2" style={{ color: 'var(--foreground)' }}>{language === 'ar' ? 'ملاحظات الطالب:' : 'Student Notes:'}</div>
                    <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                      {language === 'ar'
                        ? 'أكملت البحث الشامل للسوق مع التركيز على اتجاهات التحول الرقمي في المملكة العربية السعودية. التقرير يتضمن تحليل البيانات والرؤى الاستراتيجية.'
                        : 'Completed comprehensive market research with focus on digital transformation trends in Saudi Arabia. Report includes data analysis and strategic insights.'}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Panel - Approval Status & Actions */}
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              {/* Current Status Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="p-4 border rounded"
                style={{
                  background: 'linear-gradient(135deg, #FFF7ED 0%, white 100%)',
                  borderColor: 'var(--wesam-orange)',
                  borderWidth: '2px',
                  borderRadius: '1rem'
                }}
              >
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px', backgroundColor: 'var(--wesam-orange)', borderRadius: '0.75rem' }}>
                    <Clock style={{ width: '24px', height: '24px', color: 'white' }} />
                  </div>
                  <div>
                    <h3 className="fw-semibold mb-0" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>{language === 'ar' ? 'الحالة الحالية' : 'Current Status'}</h3>
                    <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{language === 'ar' ? 'قيد المراجعة' : 'Awaiting Review'}</p>
                  </div>
                </div>

                <div className="d-flex flex-column gap-3">
                  <div className="d-flex align-items-center justify-content-between small">
                    <span style={{ color: 'var(--muted-foreground)' }}>{language === 'ar' ? 'المراجع الحالي' : 'Current Reviewer'}</span>
                    <span className="fw-medium" style={{ color: 'var(--foreground)' }}>{language === 'ar' ? 'أنت' : 'You'}</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between small">
                    <span style={{ color: 'var(--muted-foreground)' }}>{language === 'ar' ? 'تاريخ الإرسال' : 'Submission Date'}</span>
                    <span className="fw-medium" style={{ color: 'var(--foreground)' }}>2026-04-14</span>
                  </div>
                  <div className="d-flex align-items-center justify-content-between small">
                    <span style={{ color: 'var(--muted-foreground)' }}>{language === 'ar' ? 'الوقت المنقضي' : 'Time Elapsed'}</span>
                    <span className="fw-medium" style={{ color: 'var(--foreground)' }}>4 {language === 'ar' ? 'ساعات' : 'hours'}</span>
                  </div>
                </div>
              </motion.div>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <h3 className="fw-semibold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                  <TrendingUp style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />
                  {language === 'ar' ? 'الإجراءات' : 'Actions'}
                </h3>

                <div className="d-flex flex-column gap-3">
                  <Button
                    variant="success"
                    className="w-100 justify-center"
                    onClick={() => {
                      setCurrentStage(5);
                      setTimeout(() => navigate('/company'), 2000);
                    }}
                  >
                    <CheckCircle style={{ width: '20px', height: '20px' }} />
                    {t('task.approve')}
                  </Button>

                  <Button variant="ghost" className="w-100 justify-center">
                    <MessageSquare style={{ width: '20px', height: '20px' }} />
                    {t('task.revision')}
                  </Button>

                  <button
                    className="btn w-100 px-4 py-3 d-flex align-items-center justify-content-center gap-2 fw-medium"
                    style={{
                      borderColor: 'var(--wesam-red)',
                      borderWidth: '2px',
                      borderStyle: 'solid',
                      color: 'var(--wesam-red)',
                      backgroundColor: 'transparent',
                      borderRadius: '0.75rem'
                    }}
                  >
                    <AlertCircle style={{ width: '20px', height: '20px' }} />
                    {language === 'ar' ? 'رفض' : 'Reject'}
                  </button>
                </div>
              </motion.div>

              {/* Quick Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="p-4 border rounded"
                style={{ backgroundColor: '#EFF6FF', borderColor: '#BFDBFE', borderRadius: '1rem' }}
              >
                <h4 className="fw-semibold mb-3" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>{language === 'ar' ? 'معلومات سريعة' : 'Quick Info'}</h4>
                <div className="d-flex flex-column gap-2 small">
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                    {language === 'ar'
                      ? '• الموافقة تطلق الدفع تلقائياً'
                      : '• Approval automatically releases payment'}
                  </p>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                    {language === 'ar'
                      ? '• سيحصل الطالب على شارة وسام'
                      : '• Student will receive Wesam badge'}
                  </p>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                    {language === 'ar'
                      ? '• يمكن طلب مراجعة مرة واحدة'
                      : '• Revision can be requested once'}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Audit Log Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-4 card border shadow-sm p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h3 className="fw-semibold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
            <Calendar style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'سجل التدقيق' : 'Audit Log'}
          </h3>

          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr style={{ borderColor: 'var(--border)' }}>
                  <th className="py-3 px-3 small fw-semibold" style={{ color: 'var(--foreground)' }}>
                    {language === 'ar' ? 'التاريخ والوقت' : 'Date & Time'}
                  </th>
                  <th className="py-3 px-3 small fw-semibold" style={{ color: 'var(--foreground)' }}>
                    {language === 'ar' ? 'المستخدم' : 'User'}
                  </th>
                  <th className="py-3 px-3 small fw-semibold" style={{ color: 'var(--foreground)' }}>
                    {language === 'ar' ? 'الإجراء' : 'Action'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {auditLog.map((log, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <td className="py-3 px-3 small" style={{ color: 'var(--muted-foreground)' }}>{log.date}</td>
                    <td className="py-3 px-3 small" style={{ color: 'var(--foreground)' }}>{log.user}</td>
                    <td className="py-3 px-3 small" style={{ color: 'var(--foreground)' }}>{log.action}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
