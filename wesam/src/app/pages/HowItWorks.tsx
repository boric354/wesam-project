import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import {
  Search, Send, CheckCircle, Award, Users, Briefcase,
  DollarSign, Star, ArrowRight, Shield, Clock, Zap,
} from 'lucide-react';

export default function HowItWorks() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const studentSteps = [
    {
      icon: <Search style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'سجّل وأنشئ ملفك' : 'Register & Build Profile',
      description: ar ? 'أنشئ حسابك وأضف مهاراتك وأعمالك السابقة لجذب الشركات المناسبة' : 'Create your account, add your skills and past work to attract the right companies',
      color: 'var(--wesam-blue)', bg: '#EFF6FF',
    },
    {
      icon: <Send style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'تصفح وتقدم' : 'Browse & Apply',
      description: ar ? 'استكشف المهام المتاحة وقدّم طلبك مع اقتراح يُبرز قدراتك' : 'Explore available tasks and submit a proposal that highlights your capabilities',
      color: 'var(--wesam-blue)', bg: '#EFF6FF',
    },
    {
      icon: <Briefcase style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'نفّذ المهمة' : 'Complete the Task',
      description: ar ? 'بعد القبول، اعمل على المشروع وسلّم العمل في الوقت المحدد' : 'Once accepted, work on the project and deliver results on time',
      color: 'var(--wesam-blue)', bg: '#EFF6FF',
    },
    {
      icon: <Award style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'احصل على المكافأة والشارة' : 'Get Paid & Earn Badge',
      description: ar ? 'استلم مقابلك المادي واكسب شارة وسام الموثقة التي تُضاف لجوازك المهاري' : 'Receive your payment and earn a verified Wesam badge added to your Skills Passport',
      color: 'var(--wesam-blue)', bg: '#EFF6FF',
    },
  ];

  const companySteps = [
    {
      icon: <Zap style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'انشر مهمتك' : 'Post Your Task',
      description: ar ? 'حدد متطلبات مشروعك والميزانية والجدول الزمني في دقائق معدودة' : 'Define project requirements, budget and timeline in just a few minutes',
      color: 'var(--wesam-green)', bg: '#ECFDF5',
    },
    {
      icon: <Users style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'راجع المتقدمين' : 'Review Applicants',
      description: ar ? 'استعرض ملفات الطلاب الموثقة، تقييماتهم وأعمالهم السابقة' : 'Browse verified student profiles, ratings and past work',
      color: 'var(--wesam-green)', bg: '#ECFDF5',
    },
    {
      icon: <CheckCircle style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'راجع العمل المسلَّم' : 'Review Submitted Work',
      description: ar ? 'راجع العمل المسلّم، قدّم ملاحظاتك أو وافق على النتيجة النهائية' : 'Review submitted work, provide feedback or approve the final result',
      color: 'var(--wesam-green)', bg: '#ECFDF5',
    },
    {
      icon: <DollarSign style={{ width: '26px', height: '26px' }} />,
      title: ar ? 'أطلق الدفع وقيّم' : 'Release Payment & Rate',
      description: ar ? 'أطلق المقابل المادي بأمان وقيّم الطالب لمساعدة مجتمعنا' : 'Securely release payment and rate the student to help our community',
      color: 'var(--wesam-green)', bg: '#ECFDF5',
    },
  ];

  const trustItems = [
    { icon: <Shield style={{ width: '22px', height: '22px' }} />, title: ar ? 'دفع آمن ومضمون' : 'Secure & Guaranteed Payment', desc: ar ? 'الأموال محمية في ضمان حتى الموافقة على العمل' : 'Funds held in escrow until work is approved', color: '#3B82F6' },
    { icon: <Star style={{ width: '22px', height: '22px' }} />, title: ar ? 'طلاب مُقيَّمون ومُتحقق منهم' : 'Rated & Verified Students', desc: ar ? 'ملفات شخصية موثقة مع تاريخ عمل شفاف' : 'Verified profiles with a transparent work history', color: '#F59E0B' },
    { icon: <Clock style={{ width: '22px', height: '22px' }} />, title: ar ? 'التزام بالمواعيد' : 'On-Time Delivery', desc: ar ? 'مواعيد واضحة وإشعارات تلقائية للمتابعة' : 'Clear deadlines with automatic follow-up notifications', color: '#10B981' },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
      <Navbar variant="landing" />

      {/* Hero */}
      <section className="py-5 text-center" style={{ backgroundColor: 'var(--wesam-bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '740px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="fw-bold mb-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--foreground)' }}>
              {ar ? 'كيف يعمل وسام؟' : 'How Wesam Works'}
            </h1>
            <p className="mb-4" style={{ color: 'var(--muted-foreground)', fontSize: '1.05rem', lineHeight: 1.75 }}>
              {ar
                ? 'منصة بسيطة وفعّالة تربط طلاب الجامعات السعودية بالشركات من خلال مشاريع قصيرة المدى'
                : 'A simple, effective platform connecting Saudi university students with companies through short-term projects'}
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Link to="/auth/student" className="text-decoration-none">
                <button className="btn fw-semibold px-4 py-2 text-white d-flex align-items-center gap-2"
                  style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)', borderRadius: '0.65rem' }}>
                  <Briefcase style={{ width: '16px', height: '16px' }} />
                  {ar ? 'ابدأ كطالب' : 'Start as Student'}
                </button>
              </Link>
              <Link to="/auth/company" className="text-decoration-none">
                <button className="btn fw-semibold px-4 py-2 d-flex align-items-center gap-2"
                  style={{ backgroundColor: 'white', color: 'var(--wesam-green)', border: '2px solid var(--wesam-green)', borderRadius: '0.65rem' }}>
                  <Users style={{ width: '16px', height: '16px' }} />
                  {ar ? 'انضم كشركة' : 'Join as Company'}
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* For Students */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-4">
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="rounded d-flex align-items-center justify-content-center"
                style={{ width: '36px', height: '36px', backgroundColor: '#EFF6FF' }}>
                <Briefcase style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)' }} />
              </div>
              <h2 className="h4 fw-bold mb-0" style={{ color: 'var(--wesam-blue)' }}>
                {ar ? 'للطلاب' : 'For Students'}
              </h2>
            </div>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>
              {ar ? 'أربع خطوات بسيطة لبناء مسيرتك المهنية' : 'Four simple steps to build your professional career'}
            </p>
          </motion.div>

          <div className="row g-4">
            {studentSteps.map((step, i) => (
              <div key={i} className="col-sm-6 col-lg-3">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="card border shadow-sm h-100 position-relative"
                  style={{ borderColor: 'var(--border)', borderRadius: '1rem', padding: '1.5rem', transition: 'box-shadow 0.2s, transform 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}>
                  {/* Step number */}
                  <div className="position-absolute d-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
                    style={{ top: '-14px', left: '20px', width: '28px', height: '28px', backgroundColor: step.color, fontSize: '0.75rem' }}>
                    {i + 1}
                  </div>
                  {/* Arrow connector */}
                  {i < studentSteps.length - 1 && (
                    <div className="position-absolute d-none d-lg-flex align-items-center justify-content-center"
                      style={{ right: '-18px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                      <ArrowRight style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                    </div>
                  )}
                  <div className="rounded-3 d-flex align-items-center justify-content-center mb-3 mt-2"
                    style={{ width: '52px', height: '52px', backgroundColor: step.bg, color: step.color }}>
                    {step.icon}
                  </div>
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{step.title}</h3>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)', fontSize: '0.85rem', lineHeight: 1.6 }}>{step.description}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Companies */}
      <section className="py-5" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-4">
            <div className="d-flex align-items-center gap-2 mb-2">
              <div className="rounded d-flex align-items-center justify-content-center"
                style={{ width: '36px', height: '36px', backgroundColor: '#ECFDF5' }}>
                <Users style={{ width: '18px', height: '18px', color: 'var(--wesam-green)' }} />
              </div>
              <h2 className="h4 fw-bold mb-0" style={{ color: 'var(--wesam-green)' }}>
                {ar ? 'للشركات' : 'For Companies'}
              </h2>
            </div>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>
              {ar ? 'انشر مهمتك وابدأ خلال ساعات' : 'Post your task and get started within hours'}
            </p>
          </motion.div>

          <div className="row g-4">
            {companySteps.map((step, i) => (
              <div key={i} className="col-sm-6 col-lg-3">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="card border-0 shadow-sm h-100 position-relative"
                  style={{ borderRadius: '1rem', padding: '1.5rem', backgroundColor: 'white', transition: 'box-shadow 0.2s, transform 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}>
                  <div className="position-absolute d-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
                    style={{ top: '-14px', left: '20px', width: '28px', height: '28px', backgroundColor: step.color, fontSize: '0.75rem' }}>
                    {i + 1}
                  </div>
                  {i < companySteps.length - 1 && (
                    <div className="position-absolute d-none d-lg-flex align-items-center justify-content-center"
                      style={{ right: '-18px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
                      <ArrowRight style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />
                    </div>
                  )}
                  <div className="rounded-3 d-flex align-items-center justify-content-center mb-3 mt-2"
                    style={{ width: '52px', height: '52px', backgroundColor: step.bg, color: step.color }}>
                    {step.icon}
                  </div>
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{step.title}</h3>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)', fontSize: '0.85rem', lineHeight: 1.6 }}>{step.description}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-5" style={{ backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-5">
            <h2 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
              {ar ? 'لماذا تثق بوسام؟' : 'Why Trust Wesam?'}
            </h2>
          </motion.div>
          <div className="row g-4">
            {trustItems.map((item, i) => (
              <div key={i} className="col-md-4">
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                  className="d-flex flex-column align-items-center text-center p-4 rounded-3 border"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)' }}>
                  <div className="rounded-circle d-flex align-items-center justify-content-center mb-3"
                    style={{ width: '52px', height: '52px', backgroundColor: `${item.color}15`, color: item.color }}>
                    {item.icon}
                  </div>
                  <h4 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>{item.title}</h4>
                  <p className="mb-0" style={{ color: 'var(--muted-foreground)', fontSize: '0.85rem', lineHeight: 1.65 }}>{item.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5" style={{ backgroundColor: 'var(--wesam-bg)', borderTop: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '640px' }}>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <h2 className="h3 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
              {ar ? 'جاهز للبدء؟' : 'Ready to Get Started?'}
            </h2>
            <p className="mb-4" style={{ color: 'var(--muted-foreground)' }}>
              {ar ? 'التسجيل مجاني ويستغرق دقيقتين فقط' : 'Registration is free and takes just two minutes'}
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Link to="/auth/student" className="text-decoration-none">
                <button className="btn fw-semibold px-5 py-2 text-white"
                  style={{ backgroundColor: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue)', borderRadius: '0.65rem' }}>
                  {ar ? 'سجّل كطالب' : 'Register as Student'}
                </button>
              </Link>
              <Link to="/auth/company" className="text-decoration-none">
                <button className="btn fw-semibold px-5 py-2"
                  style={{ backgroundColor: 'white', color: 'var(--wesam-green)', border: '2px solid var(--wesam-green)', borderRadius: '0.65rem' }}>
                  {ar ? 'سجّل كشركة' : 'Register as Company'}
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
