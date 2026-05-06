/**
 * MVC MAPPING - Earnings Page (Student)
 * Route: /earnings (GET)
 * Controller: PaymentController@index
 * Model: Payment[] { id, taskTitle, amount, date, status, method, company }
 * View: Earnings.tsx (Bootstrap 5 Cards + Table)
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import { DollarSign, TrendingUp, Clock, CheckCircle, Download, Calendar, CreditCard, Building2 } from 'lucide-react';

export default function Earnings() {
  const { language, t } = useLanguage();

  // Dummy Data - Payment History
  const payments = [
    {
      id: 'pay1',
      taskId: 't101',
      taskTitle: 'Admin Dashboard Development',
      taskTitleAr: 'تطوير لوحة تحكم الإدارة',
      amount: 1200,
      date: '2026-04-05',
      dateAr: '5 أبريل 2026',
      status: 'completed',
      method: 'Bank Transfer',
      methodAr: 'تحويل بنكي',
      company: 'TechVision',
      companyId: 'c1'
    },
    {
      id: 'pay2',
      taskId: 't102',
      taskTitle: 'Mobile App UI Design',
      taskTitleAr: 'تصميم واجهة تطبيق جوال',
      amount: 800,
      date: '2026-04-02',
      dateAr: '2 أبريل 2026',
      status: 'completed',
      method: 'Bank Transfer',
      methodAr: 'تحويل بنكي',
      company: 'DesignPro',
      companyId: 'c2'
    },
    {
      id: 'pay3',
      taskId: 't103',
      taskTitle: 'API Integration',
      taskTitleAr: 'تكامل API',
      amount: 1500,
      date: '2026-03-30',
      dateAr: '30 مارس 2026',
      status: 'completed',
      method: 'Bank Transfer',
      methodAr: 'تحويل بنكي',
      company: 'DataHub',
      companyId: 'c3'
    },
    {
      id: 'pay4',
      taskId: 't5',
      taskTitle: 'E-commerce Backend',
      taskTitleAr: 'خلفية متجر إلكتروني',
      amount: 1500,
      date: '2026-04-18',
      dateAr: '18 أبريل 2026',
      status: 'pending',
      method: 'Bank Transfer',
      methodAr: 'تحويل بنكي',
      company: 'ShopTech',
      companyId: 'c5'
    },
    {
      id: 'pay5',
      taskId: 't104',
      taskTitle: 'Landing Page',
      taskTitleAr: 'صفحة هبوط',
      amount: 500,
      date: '2026-03-25',
      dateAr: '25 مارس 2026',
      status: 'completed',
      method: 'Bank Transfer',
      methodAr: 'تحويل بنكي',
      company: 'MarketFlow',
      companyId: 'c4'
    },
    {
      id: 'pay6',
      taskId: 't105',
      taskTitle: 'Content Writing - Arabic',
      taskTitleAr: 'كتابة محتوى - عربي',
      amount: 400,
      date: '2026-03-22',
      dateAr: '22 مارس 2026',
      status: 'completed',
      method: 'Bank Transfer',
      methodAr: 'تحويل بنكي',
      company: 'ContentHub',
      companyId: 'c5'
    },
    {
      id: 'pay7',
      taskId: 't106',
      taskTitle: 'Database Optimization',
      taskTitleAr: 'تحسين قاعدة البيانات',
      amount: 1100,
      date: '2026-03-20',
      dateAr: '20 مارس 2026',
      status: 'completed',
      method: 'Bank Transfer',
      methodAr: 'تحويل بنكي',
      company: 'DataSystems',
      companyId: 'c6'
    },
  ];

  const totalEarnings = payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const pendingPayments = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);
  const thisMonthEarnings = payments.filter(p => p.date.startsWith('2026-04') && p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const completedCount = payments.filter(p => p.status === 'completed').length;

  const stats = [
    {
      label: language === 'ar' ? 'إجمالي الأرباح' : 'Total Earnings',
      value: `${totalEarnings.toLocaleString()}`,
      currency: t('common.sar'),
      icon: <DollarSign style={{ width: '28px', height: '28px' }} />,
      color: 'var(--wesam-green)',
      bgColor: '#F0FDF4',
      trend: '+12%'
    },
    {
      label: language === 'ar' ? 'أرباح هذا الشهر' : 'This Month',
      value: `${thisMonthEarnings.toLocaleString()}`,
      currency: t('common.sar'),
      icon: <TrendingUp style={{ width: '28px', height: '28px' }} />,
      color: 'var(--wesam-blue)',
      bgColor: '#EFF6FF',
      trend: '+25%'
    },
    {
      label: language === 'ar' ? 'مدفوعات معلقة' : 'Pending Payments',
      value: `${pendingPayments.toLocaleString()}`,
      currency: t('common.sar'),
      icon: <Clock style={{ width: '28px', height: '28px' }} />,
      color: '#F59E0B',
      bgColor: '#FFF7ED',
      trend: language === 'ar' ? '1 دفعة' : '1 payment'
    },
    {
      label: language === 'ar' ? 'المدفوعات المكتملة' : 'Completed Payments',
      value: completedCount.toString(),
      currency: language === 'ar' ? 'دفعة' : 'payments',
      icon: <CheckCircle style={{ width: '28px', height: '28px' }} />,
      color: '#8B5CF6',
      bgColor: '#F5F3FF',
      trend: language === 'ar' ? 'كلها ناجحة' : 'All successful'
    },
  ];

  const statusConfig = {
    completed: { label: { en: 'Completed', ar: 'مكتمل' }, color: 'success', icon: <CheckCircle style={{ width: '16px', height: '16px' }} /> },
    pending: { label: { en: 'Pending', ar: 'معلق' }, color: 'warning', icon: <Clock style={{ width: '16px', height: '16px' }} /> },
  };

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
            {language === 'ar' ? 'أرباحي' : 'My Earnings'}
          </h1>
          <p style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'تتبع دخلك من المهام المكتملة' : 'Track your income from completed tasks'}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="row g-4 mb-5"
        >
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-lg-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + index * 0.05 }}
              >
                <div className="card border shadow-sm h-100 p-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center justify-content-center rounded" style={{ width: '56px', height: '56px', backgroundColor: stat.bgColor, color: stat.color }}>
                      {stat.icon}
                    </div>
                    <span className="badge" style={{ backgroundColor: stat.bgColor, color: stat.color }}>
                      {stat.trend}
                    </span>
                  </div>
                  <div>
                    <div className="d-flex align-items-baseline gap-2 mb-1">
                      <span className="h3 fw-bold mb-0" style={{ color: stat.color }}>{stat.value}</span>
                      <span className="small fw-semibold" style={{ color: 'var(--muted-foreground)' }}>{stat.currency}</span>
                    </div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>{stat.label}</div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>

        {/* Earnings Chart Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card border shadow-sm mb-4 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'ملخص الأرباح الشهرية' : 'Monthly Earnings Summary'}
          </h2>
          <div className="row g-3">
            {[
              { month: language === 'ar' ? 'يناير' : 'Jan', amount: 2400 },
              { month: language === 'ar' ? 'فبراير' : 'Feb', amount: 3200 },
              { month: language === 'ar' ? 'مارس' : 'Mar', amount: 5000 },
              { month: language === 'ar' ? 'أبريل' : 'Apr', amount: 2000 },
            ].map((month, index) => (
              <div key={index} className="col-3">
                <div className="text-center">
                  <div className="mb-2">
                    <div
                      className="mx-auto rounded"
                      style={{
                        width: '100%',
                        height: `${(month.amount / 50)}px`,
                        maxHeight: '120px',
                        background: 'linear-gradient(180deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)'
                      }}
                    />
                  </div>
                  <div className="small fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{month.amount}</div>
                  <div style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>{month.month}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payment History Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card border shadow-sm"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <div className="card-body p-0">
            <div className="p-4 border-bottom" style={{ borderColor: 'var(--border)' }}>
              <div className="d-flex align-items-center justify-content-between">
                <h2 className="h5 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>
                  {language === 'ar' ? 'سجل المدفوعات' : 'Payment History'}
                </h2>
                <button className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-2">
                  <Download style={{ width: '16px', height: '16px' }} />
                  {language === 'ar' ? 'تصدير CSV' : 'Export CSV'}
                </button>
              </div>
            </div>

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
                      {language === 'ar' ? 'المبلغ' : 'Amount'}
                    </th>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'التاريخ' : 'Date'}
                    </th>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'طريقة الدفع' : 'Method'}
                    </th>
                    <th className="py-3 px-4 fw-semibold" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'الحالة' : 'Status'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment, index) => {
                    const statusInfo = statusConfig[payment.status];
                    return (
                      <motion.tr
                        key={payment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.03 }}
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <td className="py-3 px-4">
                          <Link to={`/task/${payment.taskId}`} style={{ textDecoration: 'none' }}>
                            <div className="fw-semibold" style={{ color: 'var(--wesam-blue)' }}>
                              {language === 'ar' ? payment.taskTitleAr : payment.taskTitle}
                            </div>
                            <div className="small" style={{ color: 'var(--muted-foreground)' }}>ID: {payment.taskId}</div>
                          </Link>
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-2">
                            <Building2 style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                            <span style={{ color: 'var(--foreground)' }}>{payment.company}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-1">
                            <DollarSign style={{ width: '18px', height: '18px', color: 'var(--wesam-green)' }} />
                            <span className="fw-bold" style={{ color: 'var(--wesam-green)', fontSize: '1.125rem' }}>
                              {payment.amount.toLocaleString()}
                            </span>
                            <span className="small" style={{ color: 'var(--muted-foreground)' }}>{t('common.sar')}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-1">
                            <Calendar style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                            <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                              {language === 'ar' ? payment.dateAr : payment.date}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-1">
                            <CreditCard style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                            <span className="small" style={{ color: 'var(--foreground)' }}>
                              {language === 'ar' ? payment.methodAr : payment.method}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`badge bg-${statusInfo.color} d-inline-flex align-items-center gap-1`}>
                            {statusInfo.icon}
                            {language === 'ar' ? statusInfo.label.ar : statusInfo.label.en}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Payment Method Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="card border shadow-sm mt-4 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem', background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)' }}
        >
          <div className="row align-items-center">
            <div className="col-md-8">
              <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'معلومات الدفع' : 'Payment Information'}
              </h3>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                {language === 'ar'
                  ? 'يتم تحويل المدفوعات إلى حسابك البنكي خلال 3-5 أيام عمل بعد الموافقة على المهمة.'
                  : 'Payments are transferred to your bank account within 3-5 business days after task approval.'}
              </p>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <Link to="/settings" className="btn btn-primary">
                {language === 'ar' ? 'إدارة طرق الدفع' : 'Manage Payment Methods'}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
