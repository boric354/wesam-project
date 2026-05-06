/**
 * MVC MAPPING - My Applications Page (Student)
 * Route: /applications (GET)
 * Controller: ApplicationController@index
 * Model: Application[] { id, taskTitle, company, appliedDate, status, budget, response }
 * View: MyApplications.tsx (Bootstrap 5 Table + Filter Tabs + Response Modal)
 */

import { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock, CheckCircle, XCircle, AlertCircle, FileText, Calendar,
  DollarSign, MessageSquare, Building2, ArrowUpRight, X, Search,
  Briefcase,
} from 'lucide-react';

type AppStatus = 'pending' | 'accepted' | 'rejected' | 'interview';

interface Application {
  id: string;
  taskId: string;
  taskTitle: string;
  taskTitleAr: string;
  company: string;
  companyId: string;
  budget: number;
  appliedDate: string;
  appliedDateAr: string;
  status: AppStatus;
  coverLetter: string;
  response: string | null;
}

const STATUS_CONFIG: Record<AppStatus, {
  label: { en: string; ar: string };
  icon: React.ReactNode;
  bg: string;
  text: string;
  border: string;
}> = {
  pending: {
    label: { en: 'Pending', ar: 'قيد المراجعة' },
    icon: <Clock style={{ width: '13px', height: '13px' }} />,
    bg: '#FFF7ED', text: '#D97706', border: '#FDE68A',
  },
  accepted: {
    label: { en: 'Accepted', ar: 'مقبول' },
    icon: <CheckCircle style={{ width: '13px', height: '13px' }} />,
    bg: '#F0FDF4', text: '#059669', border: '#BBF7D0',
  },
  rejected: {
    label: { en: 'Rejected', ar: 'مرفوض' },
    icon: <XCircle style={{ width: '13px', height: '13px' }} />,
    bg: '#FEF2F2', text: '#DC2626', border: '#FECACA',
  },
  interview: {
    label: { en: 'Interview', ar: 'مقابلة' },
    icon: <AlertCircle style={{ width: '13px', height: '13px' }} />,
    bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE',
  },
};

const APPLICATIONS: Application[] = [
  {
    id: 'app1', taskId: 't1',
    taskTitle: 'Build React Dashboard', taskTitleAr: 'بناء لوحة تحكم React',
    company: 'TechCorp', companyId: 'c1',
    budget: 850,
    appliedDate: '2026-04-10', appliedDateAr: '10 أبريل 2026',
    status: 'pending',
    coverLetter: 'I have 3 years of experience with React and TypeScript, specializing in data visualization and admin dashboards. I have delivered similar projects for 5 enterprise clients.',
    response: null,
  },
  {
    id: 'app2', taskId: 't5',
    taskTitle: 'E-commerce Backend', taskTitleAr: 'خلفية متجر إلكتروني',
    company: 'ShopTech', companyId: 'c5',
    budget: 1500,
    appliedDate: '2026-04-12', appliedDateAr: '12 أبريل 2026',
    status: 'accepted',
    coverLetter: 'Expert in Django and PostgreSQL with 5+ projects delivered on time. My e-commerce backend experience includes payment gateway integration and inventory management.',
    response: 'Great profile! We are excited to work with you. Please start by reviewing the technical specifications we will send.',
  },
  {
    id: 'app3', taskId: 't3',
    taskTitle: 'API Integration Project', taskTitleAr: 'مشروع تكامل API',
    company: 'DataFlow', companyId: 'c3',
    budget: 1200,
    appliedDate: '2026-04-08', appliedDateAr: '8 أبريل 2026',
    status: 'rejected',
    coverLetter: 'Experienced in REST APIs and Node.js integration with a portfolio of 8 completed API projects.',
    response: 'Thank you for applying. We selected a candidate with more specialized experience in our specific tech stack. We encourage you to apply for future opportunities.',
  },
  {
    id: 'app4', taskId: 't2',
    taskTitle: 'UI Design for Mobile App', taskTitleAr: 'تصميم واجهة مستخدم لتطبيق جوال',
    company: 'DesignHub', companyId: 'c2',
    budget: 600,
    appliedDate: '2026-04-14', appliedDateAr: '14 أبريل 2026',
    status: 'pending',
    coverLetter: 'Portfolio includes 10+ mobile app designs in Figma, with experience in design systems and component libraries for iOS and Android.',
    response: null,
  },
  {
    id: 'app5', taskId: 't4',
    taskTitle: 'Landing Page Development', taskTitleAr: 'تطوير صفحة هبوط',
    company: 'MarketPro', companyId: 'c4',
    budget: 400,
    appliedDate: '2026-04-13', appliedDateAr: '13 أبريل 2026',
    status: 'interview',
    coverLetter: 'Specialized in responsive Bootstrap landing pages with conversion rate optimization. My last landing page achieved a 34% conversion rate.',
    response: 'Your portfolio is impressive! We would like to schedule a 30-minute call this week to discuss project details. Please share your availability.',
  },
];

function StatusBadge({ status, language }: { status: AppStatus; language: string }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded fw-medium"
      style={{ backgroundColor: cfg.bg, color: cfg.text, border: `1px solid ${cfg.border}`, fontSize: '0.72rem', whiteSpace: 'nowrap' }}
    >
      {cfg.icon}
      {language === 'ar' ? cfg.label.ar : cfg.label.en}
    </span>
  );
}

type TabFilter = 'all' | AppStatus;

export default function MyApplications() {
  const { language, t } = useLanguage();
  const ar = language === 'ar';

  const [activeTab, setActiveTab] = useState<TabFilter>('all');
  const [search, setSearch] = useState('');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  const filtered = APPLICATIONS.filter(app => {
    const matchTab = activeTab === 'all' || app.status === activeTab;
    const term = search.toLowerCase();
    const matchSearch = (ar ? app.taskTitleAr : app.taskTitle).toLowerCase().includes(term)
      || app.company.toLowerCase().includes(term);
    return matchTab && matchSearch;
  });

  const counts: Record<TabFilter, number> = {
    all: APPLICATIONS.length,
    pending: APPLICATIONS.filter(a => a.status === 'pending').length,
    accepted: APPLICATIONS.filter(a => a.status === 'accepted').length,
    rejected: APPLICATIONS.filter(a => a.status === 'rejected').length,
    interview: APPLICATIONS.filter(a => a.status === 'interview').length,
  };

  const TABS: { key: TabFilter; label: { en: string; ar: string } }[] = [
    { key: 'all', label: { en: 'All', ar: 'الكل' } },
    { key: 'pending', label: { en: 'Pending', ar: 'معلق' } },
    { key: 'interview', label: { en: 'Interview', ar: 'مقابلة' } },
    { key: 'accepted', label: { en: 'Accepted', ar: 'مقبول' } },
    { key: 'rejected', label: { en: 'Rejected', ar: 'مرفوض' } },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '1100px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
            {ar ? 'طلباتي' : 'My Applications'}
          </h1>
          <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
            {ar ? 'تتبع حالة طلباتك وردود الشركات' : 'Track the status of your applications and company responses'}
          </p>
        </motion.div>

        {/* Stats Row */}
        <div className="row g-3 mb-4">
          {[
            { label: ar ? 'إجمالي' : 'Total', val: counts.all, color: 'var(--wesam-blue)', bg: '#EFF6FF' },
            { label: ar ? 'معلق' : 'Pending', val: counts.pending, color: '#D97706', bg: '#FFF7ED' },
            { label: ar ? 'مقبول' : 'Accepted', val: counts.accepted, color: '#059669', bg: '#F0FDF4' },
            { label: ar ? 'مرفوض' : 'Rejected', val: counts.rejected, color: '#DC2626', bg: '#FEF2F2' },
          ].map((s, i) => (
            <div key={i} className="col-6 col-md-3">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="card border shadow-sm p-3 text-center"
                style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }}
              >
                <div className="h3 fw-bold mb-0" style={{ color: s.color }}>{s.val}</div>
                <div className="small mt-1" style={{ color: 'var(--muted-foreground)' }}>{s.label}</div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Table Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card border shadow-sm"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          {/* Tabs + Search */}
          <div className="p-4 border-bottom d-flex flex-wrap align-items-center gap-3 justify-content-between"
            style={{ borderColor: 'var(--border)' }}>
            {/* Filter Tabs */}
            <div className="d-flex gap-1 flex-wrap">
              {TABS.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="btn btn-sm d-flex align-items-center gap-1"
                  style={{
                    borderRadius: '2rem',
                    border: `1.5px solid ${activeTab === tab.key ? 'var(--wesam-blue)' : 'var(--border)'}`,
                    backgroundColor: activeTab === tab.key ? 'var(--wesam-blue)' : 'transparent',
                    color: activeTab === tab.key ? 'white' : 'var(--muted-foreground)',
                    fontSize: '0.78rem',
                    transition: 'all 0.15s',
                  }}
                >
                  {ar ? tab.label.ar : tab.label.en}
                  <span
                    className="badge rounded-pill ms-1"
                    style={{
                      backgroundColor: activeTab === tab.key ? 'rgba(255,255,255,0.25)' : 'var(--wesam-bg)',
                      color: activeTab === tab.key ? 'white' : 'var(--muted-foreground)',
                      fontSize: '0.65rem',
                    }}
                  >
                    {counts[tab.key]}
                  </span>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="position-relative">
              <Search style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', width: '14px', color: 'var(--muted-foreground)' }} />
              <input
                type="text"
                className="form-control form-control-sm ps-4"
                style={{ borderColor: 'var(--border)', width: '200px', borderRadius: '0.5rem' }}
                placeholder={ar ? 'بحث...' : 'Search...'}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Table */}
          {filtered.length === 0 ? (
            <div className="text-center py-5">
              <Briefcase style={{ width: '40px', height: '40px', color: 'var(--muted-foreground)', marginBottom: '12px' }} />
              <p className="fw-medium mb-1" style={{ color: 'var(--foreground)' }}>{ar ? 'لا توجد طلبات' : 'No applications found'}</p>
              <p className="small" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'جرب تعديل الفلتر أو البحث' : 'Try adjusting your filter or search'}</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead style={{ backgroundColor: 'var(--wesam-bg)' }}>
                  <tr>
                    {[
                      ar ? 'المهمة' : 'Task',
                      ar ? 'الشركة' : 'Company',
                      ar ? 'الميزانية' : 'Budget',
                      ar ? 'تاريخ التقديم' : 'Applied',
                      ar ? 'الحالة' : 'Status',
                      ar ? 'الإجراءات' : 'Actions',
                    ].map((h, i) => (
                      <th key={i} className="py-3 px-4 fw-semibold small"
                        style={{ color: 'var(--muted-foreground)', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filtered.map((app, idx) => (
                      <motion.tr
                        key={app.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <td className="py-3 px-4">
                          <Link to={`/task/${app.taskId}`} style={{ textDecoration: 'none' }}>
                            <div className="fw-semibold small d-flex align-items-center gap-1" style={{ color: 'var(--wesam-blue)' }}>
                              {ar ? app.taskTitleAr : app.taskTitle}
                              <ArrowUpRight style={{ width: '12px', height: '12px' }} />
                            </div>
                          </Link>
                          <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>{app.taskId}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-2">
                            <div className="d-flex align-items-center justify-content-center rounded"
                              style={{ width: '28px', height: '28px', backgroundColor: 'var(--wesam-bg)', color: 'var(--muted-foreground)', flexShrink: 0 }}>
                              <Building2 style={{ width: '14px', height: '14px' }} />
                            </div>
                            <span className="small" style={{ color: 'var(--foreground)' }}>{app.company}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="fw-semibold small" style={{ color: 'var(--wesam-green)' }}>
                            {app.budget.toLocaleString()}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>SAR</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-1 small" style={{ color: 'var(--muted-foreground)' }}>
                            <Calendar style={{ width: '12px', height: '12px' }} />
                            {ar ? app.appliedDateAr : app.appliedDate}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <StatusBadge status={app.status} language={language} />
                        </td>
                        <td className="py-3 px-4">
                          <div className="d-flex gap-2">
                            <Link to={`/task/${app.taskId}`}
                              className="btn btn-sm"
                              style={{ border: '1px solid var(--border)', borderRadius: '0.5rem', fontSize: '0.73rem', color: 'var(--foreground)' }}>
                              {ar ? 'عرض' : 'View'}
                            </Link>
                            {app.response && (
                              <button
                                onClick={() => setSelectedApp(app)}
                                className="btn btn-sm d-flex align-items-center gap-1"
                                style={{ backgroundColor: STATUS_CONFIG[app.status].bg, color: STATUS_CONFIG[app.status].text, border: `1px solid ${STATUS_CONFIG[app.status].border}`, borderRadius: '0.5rem', fontSize: '0.73rem' }}>
                                <MessageSquare style={{ width: '11px', height: '11px' }} />
                                {ar ? 'رد' : 'Reply'}
                              </button>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}

          <div className="p-3 border-top d-flex align-items-center justify-content-between"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
            <span className="small" style={{ color: 'var(--muted-foreground)' }}>
              {ar ? `${filtered.length} من ${APPLICATIONS.length} طلب` : `${filtered.length} of ${APPLICATIONS.length} applications`}
            </span>
            <Link to="/student" className="small d-flex align-items-center gap-1"
              style={{ color: 'var(--wesam-blue)', textDecoration: 'none' }}>
              {ar ? 'استعرض المهام المتاحة' : 'Browse available tasks'}
              <ArrowUpRight style={{ width: '13px', height: '13px' }} />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Response Modal */}
      <AnimatePresence>
        {selectedApp && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000 }}
            onClick={() => setSelectedApp(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.93 }}
              className="bg-white"
              style={{ borderRadius: '1rem', maxWidth: '520px', width: '100%' }}
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-4 border-bottom d-flex align-items-center justify-content-between"
                style={{ borderColor: '#E5E7EB' }}>
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: '#111827', fontSize: '1rem' }}>
                    {ar ? 'رد الشركة' : 'Company Response'}
                  </h3>
                  <p className="small mb-0" style={{ color: '#6B7280' }}>
                    {ar ? selectedApp.taskTitleAr : selectedApp.taskTitle} · {selectedApp.company}
                  </p>
                </div>
                <button onClick={() => setSelectedApp(null)} className="btn btn-link p-0">
                  <X style={{ width: '20px', height: '20px', color: '#9CA3AF' }} />
                </button>
              </div>

              <div className="p-4">
                {/* Status */}
                <div className="d-flex align-items-center gap-2 mb-4">
                  <StatusBadge status={selectedApp.status} language={language} />
                  <span className="small" style={{ color: '#6B7280' }}>
                    {ar ? `تاريخ التقديم: ${selectedApp.appliedDateAr}` : `Applied: ${selectedApp.appliedDate}`}
                  </span>
                </div>

                {/* Company message */}
                <div className="mb-4">
                  <div className="small fw-semibold mb-2 d-flex align-items-center gap-2" style={{ color: '#374151' }}>
                    <Building2 style={{ width: '14px', height: '14px' }} />
                    {selectedApp.company}
                  </div>
                  <div className="p-3 rounded" style={{ backgroundColor: STATUS_CONFIG[selectedApp.status].bg, border: `1px solid ${STATUS_CONFIG[selectedApp.status].border}` }}>
                    <p className="small mb-0" style={{ color: '#111827', lineHeight: 1.6 }}>
                      {selectedApp.response}
                    </p>
                  </div>
                </div>

                {/* Your cover letter */}
                <div>
                  <div className="small fw-semibold mb-2 d-flex align-items-center gap-2" style={{ color: '#6B7280' }}>
                    <FileText style={{ width: '14px', height: '14px' }} />
                    {ar ? 'خطاب التقديم الخاص بك' : 'Your cover letter'}
                  </div>
                  <div className="p-3 rounded" style={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB' }}>
                    <p className="small mb-0" style={{ color: '#6B7280', lineHeight: 1.6 }}>
                      {selectedApp.coverLetter}
                    </p>
                  </div>
                </div>

                <div className="d-flex gap-3 mt-4">
                  <button onClick={() => setSelectedApp(null)}
                    className="btn flex-fill btn-outline-secondary" style={{ borderRadius: '0.75rem' }}>
                    {ar ? 'إغلاق' : 'Close'}
                  </button>
                  <Link to={`/task/${selectedApp.taskId}`}
                    className="btn flex-fill d-flex align-items-center justify-content-center gap-2"
                    style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem' }}>
                    <ArrowUpRight style={{ width: '16px', height: '16px' }} />
                    {ar ? 'عرض المهمة' : 'View Task'}
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
