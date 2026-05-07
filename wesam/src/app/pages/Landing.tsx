import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import {
  Award, Briefcase, TrendingUp, Users, CheckCircle, Globe2, Zap,
  Star, ArrowRight, ShieldCheck, Clock, DollarSign,
} from 'lucide-react';

export default function Landing() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const features = [
    {
      icon: <Zap style={{ width: '28px', height: '28px' }} />,
      title: ar ? 'مهام قصيرة المدى' : 'Short-Term Tasks',
      description: ar
        ? 'مشاريع مرنة تناسب جدول دراستك — من أيام إلى أسابيع قليلة'
        : 'Flexible projects that fit your study schedule — days to a few weeks',
      gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)',
      bg: '#EFF6FF',
    },
    {
      icon: <Award style={{ width: '28px', height: '28px' }} />,
      title: ar ? 'جواز المهارات الموثق' : 'Verified Skills Passport',
      description: ar
        ? 'شارات رقمية موثقة تُضاف لملفك المهني وتُبرز مهاراتك للشركات'
        : 'Verified digital badges added to your professional profile to showcase skills',
      gradient: 'linear-gradient(135deg, #10B981, #059669)',
      bg: '#ECFDF5',
    },
    {
      icon: <TrendingUp style={{ width: '28px', height: '28px' }} />,
      title: ar ? 'دخل حقيقي أثناء الدراسة' : 'Real Income While Studying',
      description: ar
        ? 'احصل على مقابل مادي عادل مقابل عملك، مع إمكانية تتبع أرباحك'
        : 'Earn fair compensation for your work with full earnings tracking',
      gradient: 'linear-gradient(135deg, #F97316, #EA580C)',
      bg: '#FFF7ED',
    },
  ];

  const stats = [
    { value: '500+', label: ar ? 'طالب نشط' : 'Active Students' },
    { value: '150+', label: ar ? 'شركة' : 'Companies' },
    { value: '1,200+', label: ar ? 'مهمة مكتملة' : 'Tasks Completed' },
    { value: '95%', label: ar ? 'معدل الرضا' : 'Satisfaction Rate' },
  ];

  const studentSteps = [
    { icon: <Briefcase />, label: ar ? 'سجّل وأنشئ جوازك' : 'Register & build your passport' },
    { icon: <CheckCircle />, label: ar ? 'تصفح المهام وتقدم' : 'Browse tasks & apply' },
    { icon: <DollarSign />, label: ar ? 'نفّذ العمل واحصل على الدفع' : 'Complete work & get paid' },
    { icon: <Award />, label: ar ? 'اجمع شاراتك الموثقة' : 'Collect verified badges' },
  ];

  const companySteps = [
    { icon: <Users />, label: ar ? 'أنشئ حساب شركتك' : 'Create your company account' },
    { icon: <Zap />, label: ar ? 'انشر مهمتك بدقائق' : 'Post your task in minutes' },
    { icon: <Star />, label: ar ? 'راجع المتقدمين وانتقِ الأفضل' : 'Review applicants & pick the best' },
    { icon: <ShieldCheck />, label: ar ? 'وافق ادفع بأمان' : 'Approve & pay securely' },
  ];

  const testimonials = [
    {
      name: ar ? 'سارة المطيري' : 'Sara Al-Mutairi',
      role: ar ? 'طالبة هندسة برمجيات — جامعة الملك سعود' : 'Software Eng. Student — KSU',
      quote: ar
        ? 'وسام غيّر مساري المهني تماماً. أكملت 4 مهام خلال فصل دراسي واحد وحصلت على عرض عمل من إحدى الشركات.'
        : 'Wesam completely changed my career path. I completed 4 tasks in one semester and landed a job offer from one of the companies.',
      rating: 5,
      initials: 'SM',
    },
    {
      name: ar ? 'عبدالله الزهراني' : 'Abdullah Al-Zahrani',
      role: ar ? 'مدير مشاريع — TechVision Saudi' : 'Project Manager — TechVision Saudi',
      quote: ar
        ? 'وجدنا مواهب استثنائية من الجامعات السعودية. الطلاب يأتون بأفكار جديدة والتكلفة معقولة جداً مقارنة بالفريلانسرز.'
        : 'We found exceptional talent from Saudi universities. Students bring fresh ideas and the cost is very reasonable compared to freelancers.',
      rating: 5,
      initials: 'AZ',
    },
    {
      name: ar ? 'نورة الشمري' : 'Noura Al-Shammari',
      role: ar ? 'طالبة تصميم جرافيك — جامعة الأميرة نورة' : 'Graphic Design Student — PNU',
      quote: ar
        ? 'بنيت ملفاً مهنياً قوياً من خلال وسام. الشركات تأخذ جواز مهاراتي بجدية وهذا يفتح لي أبواباً كثيرة.'
        : 'I built a strong professional portfolio through Wesam. Companies take my Skills Passport seriously — it opens many doors.',
      rating: 5,
      initials: 'NS',
    },
  ];

  const companyLogos = [
    { name: 'TechVision', initials: 'TV', color: '#3B82F6' },
    { name: 'Green Energy KSA', initials: 'GE', color: '#10B981' },
    { name: 'FinTech Arabia', initials: 'FA', color: '#F59E0B' },
    { name: 'Creative Studios', initials: 'CS', color: '#8B5CF6' },
    { name: 'Riyadh Digital', initials: 'RD', color: '#EF4444' },
    { name: 'Nova Systems', initials: 'NS', color: '#06B6D4' },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <Navbar variant="landing" />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="position-relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #F8FAFF 0%, #ffffff 50%, #F0FDF4 100%)', paddingTop: '5rem', paddingBottom: '4rem' }}>
        {/* Blobs */}
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ pointerEvents: 'none' }}>
          <div className="position-absolute rounded-circle" style={{ top: '4rem', left: '3rem', width: '20rem', height: '20rem', backgroundColor: 'var(--wesam-blue)', opacity: 0.06, filter: 'blur(70px)' }} />
          <div className="position-absolute rounded-circle" style={{ bottom: '2rem', right: '3rem', width: '24rem', height: '24rem', backgroundColor: 'var(--wesam-green)', opacity: 0.06, filter: 'blur(70px)' }} />
        </div>

        <div className="container position-relative text-center" style={{ maxWidth: '860px' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            {/* Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1, type: 'spring', stiffness: 220 }}
              className="d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill mb-4"
              style={{ background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', color: 'white', fontSize: '0.85rem', fontWeight: 500 }}>
              <Globe2 style={{ width: '15px', height: '15px' }} />
              {ar ? 'منصة التدريب المصغر الأولى في المملكة' : "Saudi Arabia's First Micro-Internship Platform"}
            </motion.div>

            {/* Headline */}
            <h1 className="fw-bold mb-4" style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', lineHeight: 1.15,
              background: 'linear-gradient(135deg, var(--wesam-blue) 0%, #1D4ED8 50%, var(--wesam-green) 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              {ar ? 'اربط موهبتك بالفرص الحقيقية' : 'Connect Students With Real Opportunities'}
            </h1>

            <p className="mb-5 mx-auto" style={{ color: 'var(--muted-foreground)', maxWidth: '680px', lineHeight: 1.75, fontSize: '1.1rem' }}>
              {ar
                ? 'وسام يجمع طلاب الجامعات السعودية مع الشركات في مشاريع قصيرة المدى — احصل على خبرة حقيقية وادخل سوق العمل بثقة.'
                : 'Wesam connects Saudi university students with companies through short-term projects — gain real experience and enter the job market with confidence.'}
            </p>

            {/* CTAs */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="d-flex align-items-center justify-content-center gap-3 flex-wrap mb-5">
              <Link to="/auth/student" className="text-decoration-none">
                <button className="btn btn-lg px-5 fw-semibold text-white d-flex align-items-center gap-2 shadow-sm"
                  style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)', borderRadius: '0.75rem' }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1D4ED8')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--wesam-blue)')}>
                  <Briefcase style={{ width: '18px', height: '18px' }} />
                  {ar ? 'ابدأ كطالب' : 'Start as Student'}
                </button>
              </Link>
              <Link to="/auth/company" className="text-decoration-none">
                <button className="btn btn-lg px-5 fw-semibold d-flex align-items-center gap-2"
                  style={{ backgroundColor: 'white', color: 'var(--wesam-green)', border: '2px solid var(--wesam-green)', borderRadius: '0.75rem' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = '#F0FDF4'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = 'white'; }}>
                  <Users style={{ width: '18px', height: '18px' }} />
                  {ar ? 'انضم كشركة' : 'Join as Company'}
                </button>
              </Link>
            </motion.div>

            {/* Trust signals */}
            <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
              <ShieldCheck style={{ width: '14px', height: '14px', color: 'var(--wesam-green)', marginBottom: '2px' }} />
              {' '}{ar ? 'مجاني للتسجيل · آمن · موثوق' : 'Free to register · Secure · Trusted by 150+ companies'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F8FAFF', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container py-4" style={{ maxWidth: '900px' }}>
          <div className="row g-0">
            {stats.map((stat, i) => (
              <div key={i} className="col-6 col-md-3 text-center py-3" style={{ borderRight: i < 3 ? '1px solid var(--border)' : 'none' }}>
                <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <div className="fw-bold mb-1" style={{ fontSize: '1.9rem', color: 'var(--wesam-blue)' }}>{stat.value}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>{stat.label}</div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Company Logos ──────────────────────────────────────────────────── */}
      <section className="py-4" style={{ backgroundColor: 'white' }}>
        <div className="container text-center" style={{ maxWidth: '900px' }}>
          <p className="small fw-medium mb-3" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.75rem' }}>
            {ar ? 'شركاؤنا من الشركات' : 'Trusted by leading companies'}
          </p>
          <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
            {companyLogos.map(c => (
              <div key={c.name}
                className="d-flex align-items-center gap-2 px-3 py-2 rounded-pill border"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                  style={{ width: '26px', height: '26px', backgroundColor: c.color, fontSize: '0.6rem' }}>
                  {c.initials}
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)' }}>{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Wesam ─────────────────────────────────────────────────────── */}
      <section className="py-5" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-5">
            <h2 className="fw-bold mb-2" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: 'var(--foreground)' }}>
              {ar ? 'لماذا وسام؟' : 'Why Wesam?'}
            </h2>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '1rem' }}>
              {ar ? 'نجمع بين الطلاب والفرص بطريقة احترافية وفريدة' : 'Connecting students with opportunities in a professional and unique way'}
            </p>
          </motion.div>

          <div className="row g-4">
            {features.map((feature, i) => (
              <div key={i} className="col-md-4">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                  className="card border-0 shadow-sm h-100 p-4"
                  style={{ borderRadius: '1rem', transition: 'box-shadow 0.2s, transform 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = ''; (e.currentTarget as HTMLElement).style.transform = ''; }}>
                  <div className="rounded-3 d-flex align-items-center justify-content-center text-white mb-4"
                    style={{ width: '56px', height: '56px', background: feature.gradient }}>
                    {feature.icon}
                  </div>
                  <h3 className="h5 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{feature.title}</h3>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.65, fontSize: '0.9rem' }}>{feature.description}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works – dual flow ───────────────────────────────────────── */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-5">
            <h2 className="fw-bold mb-2" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: 'var(--foreground)' }}>
              {ar ? 'كيف يعمل وسام؟' : 'How Wesam Works'}
            </h2>
            <p style={{ color: 'var(--muted-foreground)' }}>
              {ar ? 'خطوات بسيطة للطلاب والشركات على حد سواء' : 'Simple steps for both students and companies'}
            </p>
          </motion.div>

          <div className="row g-5">
            {/* For Students */}
            <div className="col-lg-6">
              <div className="d-flex align-items-center gap-2 mb-4">
                <div className="rounded d-flex align-items-center justify-content-center"
                  style={{ width: '36px', height: '36px', backgroundColor: '#EFF6FF' }}>
                  <Briefcase style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)' }} />
                </div>
                <h3 className="h5 fw-bold mb-0" style={{ color: 'var(--wesam-blue)' }}>
                  {ar ? 'للطلاب' : 'For Students'}
                </h3>
              </div>
              <div className="d-flex flex-column gap-3">
                {studentSteps.map((step, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="d-flex align-items-center gap-3 p-3 rounded-3 border"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                    <div className="d-flex align-items-center justify-content-center rounded-circle fw-bold text-white flex-shrink-0"
                      style={{ width: '32px', height: '32px', backgroundColor: 'var(--wesam-blue)', fontSize: '0.8rem' }}>
                      {i + 1}
                    </div>
                    <span style={{ color: 'var(--foreground)', fontWeight: 500, fontSize: '0.9rem' }}>{step.label}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4">
                <Link to="/auth/student" className="text-decoration-none d-inline-flex align-items-center gap-2 fw-semibold"
                  style={{ color: 'var(--wesam-blue)', fontSize: '0.9rem' }}>
                  {ar ? 'ابدأ كطالب' : 'Get started as a student'}
                  <ArrowRight style={{ width: '16px', height: '16px' }} />
                </Link>
              </div>
            </div>

            {/* For Companies */}
            <div className="col-lg-6">
              <div className="d-flex align-items-center gap-2 mb-4">
                <div className="rounded d-flex align-items-center justify-content-center"
                  style={{ width: '36px', height: '36px', backgroundColor: '#ECFDF5' }}>
                  <Users style={{ width: '18px', height: '18px', color: 'var(--wesam-green)' }} />
                </div>
                <h3 className="h5 fw-bold mb-0" style={{ color: 'var(--wesam-green)' }}>
                  {ar ? 'للشركات' : 'For Companies'}
                </h3>
              </div>
              <div className="d-flex flex-column gap-3">
                {companySteps.map((step, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="d-flex align-items-center gap-3 p-3 rounded-3 border"
                    style={{ borderColor: 'var(--border)', backgroundColor: '#F9FFF9' }}>
                    <div className="d-flex align-items-center justify-content-center rounded-circle fw-bold text-white flex-shrink-0"
                      style={{ width: '32px', height: '32px', backgroundColor: 'var(--wesam-green)', fontSize: '0.8rem' }}>
                      {i + 1}
                    </div>
                    <span style={{ color: 'var(--foreground)', fontWeight: 500, fontSize: '0.9rem' }}>{step.label}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4">
                <Link to="/auth/company" className="text-decoration-none d-inline-flex align-items-center gap-2 fw-semibold"
                  style={{ color: 'var(--wesam-green)', fontSize: '0.9rem' }}>
                  {ar ? 'انضم كشركة' : 'Get started as a company'}
                  <ArrowRight style={{ width: '16px', height: '16px' }} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────────── */}
      <section className="py-5" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-5">
            <h2 className="fw-bold mb-2" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: 'var(--foreground)' }}>
              {ar ? 'قالوا عن وسام' : 'What People Say'}
            </h2>
          </motion.div>

          <div className="row g-4">
            {testimonials.map((t, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                  className="card border-0 shadow-sm h-100 p-4" style={{ borderRadius: '1rem' }}>
                  {/* Stars */}
                  <div className="d-flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} style={{ width: '14px', height: '14px', fill: '#F59E0B', color: '#F59E0B' }} />
                    ))}
                  </div>
                  <p className="mb-4" style={{ color: 'var(--foreground)', lineHeight: 1.7, fontSize: '0.9rem', fontStyle: 'italic' }}>
                    "{t.quote}"
                  </p>
                  <div className="d-flex align-items-center gap-3 mt-auto">
                    <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                      style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', fontSize: '0.85rem' }}>
                      {t.initials}
                    </div>
                    <div>
                      <div className="fw-semibold" style={{ fontSize: '0.85rem', color: 'var(--foreground)' }}>{t.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Value props for companies ──────────────────────────────────────── */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
                  style={{ backgroundColor: '#ECFDF5', color: 'var(--wesam-green)', fontSize: '0.8rem', fontWeight: 600 }}>
                  <Users style={{ width: '13px', height: '13px' }} />
                  {ar ? 'للشركات' : 'For Companies'}
                </div>
                <h2 className="fw-bold mb-3" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', color: 'var(--foreground)' }}>
                  {ar ? 'اعثر على المواهب المناسبة بسرعة وفعالية' : 'Find the right talent quickly and effectively'}
                </h2>
                <p style={{ color: 'var(--muted-foreground)', lineHeight: 1.75, fontSize: '0.95rem' }}>
                  {ar
                    ? 'وصول مباشر لأكثر من 500 طالب موهوب من أفضل الجامعات السعودية. انشر مهمتك وتلقّ الطلبات خلال ساعات.'
                    : 'Direct access to 500+ talented students from top Saudi universities. Post your task and receive applications within hours.'}
                </p>
                <div className="d-flex flex-column gap-2 mt-4">
                  {[
                    { icon: <Clock style={{ width: '15px', height: '15px' }} />, text: ar ? 'لا اشتراكات — ادفع مقابل العمل فقط' : 'No subscriptions — pay for work only' },
                    { icon: <ShieldCheck style={{ width: '15px', height: '15px' }} />, text: ar ? 'ملفات طلاب موثقة ومُرتبة حسب المهارات' : 'Verified student profiles sorted by skills' },
                    { icon: <Star style={{ width: '15px', height: '15px' }} />, text: ar ? 'نظام تقييم وإشراف شفاف' : 'Transparent rating and oversight system' },
                  ].map((item, i) => (
                    <div key={i} className="d-flex align-items-center gap-2" style={{ color: 'var(--foreground)', fontSize: '0.88rem' }}>
                      <div style={{ color: 'var(--wesam-green)', flexShrink: 0 }}>{item.icon}</div>
                      {item.text}
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Link to="/auth/company" className="text-decoration-none">
                    <button className="btn fw-semibold d-inline-flex align-items-center gap-2"
                      style={{ backgroundColor: 'var(--wesam-green)', borderColor: 'var(--wesam-green)', color: 'white', borderRadius: '0.65rem', padding: '0.65rem 1.5rem' }}
                      onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#047857')}
                      onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--wesam-green)')}>
                      {ar ? 'انشر مهمتك الآن' : 'Post Your First Task'}
                      <ArrowRight style={{ width: '16px', height: '16px' }} />
                    </button>
                  </Link>
                </div>
              </motion.div>
            </div>

            <div className="col-lg-7">
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="card border shadow-sm p-4" style={{ borderColor: 'var(--border)', borderRadius: '1.25rem' }}>
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <span className="fw-semibold" style={{ color: 'var(--foreground)', fontSize: '0.95rem' }}>
                    {ar ? 'دليل الطلاب' : 'Student Directory'}
                  </span>
                  <span className="badge rounded-pill" style={{ backgroundColor: '#ECFDF5', color: 'var(--wesam-green)', fontSize: '0.7rem' }}>
                    {ar ? '127 متاح' : '127 Available'}
                  </span>
                </div>
                {[
                  { initials: 'AK', name: ar ? 'أحمد الكعبي' : 'Ahmed Al-Kaabi', skill: ar ? 'تطوير React' : 'React Development', rating: 4.9, tasks: 12 },
                  { initials: 'LM', name: ar ? 'لينا المنصور' : 'Lina Al-Mansour', skill: ar ? 'تصميم UI/UX' : 'UI/UX Design', rating: 4.8, tasks: 8 },
                  { initials: 'FA', name: ar ? 'فيصل العتيبي' : 'Faisal Al-Otaibi', skill: ar ? 'تحليل البيانات' : 'Data Analysis', rating: 4.7, tasks: 15 },
                ].map((student, i) => (
                  <div key={i} className="d-flex align-items-center gap-3 py-2" style={{ borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                    <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                      style={{ width: '38px', height: '38px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', fontSize: '0.8rem' }}>
                      {student.initials}
                    </div>
                    <div className="flex-fill">
                      <div className="fw-semibold" style={{ fontSize: '0.85rem', color: 'var(--foreground)' }}>{student.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{student.skill}</div>
                    </div>
                    <div className="text-end">
                      <div className="fw-semibold" style={{ fontSize: '0.8rem', color: 'var(--foreground)' }}>
                        <Star style={{ width: '12px', height: '12px', fill: '#F59E0B', color: '#F59E0B' }} /> {student.rating}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>{student.tasks} {ar ? 'مهمة' : 'tasks'}</div>
                    </div>
                  </div>
                ))}
                <div className="mt-3 text-center">
                  <Link to="/auth/company" className="text-decoration-none d-inline-flex align-items-center gap-1 fw-medium"
                    style={{ color: 'var(--wesam-blue)', fontSize: '0.8rem' }}>
                    {ar ? 'عرض جميع الطلاب' : 'View all students'}
                    <ArrowRight style={{ width: '13px', height: '13px' }} />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────────────── */}
      <section className="py-5" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="text-center text-white p-5"
            style={{ background: 'linear-gradient(135deg, var(--wesam-blue) 0%, #1D4ED8 50%, var(--wesam-green) 100%)', borderRadius: '1.5rem' }}>
            <Award style={{ width: '56px', height: '56px', margin: '0 auto 1.25rem', opacity: 0.9 }} />
            <h2 className="fw-bold mb-3" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
              {ar ? 'ابدأ رحلتك مع وسام اليوم' : 'Start Your Wesam Journey Today'}
            </h2>
            <p className="mb-4" style={{ opacity: 0.88, maxWidth: '560px', margin: '0 auto 1.5rem', lineHeight: 1.7 }}>
              {ar
                ? 'انضم إلى مئات الطلاب والشركات الذين يبنون المستقبل معاً على منصة وسام'
                : 'Join hundreds of students and companies building the future together on Wesam'}
            </p>
            <div className="d-flex align-items-center justify-content-center gap-3 flex-wrap">
              <Link to="/auth/student" className="text-decoration-none">
                <button className="btn btn-lg px-5 fw-semibold"
                  style={{ backgroundColor: 'white', color: 'var(--wesam-blue)', borderRadius: '0.65rem' }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F1F5F9')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'white')}>
                  {ar ? 'طالب — ابدأ الآن' : 'Student — Get Started'}
                </button>
              </Link>
              <Link to="/auth/company" className="text-decoration-none">
                <button className="btn btn-lg px-5 fw-semibold"
                  style={{ backgroundColor: 'transparent', color: 'white', border: '2px solid rgba(255,255,255,0.6)', borderRadius: '0.65rem' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'white')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)')}>
                  {ar ? 'شركة — انشر مهمة' : 'Company — Post a Task'}
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
