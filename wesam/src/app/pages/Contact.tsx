import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactItems = [
    {
      icon: <Mail style={{ width: '22px', height: '22px' }} />,
      title: ar ? 'البريد الإلكتروني' : 'Email',
      lines: ['support@wesam.sa', 'info@wesam.sa'],
      color: '#3B82F6', bg: '#EFF6FF',
    },
    {
      icon: <Phone style={{ width: '22px', height: '22px' }} />,
      title: ar ? 'الهاتف' : 'Phone',
      lines: ['+966 11 234 5678', '+966 50 123 4567'],
      color: '#10B981', bg: '#ECFDF5',
    },
    {
      icon: <MapPin style={{ width: '22px', height: '22px' }} />,
      title: ar ? 'الموقع' : 'Location',
      lines: [ar ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia', ar ? 'حي العليا، برج الأعمال' : 'Al Olaya District, Business Tower'],
      color: '#8B5CF6', bg: '#F3E8FF',
    },
    {
      icon: <Clock style={{ width: '22px', height: '22px' }} />,
      title: ar ? 'ساعات العمل' : 'Working Hours',
      lines: [ar ? 'الأحد – الخميس' : 'Sun – Thu', ar ? '8:00 ص – 5:00 م' : '8:00 AM – 5:00 PM'],
      color: '#F59E0B', bg: '#FFF7ED',
    },
  ];

  const faqs = [
    {
      q: ar ? 'هل التسجيل في وسام مجاني؟' : 'Is registration on Wesam free?',
      a: ar ? 'نعم، التسجيل مجاني تماماً للطلاب والشركات.' : 'Yes, registration is completely free for both students and companies.',
    },
    {
      q: ar ? 'كيف يتم الدفع للطلاب؟' : 'How are students paid?',
      a: ar ? 'تُحتجز الأموال في الضمان ثم تُحرَّر للطالب بعد موافقة الشركة على العمل.' : 'Funds are held in escrow and released to the student after the company approves the work.',
    },
    {
      q: ar ? 'كم يستغرق الرد على الاستفسارات؟' : 'How long do responses take?',
      a: ar ? 'نرد خلال يوم عمل واحد في الغالب.' : 'We typically respond within one business day.',
    },
  ];

  const inputStyle = {
    borderColor: 'var(--border)',
    backgroundColor: 'white',
    color: 'var(--foreground)',
    borderRadius: '0.5rem',
    fontSize: '0.9rem',
  };

  const focusStyle = { boxShadow: '0 0 0 3px rgba(37,99,235,0.15)', borderColor: 'var(--wesam-blue)', outline: 'none' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      <Navbar variant="landing" />

      {/* Hero */}
      <section className="py-5 text-center" style={{ backgroundColor: 'var(--wesam-bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '680px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4"
              style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', fontSize: '0.8rem', fontWeight: 600 }}>
              <MessageSquare style={{ width: '13px', height: '13px' }} />
              {ar ? 'تواصل معنا' : 'Get in Touch'}
            </div>
            <h1 className="fw-bold mb-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--foreground)' }}>
              {ar ? 'اتصل بنا' : 'Contact Us'}
            </h1>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '1.05rem', lineHeight: 1.75 }}>
              {ar
                ? 'هل لديك سؤال أو استفسار؟ فريقنا هنا لمساعدتك في أي وقت.'
                : "Have a question or inquiry? Our team is here to help you anytime."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div className="row g-3 mb-5">
            {contactItems.map((item, i) => (
              <div key={i} className="col-sm-6 col-lg-3">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="d-flex flex-column align-items-start gap-2 p-3 rounded-3 border h-100"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                  <div className="rounded d-flex align-items-center justify-content-center"
                    style={{ width: '44px', height: '44px', backgroundColor: item.bg, color: item.color, flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '0.88rem' }}>{item.title}</div>
                    {item.lines.map((line, j) => (
                      <div key={j} style={{ color: 'var(--muted-foreground)', fontSize: '0.82rem' }}>{line}</div>
                    ))}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Form + FAQ side by side */}
          <div className="row g-4">
            {/* Form */}
            <div className="col-lg-6">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                className="card border shadow-sm p-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                <h2 className="h5 fw-bold mb-4" style={{ color: 'var(--foreground)' }}>
                  {ar ? 'أرسل رسالة' : 'Send a Message'}
                </h2>

                {submitted && (
                  <div className="d-flex align-items-center gap-2 p-3 rounded-3 mb-4"
                    style={{ backgroundColor: '#ECFDF5', border: '1px solid #BBF7D0', color: '#065F46' }}>
                    <CheckCircle style={{ width: '18px', height: '18px', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.9rem' }}>
                      {ar ? 'تم إرسال رسالتك بنجاح! سنرد عليك قريباً.' : 'Message sent! We\'ll get back to you soon.'}
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-sm-6">
                      <label className="form-label fw-medium small" style={{ color: 'var(--foreground)' }}>
                        {ar ? 'الاسم' : 'Name'} *
                      </label>
                      <input type="text" className="form-control" required value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        style={inputStyle}
                        onFocus={e => Object.assign(e.currentTarget.style, focusStyle)}
                        onBlur={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; }} />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label fw-medium small" style={{ color: 'var(--foreground)' }}>
                        {ar ? 'البريد الإلكتروني' : 'Email'} *
                      </label>
                      <input type="email" className="form-control" required value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        style={inputStyle}
                        onFocus={e => Object.assign(e.currentTarget.style, focusStyle)}
                        onBlur={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; }} />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-medium small" style={{ color: 'var(--foreground)' }}>
                      {ar ? 'الموضوع' : 'Subject'} *
                    </label>
                    <input type="text" className="form-control" required value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      style={inputStyle}
                      onFocus={e => Object.assign(e.currentTarget.style, focusStyle)}
                      onBlur={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; }} />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-medium small" style={{ color: 'var(--foreground)' }}>
                      {ar ? 'الرسالة' : 'Message'} *
                    </label>
                    <textarea className="form-control" required value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      rows={5} style={{ ...inputStyle, resize: 'none' }}
                      onFocus={e => Object.assign(e.currentTarget.style, focusStyle)}
                      onBlur={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; }} />
                  </div>

                  <button type="submit" className="btn w-100 fw-semibold text-white d-flex align-items-center justify-content-center gap-2"
                    style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)', borderRadius: '0.6rem', padding: '0.65rem' }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1D4ED8')}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--wesam-blue)')}>
                    <Send style={{ width: '17px', height: '17px' }} />
                    {ar ? 'إرسال الرسالة' : 'Send Message'}
                  </button>
                </form>
              </motion.div>
            </div>

            {/* FAQ */}
            <div className="col-lg-6">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <h2 className="h5 fw-bold mb-4" style={{ color: 'var(--foreground)' }}>
                  {ar ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
                </h2>
                <div className="d-flex flex-column gap-3">
                  {faqs.map((faq, i) => (
                    <div key={i} className="p-4 rounded-3 border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                      <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{faq.q}</h3>
                      <p className="mb-0" style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem', lineHeight: 1.7 }}>{faq.a}</p>
                    </div>
                  ))}
                </div>

                {/* Social media */}
                <div className="mt-4 p-4 rounded-3 border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
                    {ar ? 'تابعنا على وسائل التواصل' : 'Follow Us on Social Media'}
                  </h3>
                  <div className="d-flex gap-2 flex-wrap">
                    {[
                      { label: 'Twitter / X', color: '#000000' },
                      { label: 'LinkedIn', color: '#0A66C2' },
                      { label: 'Instagram', color: '#E1306C' },
                    ].map(s => (
                      <span key={s.label}
                        className="badge px-3 py-2"
                        style={{ backgroundColor: `${s.color}15`, color: s.color, fontSize: '0.78rem', fontWeight: 600, borderRadius: '0.4rem' }}>
                        {s.label}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
