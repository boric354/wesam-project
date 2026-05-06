/**
 * MVC MAPPING - Settings Page
 * Route: /settings (GET, PUT)
 * Controller: SettingsController@index, SettingsController@update
 * Model: UserSettings { notifications, privacy, account }
 * View: Settings.tsx (Bootstrap 5 Form + Switches)
 */

import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import { Bell, Lock, Eye, Shield } from 'lucide-react';

export default function Settings() {
  const { language } = useLanguage();
  const [notifications, setNotifications] = useState({
    email: true,
    taskUpdates: true,
    messages: false,
  });

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '900px' }}>
        <h1 className="h3 fw-bold mb-4" style={{ color: 'var(--foreground)' }}>
          {language === 'ar' ? 'الإعدادات' : 'Settings'}
        </h1>

        {/* Notifications - Bootstrap Form Switches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border shadow-sm mb-4 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Bell style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'الإشعارات' : 'Notifications'}
          </h2>

          <div className="d-flex flex-column gap-4">
            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h3 className="fw-medium mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                  {language === 'ar' ? 'إشعارات البريد الإلكتروني' : 'Email Notifications'}
                </h3>
                <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                  {language === 'ar' ? 'تلقي تحديثات عبر البريد' : 'Receive updates via email'}
                </p>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={notifications.email}
                  onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                  style={{
                    width: '3rem',
                    height: '1.5rem',
                    cursor: 'pointer',
                  }}
                />
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h3 className="fw-medium mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                  {language === 'ar' ? 'تحديثات المهام' : 'Task Updates'}
                </h3>
                <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                  {language === 'ar' ? 'إشعارات عن تحديثات المهام' : 'Notifications about task updates'}
                </p>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={notifications.taskUpdates}
                  onChange={(e) => setNotifications({ ...notifications, taskUpdates: e.target.checked })}
                  style={{
                    width: '3rem',
                    height: '1.5rem',
                    cursor: 'pointer',
                  }}
                />
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h3 className="fw-medium mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>
                  {language === 'ar' ? 'رسائل جديدة' : 'New Messages'}
                </h3>
                <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                  {language === 'ar' ? 'إشعارات عن الرسائل الجديدة' : 'Notifications about new messages'}
                </p>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={notifications.messages}
                  onChange={(e) => setNotifications({ ...notifications, messages: e.target.checked })}
                  style={{
                    width: '3rem',
                    height: '1.5rem',
                    cursor: 'pointer',
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Privacy - Bootstrap Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card border shadow-sm mb-4 p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Shield style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'الخصوصية' : 'Privacy'}
          </h2>

          <button
            className="btn btn-lg w-100 text-start d-flex align-items-center gap-3"
            style={{
              backgroundColor: 'transparent',
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--wesam-bg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <Eye style={{ width: '20px', height: '20px', color: 'var(--muted-foreground)' }} />
            <span>{language === 'ar' ? 'من يمكنه رؤية ملفي' : 'Who can view my profile'}</span>
          </button>
        </motion.div>

        {/* Account - Bootstrap List Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card border shadow-sm p-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Lock style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'الحساب' : 'Account'}
          </h2>

          <div className="d-flex flex-column gap-3">
            <button
              className="btn btn-lg text-start"
              style={{
                backgroundColor: 'transparent',
                borderColor: 'var(--border)',
                color: 'var(--foreground)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--wesam-bg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              {language === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}
            </button>
            <button
              className="btn btn-lg text-start"
              style={{
                backgroundColor: 'transparent',
                borderColor: 'var(--border)',
                color: 'var(--foreground)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--wesam-bg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              {language === 'ar' ? 'تحديث البريد الإلكتروني' : 'Update Email'}
            </button>
            <button
              className="btn btn-lg text-start"
              style={{
                backgroundColor: '#FEF2F2',
                borderColor: '#FECACA',
                color: 'var(--wesam-red)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FEE2E2';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FEF2F2';
              }}
            >
              {language === 'ar' ? 'حذف الحساب' : 'Delete Account'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
