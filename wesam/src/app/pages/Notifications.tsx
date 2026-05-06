/**
 * MVC MAPPING - Notifications Page
 * Route: /notifications (GET)
 * Controller: NotificationController@index
 * Model: Notification[]
 * View: Notifications.tsx
 */

import { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell, CheckCircle, DollarSign, MessageSquare, AlertCircle,
  Clock, Trash2, Check, ArrowUpRight, RefreshCw, Star,
  UserPlus, Briefcase,
} from 'lucide-react';

type NotifType = 'application' | 'approved' | 'payment' | 'message' | 'revision' | 'rating' | 'invite' | 'system';

interface Notification {
  id: string;
  type: NotifType;
  title: { en: string; ar: string };
  body: { en: string; ar: string };
  link?: string;
  read: boolean;
  timestamp: string;
}

const TYPE_CONFIG: Record<NotifType, { icon: React.ReactNode; color: string; bg: string }> = {
  application: { icon: <Briefcase style={{ width: '16px', height: '16px' }} />, color: 'var(--wesam-blue)', bg: '#EFF6FF' },
  approved:    { icon: <CheckCircle style={{ width: '16px', height: '16px' }} />, color: '#059669', bg: '#F0FDF4' },
  payment:     { icon: <DollarSign style={{ width: '16px', height: '16px' }} />, color: '#059669', bg: '#F0FDF4' },
  message:     { icon: <MessageSquare style={{ width: '16px', height: '16px' }} />, color: 'var(--wesam-blue)', bg: '#EFF6FF' },
  revision:    { icon: <RefreshCw style={{ width: '16px', height: '16px' }} />, color: '#D97706', bg: '#FFF7ED' },
  rating:      { icon: <Star style={{ width: '16px', height: '16px' }} />, color: '#D97706', bg: '#FFFBEB' },
  invite:      { icon: <UserPlus style={{ width: '16px', height: '16px' }} />, color: '#7C3AED', bg: '#F5F3FF' },
  system:      { icon: <AlertCircle style={{ width: '16px', height: '16px' }} />, color: '#9CA3AF', bg: '#F3F4F6' },
};

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'payment', title: { en: 'Payment Released!', ar: 'تم إصدار الدفعة!' }, body: { en: 'TechVision Saudi released 1,140 SAR for "Mobile App Bug Fix". Funds arrive in 3–5 business days.', ar: 'أصدرت TechVision Saudi مبلغ 1,140 ريال لمهمة "إصلاح أخطاء تطبيق الجوال". ستصل الأموال خلال 3–5 أيام عمل.' }, link: '/earnings', read: false, timestamp: '5 min ago' },
  { id: 'n2', type: 'approved', title: { en: 'Work Approved', ar: 'تمت الموافقة على العمل' }, body: { en: 'FinTech Arabia approved your submitted work for "API Integration Testing". Great job!', ar: 'وافقت FinTech Arabia على عملك المُسلَّم لمهمة "اختبار تكامل API". عمل رائع!' }, link: '/task/t4', read: false, timestamp: '1h ago' },
  { id: 'n3', type: 'message', title: { en: 'New Message', ar: 'رسالة جديدة' }, body: { en: 'Green Energy KSA: "Can you share your portfolio for the Dashboard Design project?"', ar: 'Green Energy KSA: "هل يمكنك مشاركة محفظة أعمالك لمشروع تصميم لوحة التحكم؟"' }, link: '/messages', read: false, timestamp: '2h ago' },
  { id: 'n4', type: 'application', title: { en: 'New Application Received', ar: 'تم استلام طلب جديد' }, body: { en: 'Ahmed Ali applied to your "Build React Dashboard" task. Review their profile.', ar: 'تقدّم أحمد علي لمهمة "بناء لوحة تحكم React". راجع ملفه الشخصي.' }, link: '/task/t1', read: false, timestamp: '3h ago' },
  { id: 'n5', type: 'revision', title: { en: 'Revision Requested', ar: 'طُلبت مراجعة' }, body: { en: 'Creative Studios requested revisions on "Logo Design". Check the feedback and resubmit.', ar: 'طلبت Creative Studios مراجعات على "تصميم الشعار". راجع الملاحظات وأعد التسليم.' }, link: '/task/t6', read: true, timestamp: 'Yesterday' },
  { id: 'n6', type: 'rating', title: { en: 'New Rating Received', ar: 'تقييم جديد' }, body: { en: 'You received a 5-star rating from DesignPro for "Mobile App UI Design". Your passport has been updated.', ar: 'حصلت على تقييم 5 نجوم من DesignPro لـ "تصميم واجهة تطبيق الجوال". تم تحديث جوازك.' }, link: '/student/passport', read: true, timestamp: 'Yesterday' },
  { id: 'n7', type: 'invite', title: { en: 'Company Invitation', ar: 'دعوة من شركة' }, body: { en: 'TechVision Saudi invited you to apply for a new task: "React Component Library". Reward: 2,200 SAR.', ar: 'دعتك TechVision Saudi للتقدم لمهمة جديدة: "مكتبة مكونات React". الأجر: 2,200 ريال.' }, link: '/task/t10', read: true, timestamp: '2 days ago' },
  { id: 'n8', type: 'system', title: { en: 'Profile 80% Complete', ar: 'ملفك الشخصي مكتمل بنسبة 80%' }, body: { en: 'Add your portfolio link and bio to complete your profile and attract more companies.', ar: 'أضف رابط محفظتك ونبذتك لاستكمال ملفك الشخصي وجذب المزيد من الشركات.' }, link: '/student/profile/edit', read: true, timestamp: '3 days ago' },
];

type FilterKey = 'all' | 'unread' | NotifType;

export default function Notifications() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const deleteNotif = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));
  const clearAll = () => setNotifications([]);

  const FILTERS: { key: FilterKey; label: { en: string; ar: string } }[] = [
    { key: 'all', label: { en: 'All', ar: 'الكل' } },
    { key: 'unread', label: { en: 'Unread', ar: 'غير مقروء' } },
    { key: 'payment', label: { en: 'Payments', ar: 'المدفوعات' } },
    { key: 'message', label: { en: 'Messages', ar: 'الرسائل' } },
    { key: 'application', label: { en: 'Applications', ar: 'الطلبات' } },
  ];

  const filtered = notifications.filter(n => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unread') return !n.read;
    return n.type === activeFilter;
  });

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" />

      <div className="container py-4" style={{ maxWidth: '800px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h1 className="h4 fw-bold mb-1 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                <Bell style={{ width: '22px', height: '22px', color: 'var(--wesam-blue)' }} />
                {ar ? 'الإشعارات' : 'Notifications'}
                {unreadCount > 0 && (
                  <span className="badge rounded-pill" style={{ backgroundColor: '#EF4444', color: 'white', fontSize: '0.75rem' }}>
                    {unreadCount}
                  </span>
                )}
              </h1>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                {ar ? 'جميع تحديثاتك في مكان واحد' : 'All your updates in one place'}
              </p>
            </div>
            <div className="d-flex gap-2">
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="btn btn-sm d-flex align-items-center gap-1"
                  style={{ border: '1px solid var(--border)', borderRadius: '0.5rem', color: 'var(--foreground)', backgroundColor: 'white', fontSize: '0.78rem' }}>
                  <Check style={{ width: '13px', height: '13px' }} />
                  {ar ? 'تعليم الكل كمقروء' : 'Mark all read'}
                </button>
              )}
              {notifications.length > 0 && (
                <button onClick={clearAll} className="btn btn-sm d-flex align-items-center gap-1"
                  style={{ border: '1px solid #FCA5A5', borderRadius: '0.5rem', color: '#EF4444', backgroundColor: '#FEF2F2', fontSize: '0.78rem' }}>
                  <Trash2 style={{ width: '13px', height: '13px' }} />
                  {ar ? 'مسح الكل' : 'Clear all'}
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="d-flex gap-2 mb-4 flex-wrap">
          {FILTERS.map(f => {
            const count = f.key === 'unread' ? unreadCount : f.key === 'all' ? notifications.length : notifications.filter(n => n.type === f.key).length;
            return (
              <button key={f.key} onClick={() => setActiveFilter(f.key)}
                className="btn btn-sm"
                style={{
                  borderRadius: '2rem', border: `1.5px solid ${activeFilter === f.key ? 'var(--wesam-blue)' : 'var(--border)'}`,
                  backgroundColor: activeFilter === f.key ? 'var(--wesam-blue)' : 'white',
                  color: activeFilter === f.key ? 'white' : 'var(--muted-foreground)',
                  fontSize: '0.78rem',
                }}>
                {ar ? f.label.ar : f.label.en}
                {count > 0 && (
                  <span className="badge rounded-pill ms-1"
                    style={{ backgroundColor: activeFilter === f.key ? 'rgba(255,255,255,0.25)' : 'var(--wesam-bg)', color: activeFilter === f.key ? 'white' : 'var(--muted-foreground)', fontSize: '0.65rem' }}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Notifications List */}
        <motion.div className="card border shadow-sm overflow-hidden" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
          {filtered.length === 0 ? (
            <div className="text-center py-5">
              <Bell style={{ width: '40px', height: '40px', color: 'var(--muted-foreground)', marginBottom: '12px' }} />
              <p className="fw-medium mb-1" style={{ color: 'var(--foreground)' }}>
                {ar ? 'لا توجد إشعارات' : 'No notifications'}
              </p>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                {ar ? 'ستظهر تحديثاتك هنا' : "Your updates will appear here"}
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {filtered.map((notif, i) => {
                const cfg = TYPE_CONFIG[notif.type];
                return (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="d-flex align-items-start gap-3 p-4"
                    style={{
                      borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                      backgroundColor: notif.read ? 'white' : '#FAFEFF',
                      cursor: 'default',
                    }}
                  >
                    {/* Icon */}
                    <div className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{ width: '44px', height: '44px', backgroundColor: cfg.bg, color: cfg.color }}>
                      {cfg.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-fill">
                      <div className="d-flex align-items-start justify-content-between gap-2">
                        <div>
                          <div className="d-flex align-items-center gap-2 mb-1">
                            {!notif.read && (
                              <div className="rounded-circle flex-shrink-0" style={{ width: '8px', height: '8px', backgroundColor: 'var(--wesam-blue)' }} />
                            )}
                            <span className="fw-semibold small" style={{ color: 'var(--foreground)' }}>
                              {ar ? notif.title.ar : notif.title.en}
                            </span>
                          </div>
                          <p className="small mb-2" style={{ color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
                            {ar ? notif.body.ar : notif.body.en}
                          </p>
                          <div className="d-flex align-items-center gap-3">
                            <span style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>
                              <Clock style={{ width: '11px', height: '11px', marginRight: '3px' }} />
                              {notif.timestamp}
                            </span>
                            {notif.link && (
                              <Link to={notif.link} onClick={() => markRead(notif.id)}
                                className="d-inline-flex align-items-center gap-1"
                                style={{ fontSize: '0.72rem', color: 'var(--wesam-blue)', textDecoration: 'none' }}>
                                {ar ? 'عرض' : 'View'}
                                <ArrowUpRight style={{ width: '11px', height: '11px' }} />
                              </Link>
                            )}
                          </div>
                        </div>
                        <div className="d-flex flex-column gap-1 flex-shrink-0">
                          {!notif.read && (
                            <button onClick={() => markRead(notif.id)} title={ar ? 'تعليم كمقروء' : 'Mark as read'}
                              className="btn btn-sm p-1" style={{ border: '1px solid var(--border)', borderRadius: '0.4rem', color: 'var(--muted-foreground)' }}>
                              <Check style={{ width: '12px', height: '12px' }} />
                            </button>
                          )}
                          <button onClick={() => deleteNotif(notif.id)} title={ar ? 'حذف' : 'Delete'}
                            className="btn btn-sm p-1" style={{ border: '1px solid #FCA5A5', borderRadius: '0.4rem', color: '#EF4444', backgroundColor: '#FEF2F2' }}>
                            <Trash2 style={{ width: '12px', height: '12px' }} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </motion.div>
      </div>
    </div>
  );
}
