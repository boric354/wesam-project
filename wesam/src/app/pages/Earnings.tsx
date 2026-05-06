/**
 * MVC MAPPING - Earnings & Payments Page (Student)
 * Route: /earnings (GET)
 * Controller: PaymentController@index
 * Model: Payment[] { id, taskTitle, amount, date, status, method, company, invoiceId }
 * View: Earnings.tsx (Professional payment dashboard)
 */

import { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import {
  DollarSign, TrendingUp, Clock, CheckCircle, Download, Calendar,
  CreditCard, Building2, Search, Filter, X, FileText, ArrowUpRight,
  ChevronDown, AlertCircle, RefreshCw,
} from 'lucide-react';

type PaymentStatus = 'completed' | 'pending' | 'processing' | 'failed' | 'refunded';

interface Payment {
  id: string;
  invoiceId: string;
  taskId: string;
  taskTitle: string;
  taskTitleAr: string;
  amount: number;
  date: string;
  dateAr: string;
  status: PaymentStatus;
  method: string;
  methodAr: string;
  company: string;
  companyId: string;
  transactionRef: string;
}

const STATUS_CONFIG: Record<PaymentStatus, { en: string; ar: string; icon: React.ReactNode; bg: string; text: string; border: string }> = {
  completed: {
    en: 'Paid', ar: 'مدفوع',
    icon: <CheckCircle style={{ width: '13px', height: '13px' }} />,
    bg: '#F0FDF4', text: '#059669', border: '#BBF7D0',
  },
  pending: {
    en: 'Pending', ar: 'معلق',
    icon: <Clock style={{ width: '13px', height: '13px' }} />,
    bg: '#FFF7ED', text: '#D97706', border: '#FDE68A',
  },
  processing: {
    en: 'Processing', ar: 'قيد المعالجة',
    icon: <RefreshCw style={{ width: '13px', height: '13px' }} />,
    bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE',
  },
  failed: {
    en: 'Failed', ar: 'فشل',
    icon: <AlertCircle style={{ width: '13px', height: '13px' }} />,
    bg: '#FEF2F2', text: '#DC2626', border: '#FECACA',
  },
  refunded: {
    en: 'Refunded', ar: 'مستردة',
    icon: <RefreshCw style={{ width: '13px', height: '13px' }} />,
    bg: '#F5F3FF', text: '#7C3AED', border: '#DDD6FE',
  },
};

const PAYMENTS: Payment[] = [
  {
    id: 'pay1', invoiceId: 'INV-2026-0041', taskId: 't101',
    taskTitle: 'Admin Dashboard Development', taskTitleAr: 'تطوير لوحة تحكم الإدارة',
    amount: 1200, date: '2026-04-05', dateAr: '5 أبريل 2026',
    status: 'completed', method: 'Bank Transfer', methodAr: 'تحويل بنكي',
    company: 'TechVision Saudi', companyId: 'c1', transactionRef: 'TXN-84920',
  },
  {
    id: 'pay2', invoiceId: 'INV-2026-0038', taskId: 't102',
    taskTitle: 'Mobile App UI Design', taskTitleAr: 'تصميم واجهة تطبيق جوال',
    amount: 800, date: '2026-04-02', dateAr: '2 أبريل 2026',
    status: 'completed', method: 'Bank Transfer', methodAr: 'تحويل بنكي',
    company: 'DesignPro', companyId: 'c2', transactionRef: 'TXN-84801',
  },
  {
    id: 'pay3', invoiceId: 'INV-2026-0035', taskId: 't103',
    taskTitle: 'API Integration', taskTitleAr: 'تكامل API',
    amount: 1500, date: '2026-03-30', dateAr: '30 مارس 2026',
    status: 'completed', method: 'Bank Transfer', methodAr: 'تحويل بنكي',
    company: 'DataHub', companyId: 'c3', transactionRef: 'TXN-83650',
  },
  {
    id: 'pay4', invoiceId: 'INV-2026-0044', taskId: 't5',
    taskTitle: 'E-commerce Backend', taskTitleAr: 'خلفية متجر إلكتروني',
    amount: 1500, date: '2026-04-18', dateAr: '18 أبريل 2026',
    status: 'pending', method: 'Bank Transfer', methodAr: 'تحويل بنكي',
    company: 'ShopTech', companyId: 'c5', transactionRef: 'TXN-85201',
  },
  {
    id: 'pay5', invoiceId: 'INV-2026-0031', taskId: 't104',
    taskTitle: 'Landing Page Design', taskTitleAr: 'تصميم صفحة هبوط',
    amount: 500, date: '2026-03-25', dateAr: '25 مارس 2026',
    status: 'completed', method: 'Bank Transfer', methodAr: 'تحويل بنكي',
    company: 'MarketFlow', companyId: 'c4', transactionRef: 'TXN-83200',
  },
  {
    id: 'pay6', invoiceId: 'INV-2026-0029', taskId: 't105',
    taskTitle: 'Content Writing — Arabic', taskTitleAr: 'كتابة محتوى عربي',
    amount: 400, date: '2026-03-22', dateAr: '22 مارس 2026',
    status: 'completed', method: 'Bank Transfer', methodAr: 'تحويل بنكي',
    company: 'ContentHub', companyId: 'c5', transactionRef: 'TXN-82980',
  },
  {
    id: 'pay7', invoiceId: 'INV-2026-0026', taskId: 't106',
    taskTitle: 'Database Optimization', taskTitleAr: 'تحسين قاعدة البيانات',
    amount: 1100, date: '2026-03-20', dateAr: '20 مارس 2026',
    status: 'completed', method: 'Bank Transfer', methodAr: 'تحويل بنكي',
    company: 'DataSystems', companyId: 'c6', transactionRef: 'TXN-82750',
  },
  {
    id: 'pay8', invoiceId: 'INV-2026-0019', taskId: 't107',
    taskTitle: 'Social Media Campaign', taskTitleAr: 'حملة وسائل التواصل',
    amount: 350, date: '2026-03-10', dateAr: '10 مارس 2026',
    status: 'processing', method: 'Bank Transfer', methodAr: 'تحويل بنكي',
    company: 'BrandArabia', companyId: 'c7', transactionRef: 'TXN-81900',
  },
];

const MONTHLY: { month: { en: string; ar: string }; amount: number }[] = [
  { month: { en: 'Jan', ar: 'يناير' }, amount: 2400 },
  { month: { en: 'Feb', ar: 'فبراير' }, amount: 3200 },
  { month: { en: 'Mar', ar: 'مارس' }, amount: 5000 },
  { month: { en: 'Apr', ar: 'أبريل' }, amount: 2000 },
];

function StatusBadge({ status, language }: { status: PaymentStatus; language: string }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded fw-medium"
      style={{ backgroundColor: cfg.bg, color: cfg.text, border: `1px solid ${cfg.border}`, fontSize: '0.75rem' }}
    >
      {cfg.icon}
      {language === 'ar' ? cfg.ar : cfg.en}
    </span>
  );
}

export default function Earnings() {
  const { language, t } = useLanguage();
  const ar = language === 'ar';

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | PaymentStatus>('all');
  const [showInvoice, setShowInvoice] = useState<Payment | null>(null);
  const [exportLoading, setExportLoading] = useState(false);

  const filtered = PAYMENTS.filter(p => {
    const matchSearch = (ar ? p.taskTitleAr : p.taskTitle).toLowerCase().includes(search.toLowerCase())
      || p.company.toLowerCase().includes(search.toLowerCase())
      || p.invoiceId.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalEarnings = PAYMENTS.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0);
  const pending = PAYMENTS.filter(p => p.status === 'pending' || p.status === 'processing').reduce((s, p) => s + p.amount, 0);
  const thisMonth = PAYMENTS.filter(p => p.date.startsWith('2026-04') && p.status === 'completed').reduce((s, p) => s + p.amount, 0);
  const completedCount = PAYMENTS.filter(p => p.status === 'completed').length;

  const maxBar = Math.max(...MONTHLY.map(m => m.amount));

  const handleExportCSV = async () => {
    setExportLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const headers = ['Invoice ID', 'Task', 'Company', 'Amount (SAR)', 'Date', 'Status', 'Method', 'Ref'];
    const rows = PAYMENTS.map(p => [
      p.invoiceId, p.taskTitle, p.company, p.amount, p.date,
      STATUS_CONFIG[p.status].en, p.method, p.transactionRef,
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'wesam-payments.csv'; a.click();
    URL.revokeObjectURL(url);
    setExportLoading(false);
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
            {ar ? 'الأرباح والمدفوعات' : 'Earnings & Payments'}
          </h1>
          <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
            {ar ? 'تتبع دخلك وسجل المعاملات المالية' : 'Track income and view complete transaction history'}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="row g-3 mb-4">
          {[
            {
              label: ar ? 'إجمالي الأرباح' : 'Total Earnings',
              value: totalEarnings.toLocaleString(),
              currency: 'SAR',
              icon: <DollarSign style={{ width: '22px', height: '22px' }} />,
              color: '#059669', bg: '#F0FDF4', trend: '+12%',
            },
            {
              label: ar ? 'هذا الشهر' : 'This Month',
              value: thisMonth.toLocaleString(),
              currency: 'SAR',
              icon: <TrendingUp style={{ width: '22px', height: '22px' }} />,
              color: '#2563EB', bg: '#EFF6FF', trend: '+25%',
            },
            {
              label: ar ? 'قيد الصرف' : 'Awaiting Payout',
              value: pending.toLocaleString(),
              currency: 'SAR',
              icon: <Clock style={{ width: '22px', height: '22px' }} />,
              color: '#D97706', bg: '#FFF7ED',
              trend: `${PAYMENTS.filter(p => p.status === 'pending' || p.status === 'processing').length} ${ar ? 'دفعة' : 'payments'}`,
            },
            {
              label: ar ? 'معاملات مكتملة' : 'Completed Transactions',
              value: completedCount.toString(),
              currency: ar ? 'دفعة' : 'payments',
              icon: <CheckCircle style={{ width: '22px', height: '22px' }} />,
              color: '#7C3AED', bg: '#F5F3FF', trend: ar ? 'كلها ناجحة' : 'All successful',
            },
          ].map((s, i) => (
            <div key={i} className="col-6 col-lg-3">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="card border shadow-sm h-100 p-4"
                style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center justify-content-center rounded"
                    style={{ width: '48px', height: '48px', backgroundColor: s.bg, color: s.color }}>
                    {s.icon}
                  </div>
                  <span className="badge rounded-pill px-2 py-1" style={{ backgroundColor: s.bg, color: s.color, fontSize: '0.7rem' }}>
                    {s.trend}
                  </span>
                </div>
                <div className="h4 fw-bold mb-0" style={{ color: s.color }}>{s.value}</div>
                <div className="small" style={{ color: 'var(--muted-foreground)' }}>{s.currency}</div>
                <div className="small mt-1" style={{ color: 'var(--muted-foreground)' }}>{s.label}</div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Monthly Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card border shadow-sm mb-4 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h6 fw-bold mb-4" style={{ color: 'var(--foreground)' }}>
            {ar ? 'ملخص الأرباح الشهرية' : 'Monthly Earnings Overview'}
          </h2>
          <div className="d-flex align-items-end gap-4" style={{ height: '120px' }}>
            {MONTHLY.map((m, i) => (
              <div key={i} className="d-flex flex-column align-items-center flex-fill gap-2">
                <div className="small fw-semibold" style={{ color: 'var(--foreground)' }}>
                  {m.amount.toLocaleString()}
                </div>
                <div
                  className="w-100 rounded-top"
                  style={{
                    height: `${(m.amount / maxBar) * 80}px`,
                    background: i === 3
                      ? 'var(--wesam-blue)'
                      : 'linear-gradient(180deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)',
                    opacity: i === 3 ? 0.5 : 1,
                    transition: 'height 0.5s ease',
                  }}
                />
                <div className="small" style={{ color: 'var(--muted-foreground)' }}>
                  {ar ? m.month.ar : m.month.en}
                </div>
              </div>
            ))}
          </div>
          <p className="small mt-2 mb-0" style={{ color: 'var(--muted-foreground)' }}>
            {ar ? 'أبريل جارٍ — البيانات حتى الآن' : 'April is in progress — data to date'}
          </p>
        </motion.div>

        {/* Transaction Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card border shadow-sm"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          {/* Table Header */}
          <div className="p-4 border-bottom d-flex flex-wrap align-items-center gap-3 justify-content-between"
            style={{ borderColor: 'var(--border)' }}>
            <h2 className="h6 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>
              {ar ? 'سجل المعاملات' : 'Transaction History'}
              <span className="ms-2 badge rounded-pill" style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', fontSize: '0.7rem' }}>
                {filtered.length}
              </span>
            </h2>

            <div className="d-flex align-items-center gap-2 flex-wrap">
              {/* Search */}
              <div className="position-relative">
                <Search style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', width: '14px', color: 'var(--muted-foreground)' }} />
                <input
                  type="text"
                  className="form-control form-control-sm ps-4"
                  style={{ borderColor: 'var(--border)', width: '200px', borderRadius: '0.5rem' }}
                  placeholder={ar ? 'بحث في المعاملات...' : 'Search transactions...'}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                {search && (
                  <button className="btn btn-link p-0 position-absolute" style={{ right: '8px', top: '50%', transform: 'translateY(-50%)' }}
                    onClick={() => setSearch('')}>
                    <X style={{ width: '12px', color: 'var(--muted-foreground)' }} />
                  </button>
                )}
              </div>

              {/* Status Filter */}
              <div className="position-relative">
                <Filter style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', width: '14px', color: 'var(--muted-foreground)' }} />
                <select
                  className="form-select form-select-sm ps-4"
                  style={{ borderColor: 'var(--border)', borderRadius: '0.5rem', paddingRight: '2rem' }}
                  value={filterStatus}
                  onChange={e => setFilterStatus(e.target.value as any)}
                >
                  <option value="all">{ar ? 'جميع الحالات' : 'All statuses'}</option>
                  <option value="completed">{ar ? 'مدفوع' : 'Paid'}</option>
                  <option value="pending">{ar ? 'معلق' : 'Pending'}</option>
                  <option value="processing">{ar ? 'قيد المعالجة' : 'Processing'}</option>
                  <option value="failed">{ar ? 'فشل' : 'Failed'}</option>
                  <option value="refunded">{ar ? 'مسترد' : 'Refunded'}</option>
                </select>
              </div>

              {/* Export */}
              <button
                onClick={handleExportCSV}
                disabled={exportLoading}
                className="btn btn-sm d-inline-flex align-items-center gap-2"
                style={{ border: '1px solid var(--border)', borderRadius: '0.5rem', color: 'var(--foreground)', backgroundColor: 'white' }}
              >
                {exportLoading
                  ? <span className="spinner-border spinner-border-sm" />
                  : <Download style={{ width: '14px', height: '14px' }} />}
                {ar ? 'تصدير CSV' : 'Export CSV'}
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-5">
              <FileText style={{ width: '40px', height: '40px', color: 'var(--muted-foreground)', marginBottom: '12px' }} />
              <p className="fw-medium mb-1" style={{ color: 'var(--foreground)' }}>{ar ? 'لا توجد معاملات' : 'No transactions found'}</p>
              <p className="small" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'جرب تعديل البحث أو الفلتر' : 'Try adjusting your search or filter'}</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead style={{ backgroundColor: 'var(--wesam-bg)' }}>
                  <tr>
                    {[
                      ar ? 'رقم الفاتورة' : 'Invoice',
                      ar ? 'المهمة' : 'Task',
                      ar ? 'الشركة' : 'Company',
                      ar ? 'المبلغ' : 'Amount',
                      ar ? 'التاريخ' : 'Date',
                      ar ? 'الحالة' : 'Status',
                      ar ? 'الإجراءات' : 'Actions',
                    ].map((h, i) => (
                      <th key={i} className="py-3 px-4 fw-semibold small text-uppercase"
                        style={{ color: 'var(--muted-foreground)', letterSpacing: '0.04em', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, idx) => (
                    <motion.tr
                      key={p.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.03 }}
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <td className="py-3 px-4">
                        <div className="small fw-medium" style={{ color: 'var(--muted-foreground)', fontFamily: 'monospace' }}>
                          {p.invoiceId}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>{p.transactionRef}</div>
                      </td>
                      <td className="py-3 px-4">
                        <Link to={`/task/${p.taskId}`} style={{ textDecoration: 'none' }}>
                          <div className="fw-medium small d-flex align-items-center gap-1"
                            style={{ color: 'var(--wesam-blue)' }}>
                            {ar ? p.taskTitleAr : p.taskTitle}
                            <ArrowUpRight style={{ width: '12px', height: '12px' }} />
                          </div>
                        </Link>
                      </td>
                      <td className="py-3 px-4">
                        <div className="d-flex align-items-center gap-2">
                          <div className="d-flex align-items-center justify-content-center rounded"
                            style={{ width: '28px', height: '28px', backgroundColor: 'var(--wesam-bg)', color: 'var(--muted-foreground)', flexShrink: 0 }}>
                            <Building2 style={{ width: '14px', height: '14px' }} />
                          </div>
                          <span className="small" style={{ color: 'var(--foreground)' }}>{p.company}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="fw-bold" style={{ color: p.status === 'completed' ? 'var(--wesam-green)' : 'var(--foreground)', fontSize: '1rem' }}>
                          {p.amount.toLocaleString()}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>SAR</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="small" style={{ color: 'var(--foreground)' }}>
                          {ar ? p.dateAr : p.date}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={p.status} language={language} />
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => setShowInvoice(p)}
                          className="btn btn-sm d-inline-flex align-items-center gap-1"
                          style={{ border: '1px solid var(--border)', borderRadius: '0.5rem', color: 'var(--foreground)', fontSize: '0.75rem' }}
                        >
                          <FileText style={{ width: '12px', height: '12px' }} />
                          {ar ? 'فاتورة' : 'Invoice'}
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="p-3 border-top d-flex align-items-center justify-content-between"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
            <span className="small" style={{ color: 'var(--muted-foreground)' }}>
              {ar ? `عرض ${filtered.length} من ${PAYMENTS.length} معاملة` : `Showing ${filtered.length} of ${PAYMENTS.length} transactions`}
            </span>
            <div className="d-flex align-items-center gap-2 small" style={{ color: 'var(--muted-foreground)' }}>
              <CreditCard style={{ width: '14px', height: '14px' }} />
              {ar ? 'التحويلات تصل خلال 3–5 أيام عمل' : 'Transfers arrive within 3–5 business days'}
            </div>
          </div>
        </motion.div>

        {/* Payout Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card border-0 shadow-sm mt-4 p-4"
          style={{ borderRadius: '1rem', background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)' }}
        >
          <div className="row align-items-center g-3">
            <div className="col-md-8">
              <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
                {ar ? 'معلومات الصرف والدفع' : 'Payout & Payment Information'}
              </h3>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
                {ar
                  ? 'يتم تحويل المبالغ إلى حسابك البنكي خلال 3–5 أيام عمل بعد موافقة الشركة على المهمة. للاستفسار عن دفعة محددة، تواصل مع الدعم مع الإشارة إلى رقم الفاتورة.'
                  : 'Funds are transferred to your bank account within 3–5 business days after company task approval. For specific payment inquiries, contact support with your Invoice ID.'}
              </p>
            </div>
            <div className="col-md-4 text-md-end">
              <Link to="/settings" className="btn btn-primary"
                style={{ backgroundColor: 'var(--wesam-blue)', border: 'none', borderRadius: '0.75rem' }}>
                {ar ? 'إعدادات الصرف' : 'Payout Settings'}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Invoice Modal */}
      {showInvoice && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000 }}
          onClick={() => setShowInvoice(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white"
            style={{ borderRadius: '1rem', maxWidth: '480px', width: '100%', overflow: 'hidden' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Invoice Header */}
            <div className="p-4" style={{ background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-dark))', color: 'white' }}>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <div className="fw-bold" style={{ fontSize: '1.1rem' }}>Wesam</div>
                <button onClick={() => setShowInvoice(null)} className="btn btn-link p-0">
                  <X style={{ width: '20px', height: '20px', color: 'white' }} />
                </button>
              </div>
              <div className="small" style={{ opacity: 0.85 }}>{ar ? 'فاتورة ضريبية' : 'Tax Invoice'}</div>
              <div className="fw-bold mt-1" style={{ fontFamily: 'monospace', fontSize: '1.1rem' }}>
                {showInvoice.invoiceId}
              </div>
            </div>

            {/* Invoice Body */}
            <div className="p-4">
              <div className="d-flex justify-content-between mb-3 pb-3 border-bottom" style={{ borderColor: '#E5E7EB' }}>
                <div>
                  <div className="small" style={{ color: '#6B7280' }}>{ar ? 'المهمة' : 'Task'}</div>
                  <div className="fw-medium" style={{ color: '#111827' }}>{ar ? showInvoice.taskTitleAr : showInvoice.taskTitle}</div>
                </div>
                <StatusBadge status={showInvoice.status} language={language} />
              </div>

              {[
                { label: ar ? 'الشركة' : 'Company', val: showInvoice.company },
                { label: ar ? 'التاريخ' : 'Date', val: ar ? showInvoice.dateAr : showInvoice.date },
                { label: ar ? 'طريقة الدفع' : 'Method', val: ar ? showInvoice.methodAr : showInvoice.method },
                { label: ar ? 'رقم المرجع' : 'Reference', val: showInvoice.transactionRef },
              ].map((row, i) => (
                <div key={i} className="d-flex justify-content-between mb-2 small">
                  <span style={{ color: '#6B7280' }}>{row.label}</span>
                  <span className="fw-medium" style={{ color: '#111827' }}>{row.val}</span>
                </div>
              ))}

              <div className="d-flex justify-content-between align-items-center mt-4 p-3 rounded"
                style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <span className="fw-semibold" style={{ color: '#065F46' }}>{ar ? 'المبلغ الإجمالي' : 'Total Amount'}</span>
                <div className="text-end">
                  <div className="h4 fw-bold mb-0" style={{ color: '#059669' }}>
                    {showInvoice.amount.toLocaleString()}
                  </div>
                  <div className="small" style={{ color: '#6B7280' }}>SAR</div>
                </div>
              </div>

              <div className="d-flex gap-2 mt-4">
                <button
                  onClick={() => setShowInvoice(null)}
                  className="btn btn-outline-secondary flex-fill"
                  style={{ borderRadius: '0.75rem' }}
                >
                  {ar ? 'إغلاق' : 'Close'}
                </button>
                <button
                  className="btn flex-fill d-inline-flex align-items-center justify-content-center gap-2"
                  style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem' }}
                  onClick={() => window.print()}
                >
                  <Download style={{ width: '16px', height: '16px' }} />
                  {ar ? 'طباعة / حفظ' : 'Print / Save'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
