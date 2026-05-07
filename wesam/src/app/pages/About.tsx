import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Award, Target, Users, TrendingUp, Heart, Globe2, ArrowRight, CheckCircle } from 'lucide-react';

export default function About() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const values = [
    {
      icon: <Award style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'مصداقية' : 'Credibility',
      description: ar ? 'شارات رقمية موثقة تُضاف لملفك الشخصي وتمنح الشركات ثقة حقيقية' : 'Verified digital badges added to your profile give companies real confidence',
      gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)', bg: '#EFF6FF',
    },
    {
      icon: <Target style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'مرونة' : 'Flexibility',
      description: ar ? 'مشاريع قصيرة تناسب جدولك الدراسي — من أيام إلى أسابيع قليلة' : 'Short projects that fit your study schedule — days to just a few weeks',
      gradient: 'linear-gradient(135deg, #10B981, #059669)', bg: '#ECFDF5',
    },
    {
      icon: <TrendingUp style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'نمو حقيقي' : 'Real Growth',
      description: ar ? 'مهارات عملية حقيقية واكتساب خبرة مهنية قبل التخرج' : 'Real practical skills and professional experience before graduation',
      gradient: 'linear-gradient(135deg, #F97316, #EA580C)', bg: '#FFF7ED',
    },
    {
      icon: <Heart style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'مجتمع داعم' : 'Supportive Community',
      description: ar ? 'شبكة من الطلاب والشركات تدعم بعضها وتبني مستقبلاً أفضل معاً' : 'A network of students and companies supporting each other toward a better future',
      gradient: 'linear-gradient(135deg, #EC4899, #DB2777)', bg: '#FDF2F8',
    },
  ];

  const team = [
    { initials: 'KA', name: ar ? 'خالد العمري' : 'Khaled Al-Omari', role: ar ? 'المؤسس والرئيس التنفيذي' : 'Founder & CEO', color: '#3B82F6' },
    { initials: 'SA', name: ar ? 'سارة الأحمدي' : 'Sara Al-Ahmadi', role: ar ? 'مديرة المنتج' : 'Head of Product', color: '#10B981' },
    { initials: 'MA', name: ar ? 'محمد العتيبي' : 'Mohammed Al-Otaibi', role: ar ? 'المدير التقني' : 'CTO', color: '#8B5CF6' },
  ];

  const milestones = [
    { year: '2024', label: ar ? 'تأسيس وسام' : 'Wesam Founded' },
    { year: '2025', label: ar ? '100 شركة شريكة' : '100 Partner Companies' },
    { year: '2025', label: ar ? '500 طالب نشط' : '500 Active Students' },
    { year: '2026', label: ar ? '1,200+ مهمة مكتملة' : '1,200+ Tasks Completed' },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      <Navbar variant="landing" />

      {/* Hero */}
      <section className="py-5 text-center" style={{ background: 'linear-gradient(160deg, #F8FAFF 0%, #ECFDF5 100%)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4"
              style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', fontSize: '0.8rem', fontWeight: 600 }}>
              <Globe2 style={{ width: '13px', height: '13px' }} />
              {ar ? 'قصتنا' : 'Our Story'}
            </div>
            <h1 className="fw-bold mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--foreground)' }}>
              {ar ? 'من نحن' : 'About Wesam'}
            </h1>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '1.05rem', lineHeight: 1.8 }}>
              {ar
                ? 'وسام هي منصة التدريب المصغر الأولى في المملكة العربية السعودية، تربط طلاب الجامعات بالشركات عبر مشاريع قصيرة حقيقية. نؤمن بأن كل طالب يستحق فرصة لبناء خبرة مهنية حقيقية قبل التخرج.'
                : "Wesam is Saudi Arabia's first micro-internship platform, connecting university students with companies through real short-term projects. We believe every student deserves a chance to build real professional experience before graduation."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div className="row g-4">
            <div className="col-md-6">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="h-100 p-4 rounded-3 border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="rounded d-flex align-items-center justify-content-center"
                    style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', flexShrink: 0 }}>
                    <Target style={{ width: '22px', height: '22px', color: 'white' }} />
                  </div>
                  <h2 className="h4 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>{ar ? 'رسالتنا' : 'Our Mission'}</h2>
                </div>
                <p className="mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.8 }}>
                  {ar
                    ? 'تمكين طلاب الجامعات السعودية من بناء مسيرات مهنية ناجحة من خلال ربطهم بفرص عمل حقيقية قصيرة المدى مع شركات رائدة.'
                    : 'Empowering Saudi university students to build successful careers by connecting them with real short-term work opportunities with leading companies.'}
                </p>
              </motion.div>
            </div>
            <div className="col-md-6">
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="h-100 p-4 rounded-3 border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="rounded d-flex align-items-center justify-content-center"
                    style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)', flexShrink: 0 }}>
                    <Globe2 style={{ width: '22px', height: '22px', color: 'white' }} />
                  </div>
                  <h2 className="h4 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>{ar ? 'رؤيتنا' : 'Our Vision'}</h2>
                </div>
                <p className="mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.8 }}>
                  {ar
                    ? 'أن نكون المنصة الأولى في المنطقة التي تجسر الفجوة بين التعليم الأكاديمي وسوق العمل، ونساهم في تحقيق رؤية المملكة 2030.'
                    : "To be the region's leading platform bridging the gap between academic education and the job market, contributing to Saudi Vision 2030."}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-5" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-5">
            <h2 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{ar ? 'قيمنا' : 'Our Values'}</h2>
            <p style={{ color: 'var(--muted-foreground)' }}>{ar ? 'المبادئ التي تحكم كل ما نفعله' : 'The principles that guide everything we do'}</p>
          </motion.div>
          <div className="row g-4">
            {values.map((v, i) => (
              <div key={i} className="col-sm-6 col-lg-3">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="card border-0 shadow-sm h-100 p-4 text-center"
                  style={{ borderRadius: '1rem', transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.09)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}>
                  <div className="rounded-3 d-flex align-items-center justify-content-center text-white mx-auto mb-3"
                    style={{ width: '56px', height: '56px', background: v.gradient }}>
                    {v.icon}
                  </div>
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{v.title}</h3>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)', fontSize: '0.85rem', lineHeight: 1.65 }}>{v.description}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-5">
            <h2 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{ar ? 'مسيرتنا' : 'Our Journey'}</h2>
          </motion.div>
          <div className="row g-3">
            {milestones.map((m, i) => (
              <div key={i} className="col-6 col-md-3">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="text-center p-3 rounded-3 border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                  <div className="fw-bold mb-1" style={{ color: 'var(--wesam-blue)', fontSize: '1.25rem' }}>{m.year}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--foreground)', fontWeight: 500 }}>{m.label}</div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-5" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-5">
            <h2 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{ar ? 'فريقنا' : 'Our Team'}</h2>
            <p style={{ color: 'var(--muted-foreground)' }}>{ar ? 'بناة وسام وراء الكواليس' : 'The builders behind Wesam'}</p>
          </motion.div>
          <div className="row justify-content-center g-4">
            {team.map((member, i) => (
              <div key={i} className="col-sm-4">
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="text-center card border-0 shadow-sm p-4" style={{ borderRadius: '1rem' }}>
                  <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold mx-auto mb-3"
                    style={{ width: '64px', height: '64px', backgroundColor: member.color, fontSize: '1.25rem' }}>
                    {member.initials}
                  </div>
                  <div className="fw-bold" style={{ color: 'var(--foreground)', fontSize: '0.9rem' }}>{member.name}</div>
                  <div style={{ color: 'var(--muted-foreground)', fontSize: '0.78rem' }}>{member.role}</div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact bullets */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="p-5 text-white rounded-3"
            style={{ background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))' }}>
            <div className="row align-items-center g-4">
              <div className="col-md-6">
                <Users style={{ width: '48px', height: '48px', marginBottom: '1rem', opacity: 0.9 }} />
                <h2 className="h3 fw-bold mb-3">{ar ? 'انضم إلى مجتمع وسام' : 'Join the Wesam Community'}</h2>
                <p style={{ opacity: 0.88, lineHeight: 1.75 }}>
                  {ar
                    ? 'كن جزءاً من حركة تغيّر واقع سوق العمل في المملكة وتمكّن الجيل القادم من الشباب السعودي.'
                    : "Be part of a movement changing the Saudi job market and empowering the next generation of Saudi youth."}
                </p>
              </div>
              <div className="col-md-6">
                <div className="d-flex flex-column gap-3">
                  {[
                    ar ? 'التسجيل مجاني تماماً' : 'Completely free to register',
                    ar ? 'ادخل سوق العمل بخبرة حقيقية' : 'Enter the job market with real experience',
                    ar ? 'شبكة علاقات مهنية قوية' : 'Build a strong professional network',
                  ].map((item, i) => (
                    <div key={i} className="d-flex align-items-center gap-3">
                      <CheckCircle style={{ width: '18px', height: '18px', flexShrink: 0, opacity: 0.9 }} />
                      <span style={{ opacity: 0.92, fontSize: '0.95rem' }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="d-flex gap-3 mt-4 flex-wrap">
                  <Link to="/auth/student" className="text-decoration-none">
                    <button className="btn fw-semibold px-4"
                      style={{ backgroundColor: 'white', color: 'var(--wesam-blue)', borderRadius: '0.6rem' }}>
                      {ar ? 'ابدأ كطالب' : 'Start as Student'}
                    </button>
                  </Link>
                  <Link to="/auth/company" className="text-decoration-none">
                    <button className="btn fw-semibold px-4 d-flex align-items-center gap-1"
                      style={{ backgroundColor: 'transparent', color: 'white', border: '2px solid rgba(255,255,255,0.6)', borderRadius: '0.6rem' }}>
                      {ar ? 'انضم كشركة' : 'Join as Company'}
                      <ArrowRight style={{ width: '15px', height: '15px' }} />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
