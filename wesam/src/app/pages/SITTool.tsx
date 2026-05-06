/**
 * MVC MAPPING - SIT Skill Intelligence Tool Page
 * Route: /sit-tool (GET/POST)
 * Controller: SITController@index
 * Model: SkillMapping { input, mappedSkills, jobMatches, passportSkills }
 * View: SITTool.tsx — AI-powered skill mapping from tasks to job-ready units
 */

import { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap, CheckCircle, ArrowRight, Award, Briefcase, Code, Palette,
  Database, BarChart2, PenTool, Globe, RefreshCw, Plus, Info, Star,
} from 'lucide-react';

interface MappedSkill {
  name: string;
  nameAr: string;
  proficiency: number;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  jobUnitCode: string;
  verified: boolean;
  icon: React.ReactNode;
}

interface JobMatch {
  title: string;
  titleAr: string;
  company: string;
  matchPct: number;
  salary: string;
}

const PRESET_TASKS = [
  { id: 1, label: { en: 'React Dashboard (Admin UI)', ar: 'لوحة تحكم React (واجهة إدارية)' }, description: 'Built a full-featured React admin dashboard with TypeScript, charts using Recharts, user management tables, and responsive Bootstrap layout. Integrated REST API for real-time data.' },
  { id: 2, label: { en: 'Mobile App UI Design (Figma)', ar: 'تصميم واجهة تطبيق جوال (Figma)' }, description: 'Designed high-fidelity Figma mockups for an iOS/Android app. Created a design system with color palette, typography, and reusable component library. Delivered 30+ screens.' },
  { id: 3, label: { en: 'Market Research Report', ar: 'تقرير بحث السوق' }, description: 'Conducted comprehensive market research on Saudi fintech landscape. Analyzed 5 competitors, surveyed 200+ users, and delivered 25-page report with data visualization.' },
];

const ANALYSIS_RESULTS: Record<number, { skills: MappedSkill[]; jobs: JobMatch[]; summary: { en: string; ar: string } }> = {
  1: {
    summary: { en: 'Strong frontend development profile with modern React ecosystem expertise.', ar: 'ملف تطوير واجهات أمامية قوي مع خبرة في بيئة React الحديثة.' },
    skills: [
      { name: 'React.js', nameAr: 'React.js', proficiency: 88, level: 'advanced', jobUnitCode: 'FE-R-2A', verified: true, icon: <Code style={{ width: '14px', height: '14px' }} /> },
      { name: 'TypeScript', nameAr: 'TypeScript', proficiency: 75, level: 'intermediate', jobUnitCode: 'FE-TS-1B', verified: true, icon: <Code style={{ width: '14px', height: '14px' }} /> },
      { name: 'REST API Integration', nameAr: 'تكامل REST API', proficiency: 70, level: 'intermediate', jobUnitCode: 'BE-API-1C', verified: true, icon: <Database style={{ width: '14px', height: '14px' }} /> },
      { name: 'Data Visualization', nameAr: 'تصور البيانات', proficiency: 65, level: 'intermediate', jobUnitCode: 'DA-VIZ-1A', verified: false, icon: <BarChart2 style={{ width: '14px', height: '14px' }} /> },
      { name: 'Responsive Design', nameAr: 'التصميم المتجاوب', proficiency: 82, level: 'advanced', jobUnitCode: 'FE-RD-2A', verified: true, icon: <Palette style={{ width: '14px', height: '14px' }} /> },
    ],
    jobs: [
      { title: 'Frontend Developer', titleAr: 'مطور واجهات أمامية', company: 'Noon.com', matchPct: 91, salary: '12,000–18,000 SAR' },
      { title: 'React Engineer', titleAr: 'مهندس React', company: 'STC Solutions', matchPct: 87, salary: '14,000–20,000 SAR' },
      { title: 'UI Developer', titleAr: 'مطور واجهات', company: 'Mrsool', matchPct: 82, salary: '10,000–15,000 SAR' },
    ],
  },
  2: {
    summary: { en: 'Strong UI/UX and product design profile with a focus on mobile-first design systems.', ar: 'ملف تصميم UI/UX قوي مع تركيز على أنظمة التصميم للجوال.' },
    skills: [
      { name: 'Figma', nameAr: 'Figma', proficiency: 92, level: 'expert', jobUnitCode: 'DE-FG-3A', verified: true, icon: <Palette style={{ width: '14px', height: '14px' }} /> },
      { name: 'UI/UX Design', nameAr: 'تصميم UI/UX', proficiency: 88, level: 'advanced', jobUnitCode: 'DE-UX-2B', verified: true, icon: <Palette style={{ width: '14px', height: '14px' }} /> },
      { name: 'Design Systems', nameAr: 'أنظمة التصميم', proficiency: 80, level: 'advanced', jobUnitCode: 'DE-DS-2A', verified: true, icon: <Globe style={{ width: '14px', height: '14px' }} /> },
      { name: 'Mobile Design', nameAr: 'تصميم الجوال', proficiency: 85, level: 'advanced', jobUnitCode: 'DE-MB-2B', verified: true, icon: <Palette style={{ width: '14px', height: '14px' }} /> },
    ],
    jobs: [
      { title: 'Product Designer', titleAr: 'مصمم منتج', company: 'Careem', matchPct: 93, salary: '13,000–19,000 SAR' },
      { title: 'UI/UX Designer', titleAr: 'مصمم UI/UX', company: 'Tamer Group', matchPct: 90, salary: '11,000–17,000 SAR' },
      { title: 'Brand Designer', titleAr: 'مصمم هوية بصرية', company: 'Jarir', matchPct: 78, salary: '9,000–14,000 SAR' },
    ],
  },
  3: {
    summary: { en: 'Analytical and research-oriented profile ideal for business intelligence and consulting roles.', ar: 'ملف تحليلي وبحثي مثالي لأدوار ذكاء الأعمال والاستشارات.' },
    skills: [
      { name: 'Market Research', nameAr: 'بحث السوق', proficiency: 85, level: 'advanced', jobUnitCode: 'BA-MR-2A', verified: true, icon: <BarChart2 style={{ width: '14px', height: '14px' }} /> },
      { name: 'Data Analysis', nameAr: 'تحليل البيانات', proficiency: 78, level: 'intermediate', jobUnitCode: 'DA-AN-1B', verified: true, icon: <BarChart2 style={{ width: '14px', height: '14px' }} /> },
      { name: 'Report Writing', nameAr: 'كتابة التقارير', proficiency: 82, level: 'advanced', jobUnitCode: 'CO-RW-2A', verified: true, icon: <PenTool style={{ width: '14px', height: '14px' }} /> },
      { name: 'Competitor Analysis', nameAr: 'تحليل المنافسين', proficiency: 75, level: 'intermediate', jobUnitCode: 'BA-CA-1C', verified: false, icon: <Globe style={{ width: '14px', height: '14px' }} /> },
    ],
    jobs: [
      { title: 'Business Analyst', titleAr: 'محلل أعمال', company: 'McKinsey KSA', matchPct: 89, salary: '15,000–25,000 SAR' },
      { title: 'Market Researcher', titleAr: 'باحث سوق', company: 'Kantar MENA', matchPct: 85, salary: '10,000–16,000 SAR' },
      { title: 'Strategy Consultant', titleAr: 'مستشار استراتيجي', company: 'PwC Saudi Arabia', matchPct: 80, salary: '18,000–30,000 SAR' },
    ],
  },
};

const LEVEL_CONFIG = {
  beginner:     { label: { en: 'Beginner',     ar: 'مبتدئ' },     color: '#9CA3AF', bg: '#F3F4F6' },
  intermediate: { label: { en: 'Intermediate', ar: 'متوسط' },    color: '#D97706', bg: '#FFF7ED' },
  advanced:     { label: { en: 'Advanced',     ar: 'متقدم' },     color: 'var(--wesam-blue)', bg: '#EFF6FF' },
  expert:       { label: { en: 'Expert',       ar: 'خبير' },      color: '#7C3AED', bg: '#F5F3FF' },
};

export default function SITTool() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const [taskDescription, setTaskDescription] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<typeof ANALYSIS_RESULTS[1] | null>(null);
  const [addedToPassport, setAddedToPassport] = useState<string[]>([]);

  const handleAnalyze = async () => {
    if (!taskDescription.trim() && !selectedPreset) return;
    setAnalyzing(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 2200));
    setAnalyzing(false);
    setResult(ANALYSIS_RESULTS[selectedPreset || 1]);
  };

  const handlePreset = (preset: typeof PRESET_TASKS[0]) => {
    setSelectedPreset(preset.id);
    setTaskDescription(preset.description);
    setResult(null);
  };

  const addToPassport = (skillName: string) => {
    setAddedToPassport(prev => [...prev, skillName]);
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '900px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-5 text-center">
          <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
            <div className="d-flex align-items-center justify-content-center rounded"
              style={{ width: '56px', height: '56px', background: 'linear-gradient(135deg, var(--wesam-blue), #7C3AED)', boxShadow: '0 4px 20px rgba(59,130,246,0.3)' }}>
              <Zap style={{ width: '28px', height: '28px', color: 'white' }} />
            </div>
            <div className="text-start">
              <h1 className="h4 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>
                {ar ? 'أداة تحليل المهارات (SIT)' : 'Skill Intelligence Tool (SIT)'}
              </h1>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                {ar ? 'من التعلم إلى سوق العمل — حوّل مهامك إلى مهارات موثقة' : 'From learning to job market — turn your tasks into verified skills'}
              </p>
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-center gap-2 p-3 rounded mx-auto"
            style={{ backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', maxWidth: '600px' }}>
            <Info style={{ width: '15px', height: '15px', color: 'var(--wesam-blue)', flexShrink: 0 }} />
            <p className="small mb-0" style={{ color: 'var(--wesam-blue)' }}>
              {ar
                ? 'الصق وصف مهمة أكملتها وسيقوم SIT بتحليلها وتعيين وحدات المهارات الوظيفية الموحدة تلقائياً.'
                : 'Paste a description of a task you completed and SIT will automatically map it to standardized job-ready skill units.'}
            </p>
          </div>
        </motion.div>

        {/* Input Section */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="card border shadow-sm p-4 mb-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
          <h2 className="h6 fw-bold mb-3" style={{ color: 'var(--foreground)' }}>
            {ar ? 'وصف المهمة' : 'Task Description'}
          </h2>

          {/* Presets */}
          <div className="mb-3">
            <p className="small mb-2" style={{ color: 'var(--muted-foreground)' }}>{ar ? 'أمثلة سريعة:' : 'Quick examples:'}</p>
            <div className="d-flex flex-wrap gap-2">
              {PRESET_TASKS.map(preset => (
                <button key={preset.id} onClick={() => handlePreset(preset)}
                  className="btn btn-sm"
                  style={{
                    borderRadius: '2rem', border: `1.5px solid ${selectedPreset === preset.id ? 'var(--wesam-blue)' : 'var(--border)'}`,
                    backgroundColor: selectedPreset === preset.id ? 'var(--wesam-blue)' : 'white',
                    color: selectedPreset === preset.id ? 'white' : 'var(--foreground)',
                    fontSize: '0.78rem',
                  }}>
                  {ar ? preset.label.ar : preset.label.en}
                </button>
              ))}
            </div>
          </div>

          <textarea
            className="form-control mb-3"
            rows={5}
            value={taskDescription}
            onChange={e => { setTaskDescription(e.target.value); setSelectedPreset(null); setResult(null); }}
            placeholder={ar
              ? 'الصق وصف المهمة هنا. مثال: "بنيت لوحة تحكم React مع TypeScript وتكامل API لإدارة المستخدمين والتحليلات في الوقت الفعلي..."'
              : 'Paste the task description here. Example: "Built a React admin dashboard with TypeScript and API integration for user management and real-time analytics..."'}
            style={{ borderColor: 'var(--border)', borderRadius: '0.75rem', resize: 'vertical', lineHeight: 1.6 }}
          />

          <div className="d-flex align-items-center justify-content-between">
            <span className="small" style={{ color: taskDescription.length > 50 ? 'var(--wesam-green)' : 'var(--muted-foreground)' }}>
              {taskDescription.length} {ar ? 'حرف' : 'chars'} {taskDescription.length < 50 && (ar ? '(50 على الأقل)' : '(min 50)')}
            </span>
            <button onClick={handleAnalyze} disabled={analyzing || taskDescription.length < 50}
              className="btn d-flex align-items-center gap-2 px-4"
              style={{ backgroundColor: analyzing || taskDescription.length < 50 ? '#9CA3AF' : 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}>
              {analyzing ? <><span className="spinner-border spinner-border-sm" /> {ar ? 'جاري التحليل...' : 'Analyzing...'}</> : <><Zap style={{ width: '16px', height: '16px' }} /> {ar ? 'تحليل المهارات' : 'Analyze Skills'}</>}
            </button>
          </div>
        </motion.div>

        {/* Analyzing State */}
        <AnimatePresence>
          {analyzing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="card border shadow-sm p-5 text-center mb-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
              <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
                <div className="spinner-border" style={{ color: 'var(--wesam-blue)', width: '32px', height: '32px' }} />
                <div className="spinner-border" style={{ color: '#7C3AED', width: '20px', height: '20px', animationDelay: '0.3s' }} />
              </div>
              <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
                {ar ? 'SIT يحلل مهامك...' : 'SIT is analyzing your task...'}
              </h3>
              {[
                ar ? 'تحليل النص واستخراج الكلمات المفتاحية...' : 'Parsing text and extracting keywords...',
                ar ? 'تعيين وحدات المهارات الوظيفية...' : 'Mapping to job skill units...',
                ar ? 'مقارنة بسوق العمل السعودي...' : 'Comparing to Saudi job market...',
              ].map((step, i) => (
                <div key={i} className="d-flex align-items-center gap-2 justify-content-center mb-1">
                  <div className="spinner-grow spinner-grow-sm" style={{ color: 'var(--wesam-blue)', width: '8px', height: '8px', animationDelay: `${i * 0.4}s` }} />
                  <span className="small" style={{ color: 'var(--muted-foreground)' }}>{step}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {result && !analyzing && (
            <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              {/* Summary Banner */}
              <div className="p-4 rounded mb-4 d-flex align-items-center gap-3"
                style={{ background: 'linear-gradient(135deg, #EFF6FF, #F5F3FF)', border: '1px solid #BFDBFE' }}>
                <Zap style={{ width: '28px', height: '28px', color: 'var(--wesam-blue)', flexShrink: 0 }} />
                <p className="small mb-0 fw-medium" style={{ color: 'var(--foreground)', lineHeight: 1.6 }}>
                  {ar ? result.summary.ar : result.summary.en}
                </p>
              </div>

              <div className="row g-4">
                {/* Mapped Skills */}
                <div className="col-lg-7">
                  <div className="card border shadow-sm p-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                    <h2 className="h6 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                      <Award style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)' }} />
                      {ar ? 'وحدات المهارات المُعيَّنة' : 'Mapped Skill Units'}
                    </h2>
                    <div className="d-flex flex-column gap-3">
                      {result.skills.map((skill, i) => {
                        const added = addedToPassport.includes(skill.name);
                        const cfg = LEVEL_CONFIG[skill.level];
                        return (
                          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                            <div className="d-flex align-items-center justify-content-between mb-2">
                              <div className="d-flex align-items-center gap-2">
                                <div className="d-flex align-items-center justify-content-center rounded"
                                  style={{ width: '28px', height: '28px', backgroundColor: cfg.bg, color: cfg.color, flexShrink: 0 }}>
                                  {skill.icon}
                                </div>
                                <div>
                                  <span className="fw-semibold small" style={{ color: 'var(--foreground)' }}>
                                    {ar ? skill.nameAr : skill.name}
                                  </span>
                                  <span className="ms-2 badge" style={{ backgroundColor: cfg.bg, color: cfg.color, fontSize: '0.65rem' }}>
                                    {ar ? cfg.label.ar : cfg.label.en}
                                  </span>
                                  <span className="ms-1" style={{ fontSize: '0.62rem', color: 'var(--muted-foreground)', fontFamily: 'monospace' }}>
                                    {skill.jobUnitCode}
                                  </span>
                                </div>
                              </div>
                              <div className="d-flex align-items-center gap-2">
                                <span className="fw-bold small" style={{ color: cfg.color }}>{skill.proficiency}%</span>
                                {!added ? (
                                  <button onClick={() => addToPassport(skill.name)}
                                    className="btn btn-sm d-flex align-items-center gap-1"
                                    style={{ backgroundColor: '#F0FDF4', color: 'var(--wesam-green)', border: '1px solid #BBF7D0', borderRadius: '0.4rem', fontSize: '0.68rem', padding: '2px 8px' }}>
                                    <Plus style={{ width: '10px', height: '10px' }} />
                                    {ar ? 'أضف' : 'Add'}
                                  </button>
                                ) : (
                                  <span className="badge" style={{ backgroundColor: '#F0FDF4', color: 'var(--wesam-green)', border: '1px solid #BBF7D0', fontSize: '0.68rem' }}>
                                    <CheckCircle style={{ width: '10px', height: '10px' }} /> {ar ? 'أُضيف' : 'Added'}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="rounded-pill" style={{ height: '6px', backgroundColor: 'var(--border)' }}>
                              <motion.div className="rounded-pill h-100"
                                initial={{ width: 0 }} animate={{ width: `${skill.proficiency}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                                style={{ backgroundColor: cfg.color }} />
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    {addedToPassport.length > 0 && (
                      <div className="mt-4 p-3 rounded" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                        <p className="small mb-2 fw-semibold" style={{ color: '#065F46' }}>
                          {ar ? `✓ تمت إضافة ${addedToPassport.length} مهارة للجواز` : `✓ ${addedToPassport.length} skill(s) added to passport`}
                        </p>
                        <Link to="/student/passport" className="btn btn-sm"
                          style={{ backgroundColor: 'var(--wesam-green)', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '0.75rem' }}>
                          {ar ? 'عرض الجواز' : 'View Passport'}
                        </Link>
                      </div>
                    )}
                  </div>
                </div>

                {/* Job Matches */}
                <div className="col-lg-5">
                  <div className="card border shadow-sm p-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                    <h2 className="h6 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                      <Briefcase style={{ width: '18px', height: '18px', color: '#7C3AED' }} />
                      {ar ? 'وظائف مطابقة' : 'Job Matches'}
                    </h2>
                    <div className="d-flex flex-column gap-3">
                      {result.jobs.map((job, i) => (
                        <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                          className="p-3 rounded" style={{ border: '1px solid var(--border)', backgroundColor: i === 0 ? '#F5F3FF' : 'white' }}>
                          <div className="d-flex align-items-start justify-content-between mb-2">
                            <div>
                              <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>{ar ? job.titleAr : job.title}</div>
                              <div style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>{job.company}</div>
                            </div>
                            <span className="fw-bold" style={{ color: job.matchPct >= 90 ? '#7C3AED' : 'var(--wesam-blue)', fontSize: '0.85rem' }}>
                              {job.matchPct}%
                            </span>
                          </div>
                          <div className="rounded-pill mb-2" style={{ height: '4px', backgroundColor: '#E5E7EB' }}>
                            <div className="rounded-pill h-100" style={{ width: `${job.matchPct}%`, backgroundColor: job.matchPct >= 90 ? '#7C3AED' : 'var(--wesam-blue)' }} />
                          </div>
                          <div className="small" style={{ color: 'var(--wesam-green)' }}>{job.salary}</div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-4 p-3 rounded" style={{ backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                      <div className="d-flex align-items-center gap-2 small" style={{ color: 'var(--wesam-blue)' }}>
                        <Info style={{ width: '13px', height: '13px', flexShrink: 0 }} />
                        {ar ? 'أكمل مزيداً من المهام لتحسين نسبة التطابق' : 'Complete more tasks to improve your match rate'}
                      </div>
                    </div>
                  </div>

                  {/* Try again */}
                  <button onClick={() => { setResult(null); setTaskDescription(''); setSelectedPreset(null); setAddedToPassport([]); }}
                    className="btn w-100 mt-3 d-flex align-items-center justify-content-center gap-2"
                    style={{ border: '1px solid var(--border)', borderRadius: '0.75rem', color: 'var(--foreground)', backgroundColor: 'white' }}>
                    <RefreshCw style={{ width: '14px', height: '14px' }} />
                    {ar ? 'تحليل مهمة أخرى' : 'Analyze Another Task'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
