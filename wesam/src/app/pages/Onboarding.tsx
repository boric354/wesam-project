/**
 * MVC MAPPING - Onboarding Page
 * Route: /onboarding (GET/POST)
 * Controller: OnboardingController@show, OnboardingController@complete
 * Model: Student/Company profile update
 * View: Onboarding.tsx — Multi-step wizard
 */

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, ArrowRight, ArrowLeft, User, Briefcase, Award, Globe, ChevronRight } from 'lucide-react';

const SKILLS_LIST = ['React', 'TypeScript', 'JavaScript', 'Python', 'Node.js', 'Figma', 'UI/UX Design', 'Mobile Design', 'Data Analysis', 'Machine Learning', 'SQL', 'PostgreSQL', 'SEO', 'Content Writing', 'Social Media', 'Market Research', 'Branding', 'Graphic Design', 'Canva', 'Adobe XD', 'Excel', 'Power BI', 'API Testing', 'Postman', 'React Native'];

const UNIVERSITIES = ['King Saud University', 'KFUPM', 'Princess Nourah University', 'KAUST', 'King Abdulaziz University', 'Prince Sultan University', 'University of Jeddah', 'Other'];

const INDUSTRIES = ['Technology', 'Design & Creative', 'Finance', 'Healthcare', 'Education', 'Retail & E-commerce', 'Consulting', 'Marketing', 'Engineering', 'Other'];

interface StudentData {
  university: string;
  major: string;
  year: string;
  bio: string;
  portfolio: string;
  skills: string[];
}

interface CompanyData {
  industry: string;
  size: string;
  website: string;
  description: string;
  location: string;
}

export default function Onboarding() {
  const { language } = useLanguage();
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const ar = language === 'ar';

  const isStudent = role === 'student';
  const totalSteps = isStudent ? 3 : 2;

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const [studentData, setStudentData] = useState<StudentData>({ university: '', major: '', year: '', bio: '', portfolio: '', skills: [] });
  const [companyData, setCompanyData] = useState<CompanyData>({ industry: '', size: '', website: '', description: '', location: '' });

  const pct = Math.round((step / totalSteps) * 100);

  const toggleSkill = (skill: string) => {
    setStudentData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter(s => s !== skill) : prev.skills.length < 10 ? [...prev.skills, skill] : prev.skills,
    }));
  };

  const canProceed = () => {
    if (isStudent) {
      if (step === 1) return studentData.university && studentData.major && studentData.year;
      if (step === 2) return studentData.skills.length >= 2;
      return true;
    } else {
      if (step === 1) return companyData.industry && companyData.description.length >= 20;
      return true;
    }
  };

  const handleNext = async () => {
    if (step < totalSteps) { setStep(s => s + 1); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setCompleted(true);
  };

  const handleFinish = () => navigate(isStudent ? '/student' : '/company');

  const STEP_ICONS = isStudent
    ? [<User style={{ width: '20px', height: '20px' }} />, <Award style={{ width: '20px', height: '20px' }} />, <Globe style={{ width: '20px', height: '20px' }} />]
    : [<Briefcase style={{ width: '20px', height: '20px' }} />, <Globe style={{ width: '20px', height: '20px' }} />];

  const STEP_LABELS = isStudent
    ? [{ en: 'Profile', ar: 'الملف الشخصي' }, { en: 'Skills', ar: 'المهارات' }, { en: 'Portfolio', ar: 'المحفظة' }]
    : [{ en: 'Company', ar: 'الشركة' }, { en: 'Get Started', ar: 'ابدأ' }];

  if (completed) {
    return (
      <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center p-4" style={{ maxWidth: '480px' }}>
          <div className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-4"
            style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, var(--wesam-green), #059669)', boxShadow: '0 0 0 16px rgba(16,185,129,0.15)' }}>
            <CheckCircle style={{ width: '40px', height: '40px', color: 'white' }} />
          </div>
          <h1 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
            {ar ? 'مرحباً بك في وسام!' : 'Welcome to Wesam!'}
          </h1>
          <p className="mb-4" style={{ color: 'var(--muted-foreground)', lineHeight: 1.7 }}>
            {ar
              ? isStudent ? 'تم إعداد ملفك الشخصي بنجاح. ابدأ الآن بالتقدم على المهام وابنِ جواز مهاراتك الرقمي.' : 'تم إعداد حساب شركتك. ابدأ بنشر مهامك والعثور على أفضل المواهب.'
              : isStudent ? 'Your profile is all set. Start applying to tasks and build your digital skills passport.' : 'Your company account is set up. Start posting tasks and finding top talent.'}
          </p>
          <div className="row g-3 mb-4">
            {(isStudent ? [
              { icon: '🎯', label: { en: 'Browse Tasks', ar: 'تصفح المهام' }, desc: { en: 'Find work that matches your skills', ar: 'جد عملاً يناسب مهاراتك' } },
              { icon: '🏅', label: { en: 'Earn Badges', ar: 'احصل على شارات' }, desc: { en: 'Build your verified skill passport', ar: 'ابنِ جواز مهاراتك الموثق' } },
            ] : [
              { icon: '📋', label: { en: 'Post a Task', ar: 'انشر مهمة' }, desc: { en: 'Describe what you need done', ar: 'اصف ما تحتاجه' } },
              { icon: '🔍', label: { en: 'Browse Talent', ar: 'استعرض المواهب' }, desc: { en: 'Find the right student', ar: 'جد الطالب المناسب' } },
            ]).map((item, i) => (
              <div key={i} className="col-6">
                <div className="p-3 rounded text-center" style={{ backgroundColor: 'white', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{item.icon}</div>
                  <div className="fw-semibold small mb-1" style={{ color: 'var(--foreground)' }}>{ar ? item.label.ar : item.label.en}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>{ar ? item.desc.ar : item.desc.en}</div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={handleFinish} className="btn btn-lg w-100 fw-bold d-flex align-items-center justify-content-center gap-2"
            style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem' }}>
            {ar ? 'ابدأ الآن' : "Let's Go"}
            <ChevronRight style={{ width: '18px', height: '18px' }} />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" />

      <div className="container py-5" style={{ maxWidth: '680px' }}>
        {/* Progress */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h2 className="h5 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>
              {ar ? 'إعداد حسابك' : 'Set Up Your Account'}
            </h2>
            <span className="small" style={{ color: 'var(--muted-foreground)' }}>
              {step}/{totalSteps}
            </span>
          </div>

          {/* Step Indicators */}
          <div className="d-flex align-items-center gap-0 mb-4">
            {Array.from({ length: totalSteps }, (_, i) => (
              <div key={i} className="d-flex align-items-center flex-fill">
                <div className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                  style={{
                    width: '36px', height: '36px',
                    backgroundColor: i + 1 < step ? 'var(--wesam-green)' : i + 1 === step ? 'var(--wesam-blue)' : 'var(--border)',
                    color: (i + 1 <= step) ? 'white' : 'var(--muted-foreground)',
                    transition: 'all 0.3s',
                  }}>
                  {i + 1 < step ? <CheckCircle style={{ width: '18px', height: '18px' }} /> : STEP_ICONS[i]}
                </div>
                {i < totalSteps - 1 && (
                  <div className="flex-fill mx-2" style={{ height: '2px', backgroundColor: i + 1 < step ? 'var(--wesam-green)' : 'var(--border)', transition: 'background-color 0.3s' }} />
                )}
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="rounded-pill" style={{ height: '4px', backgroundColor: 'var(--border)' }}>
            <div className="rounded-pill h-100" style={{ width: `${pct}%`, background: 'linear-gradient(90deg, var(--wesam-blue), var(--wesam-green))', transition: 'width 0.5s ease' }} />
          </div>
        </motion.div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="card border shadow-sm p-4 p-md-5" style={{ borderColor: 'var(--border)', borderRadius: '1.25rem' }}>

            {/* ── Student Steps ─────────────────────────────── */}
            {isStudent && step === 1 && (
              <>
                <h3 className="h5 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{ar ? 'معلوماتك الأكاديمية' : 'Your Academic Info'}</h3>
                <p className="small mb-4" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'تساعد الشركات في معرفتك بشكل أفضل' : 'Helps companies know you better'}</p>

                <div className="mb-3">
                  <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'الجامعة *' : 'University *'}</label>
                  <select className="form-select" value={studentData.university} onChange={e => setStudentData(p => ({ ...p, university: e.target.value }))} style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }}>
                    <option value="">{ar ? 'اختر جامعتك' : 'Select your university'}</option>
                    {UNIVERSITIES.map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
                <div className="row g-3 mb-3">
                  <div className="col-8">
                    <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'التخصص *' : 'Major *'}</label>
                    <input type="text" className="form-control" value={studentData.major} onChange={e => setStudentData(p => ({ ...p, major: e.target.value }))} placeholder={ar ? 'مثال: علوم الحاسب' : 'e.g. Computer Science'} style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }} />
                  </div>
                  <div className="col-4">
                    <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'السنة *' : 'Year *'}</label>
                    <select className="form-select" value={studentData.year} onChange={e => setStudentData(p => ({ ...p, year: e.target.value }))} style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }}>
                      <option value=""></option>
                      {['1', '2', '3', '4', '5', ar ? 'خريج' : 'Graduate'].map(y => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'نبذة مختصرة' : 'Short Bio'}</label>
                  <textarea className="form-control" rows={3} value={studentData.bio} onChange={e => setStudentData(p => ({ ...p, bio: e.target.value }))} placeholder={ar ? 'اكتب نبذة قصيرة عن نفسك وخبراتك...' : 'Write a short note about yourself and your experience...'} style={{ borderColor: 'var(--border)', borderRadius: '0.75rem', resize: 'none' }} />
                </div>
              </>
            )}

            {isStudent && step === 2 && (
              <>
                <h3 className="h5 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{ar ? 'اختر مهاراتك' : 'Select Your Skills'}</h3>
                <p className="small mb-4" style={{ color: 'var(--muted-foreground)' }}>
                  {ar ? `اختر حتى 10 مهارات (${studentData.skills.length}/10 مختارة)` : `Choose up to 10 skills (${studentData.skills.length}/10 selected)`}
                </p>
                <div className="d-flex flex-wrap gap-2">
                  {SKILLS_LIST.map(skill => {
                    const selected = studentData.skills.includes(skill);
                    const disabled = !selected && studentData.skills.length >= 10;
                    return (
                      <button key={skill} onClick={() => !disabled && toggleSkill(skill)}
                        className="btn btn-sm"
                        style={{
                          borderRadius: '2rem', border: `1.5px solid ${selected ? 'var(--wesam-blue)' : 'var(--border)'}`,
                          backgroundColor: selected ? 'var(--wesam-blue)' : 'transparent',
                          color: selected ? 'white' : disabled ? 'var(--border)' : 'var(--foreground)',
                          transition: 'all 0.15s', opacity: disabled ? 0.4 : 1,
                        }}>
                        {skill}
                        {selected && <CheckCircle style={{ width: '12px', height: '12px', marginLeft: '4px' }} />}
                      </button>
                    );
                  })}
                </div>
                {studentData.skills.length < 2 && (
                  <p className="small mt-3" style={{ color: '#D97706' }}>{ar ? 'يرجى اختيار مهارتين على الأقل' : 'Please select at least 2 skills'}</p>
                )}
              </>
            )}

            {isStudent && step === 3 && (
              <>
                <h3 className="h5 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{ar ? 'محفظة أعمالك' : 'Your Portfolio'}</h3>
                <p className="small mb-4" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'اختياري — شارك رابط أعمالك السابقة' : 'Optional — share a link to your previous work'}</p>
                <div className="mb-4">
                  <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'رابط المحفظة' : 'Portfolio Link'}</label>
                  <input type="url" className="form-control" value={studentData.portfolio} onChange={e => setStudentData(p => ({ ...p, portfolio: e.target.value }))} placeholder="github.com/yourname or behance.net/yourname" style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }} />
                </div>
                <div className="p-4 rounded text-center" style={{ backgroundColor: '#F0FDF4', border: '2px dashed #BBF7D0' }}>
                  <Award style={{ width: '32px', height: '32px', color: 'var(--wesam-green)', marginBottom: '8px' }} />
                  <p className="fw-semibold mb-1" style={{ color: 'var(--foreground)' }}>{ar ? 'جاهز لبناء جواز مهاراتك!' : "Ready to build your Skills Passport!"}</p>
                  <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'كل مهمة تُكملها تُضيف مهارة موثقة لجوازك الرقمي' : 'Every task you complete adds a verified skill to your digital passport'}</p>
                </div>
              </>
            )}

            {/* ── Company Steps ─────────────────────────────── */}
            {!isStudent && step === 1 && (
              <>
                <h3 className="h5 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{ar ? 'معلومات شركتك' : 'Company Information'}</h3>
                <p className="small mb-4" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'يظهر هذا في ملفك العام للطلاب' : 'This appears on your public profile for students'}</p>

                <div className="row g-3 mb-3">
                  <div className="col-6">
                    <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'القطاع *' : 'Industry *'}</label>
                    <select className="form-select" value={companyData.industry} onChange={e => setCompanyData(p => ({ ...p, industry: e.target.value }))} style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }}>
                      <option value="">{ar ? 'اختر القطاع' : 'Select industry'}</option>
                      {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'حجم الشركة' : 'Company Size'}</label>
                    <select className="form-select" value={companyData.size} onChange={e => setCompanyData(p => ({ ...p, size: e.target.value }))} style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }}>
                      <option value=""></option>
                      {['1–10', '11–50', '51–200', '200+'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'الموقع' : 'Location'}</label>
                  <input type="text" className="form-control" value={companyData.location} onChange={e => setCompanyData(p => ({ ...p, location: e.target.value }))} placeholder={ar ? 'مثال: الرياض، المملكة العربية السعودية' : 'e.g. Riyadh, Saudi Arabia'} style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }} />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'الموقع الإلكتروني' : 'Website'}</label>
                  <input type="url" className="form-control" value={companyData.website} onChange={e => setCompanyData(p => ({ ...p, website: e.target.value }))} placeholder="https://yourcompany.com" style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }} />
                </div>
                <div>
                  <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>{ar ? 'نبذة عن الشركة *' : 'Company Description *'}</label>
                  <textarea className="form-control" rows={3} value={companyData.description} onChange={e => setCompanyData(p => ({ ...p, description: e.target.value }))} placeholder={ar ? 'اشرح ما تقوم به شركتك وما تبحث عنه...' : 'Explain what your company does and what you are looking for...'} style={{ borderColor: 'var(--border)', borderRadius: '0.75rem', resize: 'none' }} />
                  <small style={{ color: 'var(--muted-foreground)' }}>{companyData.description.length}/500</small>
                </div>
              </>
            )}

            {!isStudent && step === 2 && (
              <>
                <h3 className="h5 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>{ar ? 'جاهز للبدء!' : "You're All Set!"}</h3>
                <p className="small mb-4" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'حسابك مُعَدّ. هذا ما يمكنك فعله الآن:' : 'Your account is ready. Here is what you can do now:'}</p>
                <div className="d-flex flex-column gap-3">
                  {[
                    { icon: '📋', title: { en: 'Post your first task', ar: 'انشر أول مهمة' }, desc: { en: 'Describe what you need and set a reward', ar: 'اصف ما تحتاجه وحدد الأجر' } },
                    { icon: '🔍', title: { en: 'Browse student talent', ar: 'استعرض مواهب الطلاب' }, desc: { en: 'Search 500+ verified students by skill', ar: 'ابحث في 500+ طالب موثق حسب المهارة' } },
                    { icon: '💳', title: { en: 'Secure payments', ar: 'مدفوعات آمنة' }, desc: { en: 'Funds held in escrow until work is approved', ar: 'تُحتجز الأموال في الضمان حتى الموافقة على العمل' } },
                  ].map((item, i) => (
                    <div key={i} className="d-flex align-items-center gap-3 p-3 rounded" style={{ backgroundColor: 'var(--wesam-bg)', border: '1px solid var(--border)' }}>
                      <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                      <div>
                        <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{ar ? item.title.ar : item.title.en}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>{ar ? item.desc.ar : item.desc.en}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Navigation */}
            <div className="d-flex gap-3 mt-4">
              {step > 1 && (
                <button onClick={() => setStep(s => s - 1)} className="btn btn-outline-secondary"
                  style={{ borderRadius: '0.75rem' }}>
                  <ArrowLeft style={{ width: '16px', height: '16px' }} />
                </button>
              )}
              <button onClick={handleNext} disabled={!canProceed() || loading}
                className="btn flex-fill d-flex align-items-center justify-content-center gap-2"
                style={{ backgroundColor: canProceed() ? 'var(--wesam-blue)' : '#9CA3AF', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}>
                {loading ? <span className="spinner-border spinner-border-sm" /> : null}
                {step < totalSteps
                  ? (ar ? 'التالي' : 'Next')
                  : (ar ? 'إتمام الإعداد' : 'Complete Setup')}
                {!loading && <ArrowRight style={{ width: '16px', height: '16px' }} />}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
