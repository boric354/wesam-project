/**
 * MVC MAPPING - Company Dashboard Page
 * Route: /company (GET)
 * Controller: CompanyController@dashboard
 * Model: Task[] { id, title, status, reward, deadline, assignedTo, submittedAt }
 * View: CompanyDashboard.tsx (Bootstrap 5 Grid + Cards)
 */

import { useNavigate, Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Badge } from '../components/Badge';
import { motion } from 'motion/react';
import {
  BarChart3,
  CheckCircle,
  Clock,
  TrendingUp,
  Plus,
  AlertCircle,
  DollarSign,
  Calendar,
  Star,
  ExternalLink,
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
  const user = JSON.parse(localStorage.getItem('user_data') || '{"name": "Company"}');	
  // Mock company ID (in real app, get from auth)
  const companyId = 'c1';

  // Get tasks by status
  const activeTasks = getCompanyActiveTasks(companyId);
  const completedTasks = getCompanyCompletedTasks(companyId);
  const pendingReview = getCompanyPendingReviewTasks(companyId);
  const topStudents = students.slice(0, 4);

  const stats = [
    {
      label: language === 'ar' ? 'المهام النشطة' : 'Active Tasks',
      value: activeTasks.length.toString(),
      icon: <Clock style={{ width: '24px', height: '24px' }} />,
      color: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
      change: '+2',
      route: '/company',
    },
    {
      label: language === 'ar' ? 'المكتملة' : 'Completed',
      value: completedTasks.length.toString(),
      icon: <CheckCircle style={{ width: '24px', height: '24px' }} />,
      color: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      change: '+3',
      route: '/company/completed',
    },
    {
      label: language === 'ar' ? 'قيد المراجعة' : 'Pending Review',
      value: pendingReview.length.toString(),
      icon: <AlertCircle style={{ width: '24px', height: '24px' }} />,
      color: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)',
      change: '+1',
      route: '/company',
    },
    {
      label: language === 'ar' ? 'أفضل الطلاب' : 'Top Students',
      value: topStudents.length.toString(),
      icon: <TrendingUp style={{ width: '24px', height: '24px' }} />,
      color: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
      change: '+2',
      route: '/company/top-students',
    },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="company" user={user} />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="d-flex align-items-center justify-content-between mb-4"
        >
          <div>
            <h1 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
              {t('dashboard.welcome')}, {user?.name || 'Company'} 🚀
            </h1>
            <p style={{ color: 'var(--muted-foreground)' }}>
              {language === 'ar' ? 'إليك نظرة عامة على مهامك وأنشطتك' : 'Here\'s an overview of your tasks and activities'}
            </p>
          </div>
          <button
            onClick={() => navigate('/company/tasks/create')}
            className="btn d-flex align-items-center gap-2 px-4 py-3 shadow"
            style={{ backgroundColor: 'var(--wesam-green)', color: 'white', borderRadius: '0.75rem' }}
          >
            <Plus style={{ width: '20px', height: '20px' }} />
            {t('task.create')}
          </button>
        </motion.div>

        {/* Stats Grid */}
        <div className="row g-3 mb-4">
          {stats.map((stat, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-3">
              <Link to={stat.route} style={{ textDecoration: 'none' }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card border shadow-sm p-4 h-100"
                  style={{ borderColor: 'var(--border)', borderRadius: '1rem', cursor: 'pointer' }}
                  whileHover={{ y: -4, boxShadow: '0 0.5rem 1rem rgba(0,0,0,.15)' }}
                >
                  <div className="d-flex align-items-start justify-content-between mb-3">
                    <div
                      className="d-flex align-items-center justify-content-center"
                      style={{
                        width: '48px',
                        height: '48px',
                        background: stat.color,
                        borderRadius: '0.75rem',
                        color: 'white'
                      }}
                    >
                      {stat.icon}
                    </div>
                    <span className="small fw-medium" style={{ color: 'var(--wesam-green)' }}>{stat.change}</span>
                  </div>
                  <div className="h3 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{stat.value}</div>
                  <div className="small" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
                </motion.div>
              </Link>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="row g-4">
          {/* Left Column - Tasks */}
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-4">
              {/* Active Tasks Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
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

                <div className="d-flex flex-column gap-3">
                  {activeTasks.slice(0, 3).map((task) => {
                    const assignedStudent = task.assignedTo ? getStudentById(task.assignedTo) : null;
                    return (
                      <Link key={task.id} to={`/task/${task.id}`} style={{ textDecoration: 'none' }}>
                        <div
                          className="p-3 border rounded"
                          style={{ borderColor: 'var(--border)', cursor: 'pointer' }}
                        >
                          <div className="d-flex align-items-start justify-content-between mb-2">
                            <div className="flex-fill">
                              <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                                {language === 'ar' ? task.titleAr : task.title}
                              </h3>
                              {assignedStudent && (
                                <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                                  {language === 'ar' ? 'مسند إلى:' : 'Assigned to:'} {assignedStudent.name}
                                </p>
                              )}
                            </div>
                            <Badge
                              status={task.status}
                              label={task.status === 'in_progress' ? (language === 'ar' ? 'قيد التنفيذ' : 'In Progress') : (language === 'ar' ? 'نشط' : 'Active')}
                            />
                          </div>
                          <div className="d-flex align-items-center justify-content-between small mt-3">
                            <div className="d-flex align-items-center gap-3">
                              <span className="d-flex align-items-center gap-1" style={{ color: 'var(--muted-foreground)' }}>
                                <DollarSign style={{ width: '16px', height: '16px' }} />
                                {task.reward} {t('common.sar')}
                              </span>
                              <span className="d-flex align-items-center gap-1" style={{ color: 'var(--muted-foreground)' }}>
                                <Calendar style={{ width: '16px', height: '16px' }} />
                                {task.deadline}
                              </span>
                            </div>
                            <ExternalLink style={{ width: '16px', height: '16px', color: 'var(--wesam-blue)' }} />
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>

              {/* Pending Review Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="card border shadow-sm p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <h2 className="h5 fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                    <AlertCircle style={{ width: '24px', height: '24px', color: 'var(--wesam-orange)' }} />
                    {language === 'ar' ? 'قيد المراجعة' : 'Pending Review'}
                  </h2>
                  <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                    {pendingReview.length} {language === 'ar' ? 'مهام' : 'tasks'}
                  </span>
                </div>

                <div className="d-flex flex-column gap-3">
                  {pendingReview.map((task) => {
                    const student = task.assignedTo ? getStudentById(task.assignedTo) : null;
                    return (
                      <div
                        key={task.id}
                        onClick={() => navigate(`/company/tasks/${task.id}/approval`)}
                        className="p-3 border rounded"
                        style={{
                          borderColor: '#FED7AA',
                          borderWidth: '2px',
                          backgroundColor: '#FFF7ED',
                          cursor: 'pointer'
                        }}
                      >
                        <div className="d-flex align-items-start justify-content-between mb-2">
                          <div className="flex-fill">
                            <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                              {language === 'ar' ? task.titleAr : task.title}
                            </h3>
                            {student && (
                              <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                                {language === 'ar' ? 'تم تقديمه بواسطة:' : 'Submitted by:'} {student.name}
                              </p>
                            )}
                            {task.submittedAt && (
                              <p className="small mb-0 mt-1" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
                                {language === 'ar' ? 'تاريخ التسليم:' : 'Submitted:'} {task.submittedAt}
                              </p>
                            )}
                          </div>
                          <Badge status="review" label={language === 'ar' ? 'قيد المراجعة' : 'Needs Review'} />
                        </div>
                        <div className="d-flex align-items-center justify-content-between mt-3">
                          <span className="small fw-semibold" style={{ color: 'var(--wesam-orange)' }}>
                            {language === 'ar' ? 'انقر للمراجعة' : 'Click to Review'}
                          </span>
                          <ExternalLink style={{ width: '16px', height: '16px', color: 'var(--wesam-orange)' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Completed Tasks Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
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

                <div className="d-flex flex-column gap-3">
                  {completedTasks.map((task) => {
                    const student = task.assignedTo ? getStudentById(task.assignedTo) : null;
                    return (
                      <Link key={task.id} to={`/task/${task.id}`} style={{ textDecoration: 'none' }}>
                        <div
                          className="p-3 border rounded"
                          style={{
                            borderColor: '#BBF7D0',
                            backgroundColor: '#F0FDF4',
                            cursor: 'pointer'
                          }}
                        >
                          <div className="d-flex align-items-start justify-content-between mb-2">
                            <div className="flex-fill">
                              <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                                {language === 'ar' ? task.titleAr : task.title}
                              </h3>
                              {student && (
                                <p className="small mb-0 d-flex align-items-center gap-2" style={{ color: 'var(--muted-foreground)' }}>
                                  {language === 'ar' ? 'أكمله:' : 'Completed by:'} {student.name}
                                  <span className="d-flex align-items-center gap-1" style={{ color: '#D97706' }}>
                                    <Star style={{ width: '12px', height: '12px', fill: '#EAB308', color: '#EAB308' }} />
                                    <Star style={{ width: '12px', height: '12px', fill: '#EAB308', color: '#EAB308' }} />
                                    <Star style={{ width: '12px', height: '12px', fill: '#EAB308', color: '#EAB308' }} />
                                    <Star style={{ width: '12px', height: '12px', fill: '#EAB308', color: '#EAB308' }} />
                                    <Star style={{ width: '12px', height: '12px', fill: '#EAB308', color: '#EAB308' }} />
                                  </span>
                                </p>
                              )}
                            </div>
                            <div className="text-end">
                              <div className="small fw-semibold" style={{ color: 'var(--wesam-green)' }}>
                                {language === 'ar' ? 'مدفوع' : 'Paid'}: {task.reward} {t('common.sar')}
                              </div>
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

          {/* Right Column - Top Students */}
          <div className="col-lg-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="card border shadow-sm p-4 sticky-top"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem', top: '6rem' }}
            >
              <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                <TrendingUp style={{ width: '24px', height: '24px', color: '#8B5CF6' }} />
                {language === 'ar' ? 'أفضل الطلاب' : 'Top Students'}
              </h2>

              <div className="d-flex flex-column gap-3">
                {topStudents.map((student, index) => (
                  <motion.div
                    key={student.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="p-3 border rounded"
                    style={{ borderColor: 'var(--border)', cursor: 'pointer' }}
                  >
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div
                        className="d-flex align-items-center justify-content-center"
                        style={{
                          width: '48px',
                          height: '48px',
                          background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)',
                          borderRadius: '50%',
                          fontSize: '1.5rem'
                        }}
                      >
                        {student.avatar}
                      </div>
                      <div className="flex-fill">
                        <h3 className="fw-semibold mb-0" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>{student.name}</h3>
                        <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{student.major}</p>
                      </div>
                      <div className="text-end">
                        <div className="small fw-semibold d-flex align-items-center gap-1" style={{ color: 'var(--wesam-blue)' }}>
                          <Star style={{ width: '16px', height: '16px', fill: '#EAB308', color: '#EAB308' }} />
                          {student.rating}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                          {student.completedTasks} {language === 'ar' ? 'مهام' : 'tasks'}
                        </div>
                      </div>
                    </div>

                    <div className="d-flex flex-wrap gap-2">
                      {student.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="badge rounded-pill px-2 py-1"
                          style={{
                            backgroundColor: 'var(--wesam-bg)',
                            color: 'var(--wesam-blue)',
                            fontSize: '0.75rem'
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
