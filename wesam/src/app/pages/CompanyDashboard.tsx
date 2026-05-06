/**
 * MVC MAPPING - Company Dashboard Page
 * Route: /company (GET)
 * Controller: CompanyController@dashboard
 * Model: Task[] { id, title, status, reward, deadline, assignedTo, submittedAt }
 * View: CompanyDashboard.tsx (Bootstrap 5 Grid + Cards)
 */

import { useNavigate, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Navbar } from '../components/Navbar';
import { Badge } from '../components/Badge';
import { motion } from 'motion/react';
import {
  BarChart3, CheckCircle, Clock, TrendingUp, Plus,
  AlertCircle, DollarSign, Calendar, Star, ExternalLink,
  Users, ArrowUpRight, Briefcase,
} from 'lucide-react';
import {
  getCompanyActiveTasks,
  getCompanyCompletedTasks,
  getCompanyPendingReviewTasks,
  getStudentById,
  students,
} from '../data/mockData';

export default function CompanyDashboard() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const { user } = useAuth();
  const ar = language === 'ar';
  const companyId = 'c1';

  const activeTasks = getCompanyActiveTasks(companyId);
  const completedTasks = getCompanyCompletedTasks(companyId);
  const pendingReview = getCompanyPendingReviewTasks(companyId);
  const topStudents = students.slice(0, 4);

  const totalSpend = completedTasks.reduce((s, t) => s + t.reward, 0);

  const stats = [
    {
      label: ar ? 'المهام النشطة' : 'Active Tasks',
      value: activeTasks.length.toString(),
      icon: <Clock style={{ width: '22px', height: '22px' }} />,
      bg: '#EFF6FF', color: '#2563EB',
      change: ar ? 'جارية' : 'In progress',
      route: '/company',
    },
    {
      label: ar ? 'قيد المراجعة' : 'Pending Review',
      value: pendingReview.length.toString(),
      icon: <AlertCircle style={{ width: '22px', height: '22px' }} />,
      bg: '#FFF7ED', color: '#EA580C',
      change: ar ? 'تحتاج موافقة' : 'Need approval',
      route: '/company',
    },
    {
      label: ar ? 'مهام مكتملة' : 'Completed',
      value: completedTasks.length.toString(),
      icon: <CheckCircle style={{ width: '22px', height: '22px' }} />,
      bg: '#F0FDF4', color: '#059669',
      change: ar ? 'هذا الشهر' : 'This month',
      route: '/company/completed',
    },
    {
      label: ar ? 'إجمالي الإنفاق' : 'Total Spend',
      value: totalSpend.toLocaleString(),
      icon: <DollarSign style={{ width: '22px', height: '22px' }} />,
      bg: '#F5F3FF', color: '#7C3AED',
      change: 'SAR',
      route: '/company/completed',
    },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="company" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3"
        >
          <div>
            <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
              {t('dashboard.welcome')}, {user?.name || 'Company'}
            </h1>
            <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
              {ar ? 'إليك نظرة عامة على مهامك وأنشطتك اليوم' : "Here's an overview of your tasks and activities today"}
            </p>
          </div>
          <button
            onClick={() => navigate('/company/tasks/create')}
            className="btn d-flex align-items-center gap-2 px-4 py-2"
            style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}
          >
            <Plus style={{ width: '18px', height: '18px' }} />
            {t('task.create')}
          </button>
        </motion.div>

        {/* Stats Grid */}
        <div className="row g-3 mb-4">
          {stats.map((stat, i) => (
            <div key={i} className="col-6 col-lg-3">
              <Link to={stat.route} style={{ textDecoration: 'none' }}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="card border shadow-sm p-4 h-100"
                  style={{ borderColor: 'var(--border)', borderRadius: '1rem', cursor: 'pointer', transition: 'box-shadow 0.2s' }}
                >
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center justify-content-center rounded"
                      style={{ width: '44px', height: '44px', backgroundColor: stat.bg, color: stat.color }}>
                      {stat.icon}
                    </div>
                    <ArrowUpRight style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                  </div>
                  <div className="h4 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>{stat.value}</div>
                  <div className="small mt-1" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
                  <div className="small mt-1" style={{ color: stat.color, fontSize: '0.72rem' }}>{stat.change}</div>
                </motion.div>
              </Link>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="row g-4">
          {/* Left Column */}
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-4">

              {/* Pending Review Section — urgent */}
              {pendingReview.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="card border-2 shadow-sm p-4"
                  style={{ borderColor: '#FED7AA', borderRadius: '1rem', backgroundColor: '#FFFBF5' }}
                >
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <h2 className="h6 fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                      <AlertCircle style={{ width: '20px', height: '20px', color: '#EA580C' }} />
                      {ar ? 'تحتاج موافقتك' : 'Awaiting Your Review'}
                      <span className="badge ms-1" style={{ backgroundColor: '#EA580C', color: 'white', fontSize: '0.7rem' }}>
                        {pendingReview.length}
                      </span>
                    </h2>
                  </div>

                  <div className="d-flex flex-column gap-3">
                    {pendingReview.map((task) => {
                      const student = task.assignedTo ? getStudentById(task.assignedTo) : null;
                      return (
                        <div
                          key={task.id}
                          onClick={() => navigate(`/company/tasks/${task.id}/approval`)}
                          className="p-3 rounded d-flex align-items-center justify-content-between"
                          style={{ border: '1px solid #FED7AA', backgroundColor: 'white', cursor: 'pointer' }}
                        >
                          <div>
                            <div className="fw-semibold small mb-1" style={{ color: 'var(--foreground)' }}>
                              {ar ? task.titleAr : task.title}
                            </div>
                            {student && (
                              <div className="small" style={{ color: 'var(--muted-foreground)' }}>
                                {ar ? 'قدَّمه:' : 'Submitted by:'} {student.name}
                                {task.submittedAt && ` · ${task.submittedAt}`}
                              </div>
                            )}
                          </div>
                          <div className="d-flex align-items-center gap-3">
                            <span className="small fw-semibold" style={{ color: 'var(--wesam-green)' }}>
                              {task.reward.toLocaleString()} SAR
                            </span>
                            <span className="btn btn-sm"
                              style={{ backgroundColor: '#EA580C', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '0.75rem' }}>
                              {ar ? 'راجع' : 'Review'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Active Tasks */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <h2 className="h6 fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                    <Briefcase style={{ width: '20px', height: '20px', color: 'var(--wesam-blue)' }} />
                    {ar ? 'المهام النشطة' : 'Active Tasks'}
                  </h2>
                  <button onClick={() => navigate('/company/tasks/create')}
                    className="btn btn-sm d-flex align-items-center gap-1"
                    style={{ border: '1px solid var(--border)', borderRadius: '0.5rem', color: 'var(--foreground)', fontSize: '0.8rem' }}>
                    <Plus style={{ width: '13px', height: '13px' }} />
                    {ar ? 'مهمة جديدة' : 'New Task'}
                  </button>
                </div>

                {activeTasks.length === 0 ? (
                  <div className="text-center py-4">
                    <Briefcase style={{ width: '36px', height: '36px', color: 'var(--muted-foreground)', marginBottom: '10px' }} />
                    <p className="mb-2 fw-medium" style={{ color: 'var(--foreground)' }}>
                      {ar ? 'لا توجد مهام نشطة' : 'No active tasks'}
                    </p>
                    <button onClick={() => navigate('/company/tasks/create')}
                      className="btn btn-sm"
                      style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.5rem' }}>
                      {ar ? 'نشر مهمة' : 'Post a Task'}
                    </button>
                  </div>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {activeTasks.slice(0, 4).map((task) => {
                      const assignedStudent = task.assignedTo ? getStudentById(task.assignedTo) : null;
                      return (
                        <Link key={task.id} to={`/task/${task.id}`} style={{ textDecoration: 'none' }}>
                          <div className="p-3 rounded d-flex align-items-center justify-content-between"
                            style={{ border: '1px solid var(--border)', backgroundColor: 'white', transition: 'border-color 0.2s' }}>
                            <div className="flex-fill me-3">
                              <div className="fw-semibold small mb-1" style={{ color: 'var(--foreground)' }}>
                                {ar ? task.titleAr : task.title}
                              </div>
                              <div className="d-flex align-items-center gap-3 small" style={{ color: 'var(--muted-foreground)' }}>
                                {assignedStudent && (
                                  <span>{ar ? 'مسند إلى:' : 'Assigned:'} {assignedStudent.name}</span>
                                )}
                                <span className="d-flex align-items-center gap-1">
                                  <Calendar style={{ width: '12px', height: '12px' }} />
                                  {task.deadline}
                                </span>
                                <span className="d-flex align-items-center gap-1" style={{ color: 'var(--wesam-green)' }}>
                                  <DollarSign style={{ width: '12px', height: '12px' }} />
                                  {task.reward.toLocaleString()} SAR
                                </span>
                              </div>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                              <Badge
                                status={task.status}
                                label={task.status === 'in_progress' ? (ar ? 'قيد التنفيذ' : 'In Progress') : (ar ? 'نشط' : 'Active')}
                              />
                              <ExternalLink style={{ width: '14px', height: '14px', color: 'var(--muted-foreground)' }} />
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </motion.div>

              {/* Completed Tasks */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <h2 className="h6 fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                    <CheckCircle style={{ width: '20px', height: '20px', color: 'var(--wesam-green)' }} />
                    {ar ? 'المهام المكتملة' : 'Completed Tasks'}
                  </h2>
                  <Link to="/company/completed" className="small d-flex align-items-center gap-1"
                    style={{ color: 'var(--wesam-blue)', textDecoration: 'none' }}>
                    {ar ? 'عرض الكل' : 'View all'}
                    <ArrowUpRight style={{ width: '13px', height: '13px' }} />
                  </Link>
                </div>

                <div className="d-flex flex-column gap-3">
                  {completedTasks.slice(0, 3).map((task) => {
                    const student = task.assignedTo ? getStudentById(task.assignedTo) : null;
                    return (
                      <Link key={task.id} to={`/task/${task.id}`} style={{ textDecoration: 'none' }}>
                        <div className="p-3 rounded d-flex align-items-center justify-content-between"
                          style={{ border: '1px solid #BBF7D0', backgroundColor: '#F0FDF4' }}>
                          <div>
                            <div className="fw-semibold small mb-1" style={{ color: 'var(--foreground)' }}>
                              {ar ? task.titleAr : task.title}
                            </div>
                            {student && (
                              <div className="d-flex align-items-center gap-2 small" style={{ color: 'var(--muted-foreground)' }}>
                                <span>{ar ? 'أكمله:' : 'By:'} {student.name}</span>
                                <span className="d-flex align-items-center gap-1" style={{ color: '#D97706' }}>
                                  {[1,2,3,4,5].map(n => (
                                    <Star key={n} style={{ width: '10px', height: '10px', fill: '#EAB308', color: '#EAB308' }} />
                                  ))}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="text-end">
                            <div className="small fw-semibold" style={{ color: 'var(--wesam-green)' }}>
                              {task.reward.toLocaleString()} SAR
                            </div>
                            <div className="small" style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem' }}>
                              {ar ? 'مدفوع' : 'Paid'}
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column — Top Students */}
          <div className="col-lg-4">
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="card border shadow-sm p-4 sticky-top"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem', top: '6rem' }}
            >
              <h2 className="h6 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                <Users style={{ width: '20px', height: '20px', color: '#7C3AED' }} />
                {ar ? 'أفضل الطلاب' : 'Top Students'}
              </h2>

              <div className="d-flex flex-column gap-3">
                {topStudents.map((student, i) => (
                  <motion.div
                    key={student.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.07 }}
                    className="p-3 rounded"
                    style={{ border: '1px solid var(--border)', backgroundColor: 'white' }}
                  >
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <div
                        className="d-flex align-items-center justify-content-center rounded-circle fw-bold flex-shrink-0"
                        style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', color: 'white', fontSize: '1rem' }}
                      >
                        {student.name.charAt(0)}
                      </div>
                      <div className="flex-fill">
                        <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{student.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>{student.major}</div>
                      </div>
                      <div className="text-end flex-shrink-0">
                        <div className="small d-flex align-items-center gap-1 fw-semibold" style={{ color: '#D97706' }}>
                          <Star style={{ width: '12px', height: '12px', fill: '#EAB308', color: '#EAB308' }} />
                          {student.rating}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>
                          {student.completedTasks} {ar ? 'مهام' : 'tasks'}
                        </div>
                      </div>
                    </div>
                    <div className="d-flex flex-wrap gap-1">
                      {student.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="badge rounded-pill px-2"
                          style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', border: '1px solid #BFDBFE', fontSize: '0.68rem' }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link to="/company/tasks/create"
                className="btn w-100 mt-4 d-flex align-items-center justify-content-center gap-2"
                style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem' }}>
                <Plus style={{ width: '16px', height: '16px' }} />
                {ar ? 'نشر مهمة جديدة' : 'Post New Task'}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
