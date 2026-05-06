/**
 * MVC MAPPING - Contact Page
 * Route: /contact (GET, POST)
 * Controller: PublicController@contact, PublicController@submitContact
 * Model: ContactMessage { name, email, subject, message }
 * View: Contact.tsx (Bootstrap 5 Form + Grid)
 */

import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // POST /api/contact
    alert(language === 'ar' ? 'تم إرسال رسالتك بنجاح!' : 'Message sent successfully!');
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="landing" />

      <div className="container py-5" style={{ maxWidth: '1000px' }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
          </h1>
          <p className="fs-5" style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'نحن هنا للمساعدة' : "We're here to help"}
          </p>
        </motion.div>

        <div className="row g-4">
          {/* Contact Form - Bootstrap Form */}
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="card border shadow-sm p-4"
              style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
            >
              <h2 className="h4 fw-bold mb-4" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'أرسل رسالة' : 'Send Message'}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                    {language === 'ar' ? 'الاسم' : 'Name'}
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{ borderColor: 'var(--border)' }}
                    onFocus={(e) => {
                      e.currentTarget.style.outline = 'none';
                      e.currentTarget.style.boxShadow = '0 0 0 0.25rem rgba(30, 64, 175, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                    {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ borderColor: 'var(--border)' }}
                    onFocus={(e) => {
                      e.currentTarget.style.outline = 'none';
                      e.currentTarget.style.boxShadow = '0 0 0 0.25rem rgba(30, 64, 175, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                    {language === 'ar' ? 'الموضوع' : 'Subject'}
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    style={{ borderColor: 'var(--border)' }}
                    onFocus={(e) => {
                      e.currentTarget.style.outline = 'none';
                      e.currentTarget.style.boxShadow = '0 0 0 0.25rem rgba(30, 64, 175, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                    {language === 'ar' ? 'الرسالة' : 'Message'}
                  </label>
                  <textarea
                    className="form-control form-control-lg"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    style={{ borderColor: 'var(--border)' }}
                    onFocus={(e) => {
                      e.currentTarget.style.outline = 'none';
                      e.currentTarget.style.boxShadow = '0 0 0 0.25rem rgba(30, 64, 175, 0.25)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-lg w-100 text-white d-flex align-items-center justify-content-center gap-2 fw-medium shadow"
                  style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)' }}
                >
                  <Send style={{ width: '20px', height: '20px' }} />
                  {language === 'ar' ? 'إرسال' : 'Send Message'}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Contact Info - Bootstrap Cards */}
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="d-flex flex-column gap-3"
            >
              <div className="card border shadow-sm p-3" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                <div className="d-flex align-items-start gap-3">
                  <div
                    className="rounded d-flex align-items-center justify-content-center"
                    style={{
                      width: '48px',
                      height: '48px',
                      backgroundColor: '#DBEAFE',
                      flexShrink: 0,
                    }}
                  >
                    <Mail style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
                  </div>
                  <div>
                    <h3 className="fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </h3>
                    <p className="mb-1" style={{ color: 'var(--muted-foreground)' }}>
                      support@wesam.sa
                    </p>
                    <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                      info@wesam.sa
                    </p>
                  </div>
                </div>
              </div>

              <div className="card border shadow-sm p-3" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                <div className="d-flex align-items-start gap-3">
                  <div
                    className="rounded d-flex align-items-center justify-content-center"
                    style={{
                      width: '48px',
                      height: '48px',
                      backgroundColor: '#D1FAE5',
                      flexShrink: 0,
                    }}
                  >
                    <Phone style={{ width: '24px', height: '24px', color: 'var(--wesam-green)' }} />
                  </div>
                  <div>
                    <h3 className="fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'الهاتف' : 'Phone'}
                    </h3>
                    <p className="mb-1" style={{ color: 'var(--muted-foreground)' }}>
                      +966 11 234 5678
                    </p>
                    <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                      +966 50 123 4567
                    </p>
                  </div>
                </div>
              </div>

              <div className="card border shadow-sm p-3" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                <div className="d-flex align-items-start gap-3">
                  <div
                    className="rounded d-flex align-items-center justify-content-center"
                    style={{
                      width: '48px',
                      height: '48px',
                      backgroundColor: '#F3E8FF',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin style={{ width: '24px', height: '24px', color: '#9333EA' }} />
                  </div>
                  <div>
                    <h3 className="fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>
                      {language === 'ar' ? 'الموقع' : 'Location'}
                    </h3>
                    <p className="mb-0" style={{ color: 'var(--muted-foreground)' }}>
                      {language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
