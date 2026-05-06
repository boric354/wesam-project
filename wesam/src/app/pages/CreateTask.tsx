/**
 * MVC MAPPING - Create Task Page (Company)
 * Route: /company/tasks/create (GET/POST)
 * Controller: TaskController@create
 * Model: Task { title, category, subcategory, description, skills, budget, paymentType,
 *               deadline, estimatedDuration, difficulty, revisionLimit, visibility,
 *               deliverables, milestones, studentRequirements }
 * View: CreateTask.tsx (Multi-step professional form)
 */

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase, DollarSign, Calendar, FileText, Tag, Clock,
  CheckCircle, ArrowLeft, ArrowRight, Upload, Users, Shield,
  BarChart2, AlertCircle, Layers, Lock, Globe, Plus, X, Info
} from 'lucide-react';

const STEPS = [
  { id: 1, key: 'basics', label: { en: 'Task Basics', ar: 'أساسيات المهمة' } },
  { id: 2, key: 'scope', label: { en: 'Scope & Skills', ar: 'النطاق والمهارات' } },
  { id: 3, key: 'budget', label: { en: 'Budget & Timeline', ar: 'الميزانية والجدول' } },
  { id: 4, key: 'requirements', label: { en: 'Requirements', ar: 'المتطلبات' } },
  { id: 5, key: 'review', label: { en: 'Review & Post', ar: 'مراجعة ونشر' } },
];

const SKILL_OPTIONS = [
  'React', 'TypeScript', 'Node.js', 'Python', 'Flutter', 'Swift',
  'UI/UX Design', 'Figma', 'Adobe XD', 'GraphQL', 'MongoDB', 'PostgreSQL',
  'Tailwind CSS', 'Next.js', 'Laravel', 'Django', 'Vue.js', 'Angular',
  'Machine Learning', 'Data Analysis', 'SEO', 'Content Writing',
  'Social Media', 'Graphic Design', 'Video Editing', 'Arabic Writing',
];

const CATEGORIES: Record<string, { en: string; ar: string; sub: { value: string; en: string; ar: string }[] }> = {
  'web-development': {
    en: 'Web Development', ar: 'تطوير الويب',
    sub: [
      { value: 'frontend', en: 'Frontend', ar: 'الواجهة الأمامية' },
      { value: 'backend', en: 'Backend', ar: 'الخلفية' },
      { value: 'fullstack', en: 'Full Stack', ar: 'كامل المكدس' },
    ],
  },
  'mobile': {
    en: 'Mobile Development', ar: 'تطوير الجوال',
    sub: [
      { value: 'ios', en: 'iOS', ar: 'iOS' },
      { value: 'android', en: 'Android', ar: 'Android' },
      { value: 'cross-platform', en: 'Cross-Platform', ar: 'متعدد المنصات' },
    ],
  },
  'design': {
    en: 'Design & Creative', ar: 'التصميم والإبداع',
    sub: [
      { value: 'ui-ux', en: 'UI/UX Design', ar: 'تصميم UI/UX' },
      { value: 'branding', en: 'Branding', ar: 'الهوية البصرية' },
      { value: 'motion', en: 'Motion Graphics', ar: 'الرسوم المتحركة' },
    ],
  },
  'data': {
    en: 'Data & Analytics', ar: 'البيانات والتحليل',
    sub: [
      { value: 'analysis', en: 'Data Analysis', ar: 'تحليل البيانات' },
      { value: 'ml', en: 'Machine Learning', ar: 'تعلم الآلة' },
      { value: 'visualization', en: 'Data Visualization', ar: 'تصور البيانات' },
    ],
  },
  'content': {
    en: 'Content & Marketing', ar: 'المحتوى والتسويق',
    sub: [
      { value: 'writing', en: 'Content Writing', ar: 'كتابة المحتوى' },
      { value: 'seo', en: 'SEO', ar: 'تحسين محركات البحث' },
      { value: 'social', en: 'Social Media', ar: 'وسائل التواصل' },
    ],
  },
};

const inputStyle = {
  borderColor: 'var(--border)',
  borderRadius: '0.5rem',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
};

interface FormData {
  title: string;
  category: string;
  subcategory: string;
  description: string;
  skills: string[];
  deliverables: string[];
  milestones: { title: string; deadline: string }[];
  budget: string;
  paymentType: 'fixed' | 'milestone';
  deadline: string;
  estimatedDuration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  revisionLimit: string;
  visibility: 'public' | 'private';
  minGPA: string;
  universityYear: string;
  attachmentNote: string;
  newDeliverable: string;
}

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="form-label fw-medium mb-1 small" style={{ color: 'var(--foreground)' }}>
      {children} {required && <span style={{ color: '#EF4444' }}>*</span>}
    </label>
  );
}

function SectionTitle({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className="h6 fw-bold mb-4 d-flex align-items-center gap-2 pb-3 border-bottom"
      style={{ color: 'var(--foreground)', borderColor: 'var(--border)' }}>
      <span style={{ color: 'var(--wesam-blue)' }}>{icon}</span>
      {children}
    </h2>
  );
}

export default function CreateTask() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const ar = language === 'ar';

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<FormData>({
    title: '',
    category: '',
    subcategory: '',
    description: '',
    skills: [],
    deliverables: [],
    milestones: [],
    budget: '',
    paymentType: 'fixed',
    deadline: '',
    estimatedDuration: '1-2-weeks',
    difficulty: 'intermediate',
    revisionLimit: '1',
    visibility: 'public',
    minGPA: '',
    universityYear: '',
    attachmentNote: '',
    newDeliverable: '',
  });

  const set = (key: keyof FormData, val: any) => {
    setForm(prev => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors(prev => { const e = { ...prev }; delete e[key]; return e; });
  };

  const toggleSkill = (skill: string) => {
    set('skills', form.skills.includes(skill)
      ? form.skills.filter(s => s !== skill)
      : [...form.skills, skill]);
  };

  const addDeliverable = () => {
    if (!form.newDeliverable.trim()) return;
    set('deliverables', [...form.deliverables, form.newDeliverable.trim()]);
    set('newDeliverable', '');
  };

  const removeDeliverable = (i: number) =>
    set('deliverables', form.deliverables.filter((_, idx) => idx !== i));

  const addMilestone = () =>
    set('milestones', [...form.milestones, { title: '', deadline: '' }]);

  const updateMilestone = (i: number, key: 'title' | 'deadline', val: string) => {
    const updated = [...form.milestones];
    updated[i] = { ...updated[i], [key]: val };
    set('milestones', updated);
  };

  const removeMilestone = (i: number) =>
    set('milestones', form.milestones.filter((_, idx) => idx !== i));

  const validateStep = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 1) {
      if (!form.title.trim()) e.title = ar ? 'العنوان مطلوب' : 'Title is required';
      if (!form.category) e.category = ar ? 'الفئة مطلوبة' : 'Category is required';
      if (form.description.length < 80)
        e.description = ar ? 'الوصف يجب أن يكون 80 حرف على الأقل' : 'Description must be at least 80 characters';
    }
    if (step === 2) {
      if (form.skills.length === 0)
        e.skills = ar ? 'اختر مهارة واحدة على الأقل' : 'Select at least one skill';
      if (form.deliverables.length === 0)
        e.deliverables = ar ? 'أضف تسليماً واحداً على الأقل' : 'Add at least one deliverable';
    }
    if (step === 3) {
      if (!form.budget || Number(form.budget) < 100)
        e.budget = ar ? 'الحد الأدنى 100 ريال' : 'Minimum budget is 100 SAR';
      if (!form.deadline)
        e.deadline = ar ? 'الموعد النهائي مطلوب' : 'Deadline is required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => { if (validateStep()) setStep(s => s + 1); };
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  const selectedCategory = CATEGORIES[form.category];

  if (submitted) {
    return (
      <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
        <Navbar variant="dashboard" userRole="company" />
        <div className="container py-5" style={{ maxWidth: '600px' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card border-0 shadow-sm text-center p-5"
            style={{ borderRadius: '1rem' }}
          >
            <div
              className="d-flex align-items-center justify-content-center mx-auto mb-4"
              style={{ width: '80px', height: '80px', backgroundColor: '#D1FAE5', borderRadius: '50%' }}
            >
              <CheckCircle style={{ width: '40px', height: '40px', color: 'var(--wesam-green)' }} />
            </div>
            <h2 className="fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
              {ar ? 'تم نشر المهمة بنجاح' : 'Task Posted Successfully'}
            </h2>
            <p className="mb-4" style={{ color: 'var(--muted-foreground)' }}>
              {ar
                ? `"${form.title}" متاحة الآن للطلاب وسيتلقى الراغبون إشعاراً بها.`
                : `"${form.title}" is now live. Matching students will be notified.`}
            </p>
            <div className="d-flex gap-3 justify-content-center">
              <button
                onClick={() => navigate('/company')}
                className="btn btn-primary px-4"
                style={{ backgroundColor: 'var(--wesam-blue)', border: 'none', borderRadius: '0.75rem' }}
              >
                {ar ? 'الذهاب للوحة التحكم' : 'Go to Dashboard'}
              </button>
              <button
                onClick={() => { setSubmitted(false); setStep(1); setForm(f => ({ ...f, title: '' })); }}
                className="btn btn-outline-secondary px-4"
                style={{ borderRadius: '0.75rem' }}
              >
                {ar ? 'نشر مهمة أخرى' : 'Post Another Task'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="company" />

      <div className="container py-4" style={{ maxWidth: '960px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <button
            onClick={() => navigate('/company')}
            className="btn btn-link p-0 mb-3 d-flex align-items-center gap-2 small"
            style={{ color: 'var(--muted-foreground)', textDecoration: 'none' }}
          >
            <ArrowLeft style={{ width: '16px', height: '16px' }} />
            {ar ? 'العودة للوحة التحكم' : 'Back to Dashboard'}
          </button>
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
                {ar ? 'نشر مهمة جديدة' : 'Post a New Task'}
              </h1>
              <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                {ar ? 'اتبع الخطوات لنشر مهمتك وإيجاد أفضل المواهب' : 'Follow the steps to post your task and find top talent'}
              </p>
            </div>
            <span className="badge px-3 py-2" style={{ backgroundColor: 'var(--wesam-bg)', color: 'var(--muted-foreground)', border: '1px solid var(--border)' }}>
              {ar ? `الخطوة ${step} من ${STEPS.length}` : `Step ${step} of ${STEPS.length}`}
            </span>
          </div>
        </motion.div>

        {/* Progress Steps */}
        <div className="card border shadow-sm p-3 mb-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
          <div className="d-flex align-items-center position-relative">
            <div className="position-absolute" style={{ top: '20px', left: '40px', right: '40px', height: '2px', backgroundColor: 'var(--border)', zIndex: 0 }}>
              <div style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%`, height: '100%', backgroundColor: 'var(--wesam-blue)', transition: 'width 0.4s ease' }} />
            </div>
            {STEPS.map(s => {
              const done = step > s.id;
              const active = step === s.id;
              return (
                <div key={s.id} className="d-flex flex-column align-items-center flex-fill position-relative" style={{ zIndex: 1 }}>
                  <div
                    className="d-flex align-items-center justify-content-center mb-2"
                    style={{
                      width: '40px', height: '40px', borderRadius: '50%',
                      backgroundColor: done ? 'var(--wesam-green)' : active ? 'var(--wesam-blue)' : 'var(--border)',
                      color: (done || active) ? 'white' : 'var(--muted-foreground)',
                      fontWeight: 600, fontSize: '0.875rem',
                      transition: 'all 0.3s',
                    }}
                  >
                    {done ? <CheckCircle style={{ width: '18px', height: '18px' }} /> : s.id}
                  </div>
                  <span className="d-none d-md-block text-center" style={{
                    fontSize: '0.7rem', fontWeight: active ? 600 : 400,
                    color: active ? 'var(--wesam-blue)' : done ? 'var(--wesam-green)' : 'var(--muted-foreground)'
                  }}>
                    {ar ? s.label.ar : s.label.en}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="card border shadow-sm p-4 mb-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>

              {/* STEP 1: Task Basics */}
              {step === 1 && (
                <>
                  <SectionTitle icon={<Briefcase style={{ width: '18px', height: '18px' }} />}>
                    {ar ? 'معلومات المهمة الأساسية' : 'Task Basics'}
                  </SectionTitle>

                  <div className="mb-4">
                    <FieldLabel required>{ar ? 'عنوان المهمة' : 'Task Title'}</FieldLabel>
                    <input
                      type="text"
                      className="form-control"
                      style={inputStyle}
                      placeholder={ar ? 'مثال: تطوير لوحة تحكم React مع مصادقة' : 'e.g., Build React Admin Dashboard with Auth'}
                      value={form.title}
                      onChange={e => set('title', e.target.value)}
                      maxLength={100}
                    />
                    <div className="d-flex justify-content-between mt-1">
                      {errors.title && <small style={{ color: '#EF4444' }}><AlertCircle style={{ width: '12px' }} /> {errors.title}</small>}
                      <small className="ms-auto" style={{ color: 'var(--muted-foreground)' }}>{form.title.length}/100</small>
                    </div>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <FieldLabel required>{ar ? 'الفئة' : 'Category'}</FieldLabel>
                      <select
                        className="form-select"
                        style={inputStyle}
                        value={form.category}
                        onChange={e => { set('category', e.target.value); set('subcategory', ''); }}
                      >
                        <option value="">{ar ? '— اختر الفئة —' : '— Select category —'}</option>
                        {Object.entries(CATEGORIES).map(([key, cat]) => (
                          <option key={key} value={key}>{ar ? cat.ar : cat.en}</option>
                        ))}
                      </select>
                      {errors.category && <small style={{ color: '#EF4444' }}>{errors.category}</small>}
                    </div>
                    <div className="col-md-6">
                      <FieldLabel>{ar ? 'الفئة الفرعية' : 'Subcategory'}</FieldLabel>
                      <select
                        className="form-select"
                        style={inputStyle}
                        value={form.subcategory}
                        onChange={e => set('subcategory', e.target.value)}
                        disabled={!form.category}
                      >
                        <option value="">{ar ? '— اختر الفئة الفرعية —' : '— Select subcategory —'}</option>
                        {selectedCategory?.sub.map(s => (
                          <option key={s.value} value={s.value}>{ar ? s.ar : s.en}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <FieldLabel required>
                      {ar ? 'وصف تفصيلي للمهمة' : 'Detailed Task Description'}
                    </FieldLabel>
                    <textarea
                      className="form-control"
                      style={{ ...inputStyle, resize: 'vertical' }}
                      rows={7}
                      placeholder={ar
                        ? 'صف المهمة بوضوح: ما الذي تحتاجه، ما هي الأهداف، ما هو السياق، وأي معلومات مهمة للطالب...'
                        : 'Describe clearly: what you need, the goals, the context, and any important information the student should know...'}
                      value={form.description}
                      onChange={e => set('description', e.target.value)}
                    />
                    <div className="d-flex justify-content-between mt-1">
                      {errors.description
                        ? <small style={{ color: '#EF4444' }}><AlertCircle style={{ width: '12px' }} /> {errors.description}</small>
                        : <small style={{ color: 'var(--muted-foreground)' }}>{ar ? 'الحد الأدنى 80 حرف' : 'Minimum 80 characters'}</small>}
                      <small style={{ color: form.description.length >= 80 ? 'var(--wesam-green)' : 'var(--muted-foreground)' }}>
                        {form.description.length} {ar ? 'حرف' : 'chars'}
                      </small>
                    </div>
                  </div>

                  <div className="mb-2">
                    <FieldLabel>{ar ? 'الدرجة من حيث الصعوبة' : 'Difficulty Level'}</FieldLabel>
                    <div className="d-flex gap-3">
                      {[
                        { val: 'beginner', en: 'Beginner', ar: 'مبتدئ', color: '#10B981' },
                        { val: 'intermediate', en: 'Intermediate', ar: 'متوسط', color: '#F59E0B' },
                        { val: 'advanced', en: 'Advanced', ar: 'متقدم', color: '#EF4444' },
                      ].map(d => (
                        <button
                          key={d.val}
                          type="button"
                          onClick={() => set('difficulty', d.val)}
                          className="btn flex-fill py-2 fw-medium"
                          style={{
                            borderRadius: '0.5rem',
                            border: `2px solid ${form.difficulty === d.val ? d.color : 'var(--border)'}`,
                            backgroundColor: form.difficulty === d.val ? d.color + '15' : 'transparent',
                            color: form.difficulty === d.val ? d.color : 'var(--muted-foreground)',
                            transition: 'all 0.2s',
                          }}
                        >
                          {ar ? d.ar : d.en}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* STEP 2: Scope & Skills */}
              {step === 2 && (
                <>
                  <SectionTitle icon={<Tag style={{ width: '18px', height: '18px' }} />}>
                    {ar ? 'النطاق والمهارات والتسليمات' : 'Scope, Skills & Deliverables'}
                  </SectionTitle>

                  <div className="mb-4">
                    <FieldLabel required>{ar ? 'المهارات المطلوبة' : 'Required Skills'}</FieldLabel>
                    <p className="small mb-2" style={{ color: 'var(--muted-foreground)' }}>
                      {ar ? 'اختر المهارات التي يحتاجها الطالب لإنجاز هذه المهمة' : 'Select skills the student needs for this task'}
                    </p>
                    <div className="d-flex flex-wrap gap-2 mb-2">
                      {SKILL_OPTIONS.map(skill => {
                        const sel = form.skills.includes(skill);
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className="btn btn-sm"
                            style={{
                              borderRadius: '2rem',
                              border: `1.5px solid ${sel ? 'var(--wesam-blue)' : 'var(--border)'}`,
                              backgroundColor: sel ? 'var(--wesam-blue)' : 'transparent',
                              color: sel ? 'white' : 'var(--foreground)',
                              transition: 'all 0.15s',
                              fontSize: '0.8rem',
                            }}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                    {errors.skills && <small style={{ color: '#EF4444' }}><AlertCircle style={{ width: '12px' }} /> {errors.skills}</small>}
                    {form.skills.length > 0 && (
                      <div className="mt-2 p-2 rounded" style={{ backgroundColor: '#EFF6FF', fontSize: '0.8rem', color: 'var(--wesam-blue)' }}>
                        {ar ? 'المختارة:' : 'Selected:'} {form.skills.join(' · ')}
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <FieldLabel required>{ar ? 'المطلوب تسليمه' : 'Deliverables'}</FieldLabel>
                    <p className="small mb-2" style={{ color: 'var(--muted-foreground)' }}>
                      {ar ? 'أضف قائمة واضحة بما يجب على الطالب تسليمه' : 'List what the student must deliver'}
                    </p>
                    <div className="d-flex gap-2 mb-2">
                      <input
                        type="text"
                        className="form-control form-control-sm flex-fill"
                        style={inputStyle}
                        placeholder={ar ? 'مثال: ملف Figma كامل مع المكونات' : 'e.g., Complete Figma file with components'}
                        value={form.newDeliverable}
                        onChange={e => set('newDeliverable', e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addDeliverable(); } }}
                      />
                      <button type="button" onClick={addDeliverable} className="btn btn-sm btn-primary"
                        style={{ backgroundColor: 'var(--wesam-blue)', border: 'none', borderRadius: '0.5rem' }}>
                        <Plus style={{ width: '16px', height: '16px' }} />
                      </button>
                    </div>
                    {form.deliverables.map((d, i) => (
                      <div key={i} className="d-flex align-items-center gap-2 mb-2 p-2 rounded"
                        style={{ backgroundColor: 'var(--wesam-bg)', border: '1px solid var(--border)' }}>
                        <CheckCircle style={{ width: '14px', height: '14px', color: 'var(--wesam-green)', flexShrink: 0 }} />
                        <span className="flex-fill small" style={{ color: 'var(--foreground)' }}>{d}</span>
                        <button type="button" onClick={() => removeDeliverable(i)} className="btn btn-link p-0">
                          <X style={{ width: '14px', height: '14px', color: 'var(--muted-foreground)' }} />
                        </button>
                      </div>
                    ))}
                    {errors.deliverables && <small style={{ color: '#EF4444' }}><AlertCircle style={{ width: '12px' }} /> {errors.deliverables}</small>}
                  </div>

                  <div className="mb-2">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <FieldLabel>{ar ? 'المراحل (اختياري)' : 'Milestones (Optional)'}</FieldLabel>
                      <button type="button" onClick={addMilestone} className="btn btn-sm btn-outline-secondary"
                        style={{ borderRadius: '0.5rem', fontSize: '0.8rem' }}>
                        <Plus style={{ width: '14px', height: '14px' }} />
                        {ar ? ' إضافة مرحلة' : ' Add Milestone'}
                      </button>
                    </div>
                    {form.milestones.length === 0 && (
                      <p className="small" style={{ color: 'var(--muted-foreground)' }}>
                        {ar ? 'لا توجد مراحل. أضف مراحل لتتبع التقدم بشكل أفضل.' : 'No milestones. Add milestones for better progress tracking.'}
                      </p>
                    )}
                    {form.milestones.map((m, i) => (
                      <div key={i} className="row g-2 mb-2 align-items-center">
                        <div className="col-7">
                          <input type="text" className="form-control form-control-sm" style={inputStyle}
                            placeholder={ar ? `المرحلة ${i + 1}` : `Milestone ${i + 1}`}
                            value={m.title}
                            onChange={e => updateMilestone(i, 'title', e.target.value)} />
                        </div>
                        <div className="col-4">
                          <input type="date" className="form-control form-control-sm" style={inputStyle}
                            value={m.deadline}
                            onChange={e => updateMilestone(i, 'deadline', e.target.value)} />
                        </div>
                        <div className="col-1">
                          <button type="button" onClick={() => removeMilestone(i)} className="btn btn-link p-0">
                            <X style={{ width: '14px', height: '14px', color: '#EF4444' }} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* STEP 3: Budget & Timeline */}
              {step === 3 && (
                <>
                  <SectionTitle icon={<DollarSign style={{ width: '18px', height: '18px' }} />}>
                    {ar ? 'الميزانية والجدول الزمني' : 'Budget & Timeline'}
                  </SectionTitle>

                  <div className="mb-4">
                    <FieldLabel>{ar ? 'نوع الدفع' : 'Payment Type'}</FieldLabel>
                    <div className="d-flex gap-3">
                      {[
                        { val: 'fixed', en: 'Fixed Price', ar: 'سعر ثابت', icon: <DollarSign style={{ width: '16px', height: '16px' }} />, desc: { en: 'One payment on completion', ar: 'دفعة واحدة عند الإنجاز' } },
                        { val: 'milestone', en: 'By Milestone', ar: 'حسب المراحل', icon: <Layers style={{ width: '16px', height: '16px' }} />, desc: { en: 'Paid after each milestone', ar: 'مدفوع بعد كل مرحلة' } },
                      ].map(p => (
                        <button
                          key={p.val}
                          type="button"
                          onClick={() => set('paymentType', p.val)}
                          className="btn flex-fill py-3 text-start"
                          style={{
                            border: `2px solid ${form.paymentType === p.val ? 'var(--wesam-blue)' : 'var(--border)'}`,
                            backgroundColor: form.paymentType === p.val ? '#EFF6FF' : 'transparent',
                            borderRadius: '0.75rem',
                          }}
                        >
                          <div className="d-flex align-items-center gap-2 mb-1" style={{ color: form.paymentType === p.val ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
                            {p.icon} <span className="fw-semibold small">{ar ? p.ar : p.en}</span>
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{ar ? p.desc.ar : p.desc.en}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="row g-4 mb-4">
                    <div className="col-md-6">
                      <FieldLabel required>{ar ? 'الميزانية (ريال سعودي)' : 'Budget (SAR)'}</FieldLabel>
                      <div className="input-group">
                        <span className="input-group-text" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)', color: 'var(--muted-foreground)' }}>
                          SAR
                        </span>
                        <input
                          type="number"
                          className="form-control"
                          style={{ borderColor: 'var(--border)' }}
                          placeholder="1,000"
                          value={form.budget}
                          onChange={e => set('budget', e.target.value)}
                          min={100}
                        />
                      </div>
                      {errors.budget
                        ? <small style={{ color: '#EF4444' }}>{errors.budget}</small>
                        : <small style={{ color: 'var(--muted-foreground)' }}>{ar ? 'الحد الأدنى: 100 ريال' : 'Minimum: 100 SAR'}</small>}
                    </div>

                    <div className="col-md-6">
                      <FieldLabel required>{ar ? 'الموعد النهائي' : 'Deadline'}</FieldLabel>
                      <div className="input-group">
                        <span className="input-group-text" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--wesam-bg)', color: 'var(--muted-foreground)' }}>
                          <Calendar style={{ width: '16px', height: '16px' }} />
                        </span>
                        <input
                          type="date"
                          className="form-control"
                          style={{ borderColor: 'var(--border)' }}
                          value={form.deadline}
                          onChange={e => set('deadline', e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      {errors.deadline && <small style={{ color: '#EF4444' }}>{errors.deadline}</small>}
                    </div>

                    <div className="col-md-6">
                      <FieldLabel>{ar ? 'المدة المقدرة' : 'Estimated Duration'}</FieldLabel>
                      <select className="form-select" style={inputStyle}
                        value={form.estimatedDuration}
                        onChange={e => set('estimatedDuration', e.target.value)}>
                        <option value="1-3-days">{ar ? '1–3 أيام' : '1–3 days'}</option>
                        <option value="1-week">{ar ? 'أسبوع واحد' : '1 week'}</option>
                        <option value="1-2-weeks">{ar ? '1–2 أسبوع' : '1–2 weeks'}</option>
                        <option value="2-4-weeks">{ar ? '2–4 أسابيع' : '2–4 weeks'}</option>
                        <option value="1-2-months">{ar ? '1–2 شهر' : '1–2 months'}</option>
                        <option value="2-3-months">{ar ? '2–3 أشهر' : '2–3 months'}</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <FieldLabel>{ar ? 'عدد المراجعات المسموح بها' : 'Revision Limit'}</FieldLabel>
                      <select className="form-select" style={inputStyle}
                        value={form.revisionLimit}
                        onChange={e => set('revisionLimit', e.target.value)}>
                        {['0', '1', '2', '3', 'unlimited'].map(v => (
                          <option key={v} value={v}>
                            {v === 'unlimited' ? (ar ? 'غير محدود' : 'Unlimited') : v + (ar ? ' مراجعة' : v === '1' ? ' revision' : ' revisions')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-2">
                    <FieldLabel>{ar ? 'خصوصية المهمة' : 'Task Visibility'}</FieldLabel>
                    <div className="d-flex gap-3">
                      {[
                        { val: 'public', icon: <Globe style={{ width: '16px', height: '16px' }} />, en: 'Public', ar: 'عام', desc: { en: 'Visible to all students', ar: 'مرئي لجميع الطلاب' } },
                        { val: 'private', icon: <Lock style={{ width: '16px', height: '16px' }} />, en: 'Private', ar: 'خاص', desc: { en: 'Invite-only', ar: 'بالدعوة فقط' } },
                      ].map(v => (
                        <button key={v.val} type="button" onClick={() => set('visibility', v.val)}
                          className="btn flex-fill py-3 text-start"
                          style={{
                            border: `2px solid ${form.visibility === v.val ? 'var(--wesam-blue)' : 'var(--border)'}`,
                            backgroundColor: form.visibility === v.val ? '#EFF6FF' : 'transparent',
                            borderRadius: '0.75rem',
                          }}>
                          <div className="d-flex align-items-center gap-2 mb-1"
                            style={{ color: form.visibility === v.val ? 'var(--wesam-blue)' : 'var(--foreground)' }}>
                            {v.icon} <span className="fw-semibold small">{ar ? v.ar : v.en}</span>
                          </div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{ar ? v.desc.ar : v.desc.en}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* STEP 4: Student Requirements */}
              {step === 4 && (
                <>
                  <SectionTitle icon={<Users style={{ width: '18px', height: '18px' }} />}>
                    {ar ? 'متطلبات الطالب' : 'Student Requirements'}
                  </SectionTitle>

                  <div className="row g-4 mb-4">
                    <div className="col-md-6">
                      <FieldLabel>{ar ? 'الحد الأدنى للمعدل التراكمي' : 'Minimum GPA'}</FieldLabel>
                      <select className="form-select" style={inputStyle}
                        value={form.minGPA}
                        onChange={e => set('minGPA', e.target.value)}>
                        <option value="">{ar ? 'غير مطلوب' : 'No requirement'}</option>
                        <option value="2.0">2.0+</option>
                        <option value="2.5">2.5+</option>
                        <option value="3.0">3.0+</option>
                        <option value="3.5">3.5+</option>
                        <option value="3.75">3.75+</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <FieldLabel>{ar ? 'السنة الدراسية' : 'University Year'}</FieldLabel>
                      <select className="form-select" style={inputStyle}
                        value={form.universityYear}
                        onChange={e => set('universityYear', e.target.value)}>
                        <option value="">{ar ? 'أي سنة' : 'Any year'}</option>
                        <option value="2">{ar ? 'السنة الثانية فأعلى' : '2nd year or above'}</option>
                        <option value="3">{ar ? 'السنة الثالثة فأعلى' : '3rd year or above'}</option>
                        <option value="4">{ar ? 'السنة الرابعة / خريج' : '4th year / Graduate'}</option>
                        <option value="grad">{ar ? 'طالب دراسات عليا' : 'Graduate student'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <FieldLabel>{ar ? 'ملاحظات حول الملفات المطلوبة' : 'Attachment Requirements'}</FieldLabel>
                    <p className="small mb-2" style={{ color: 'var(--muted-foreground)' }}>
                      {ar ? 'هل تطلب من الطالب إرفاق ملفات عند التقديم؟' : 'Do you require students to attach files with their application?'}
                    </p>
                    <textarea
                      className="form-control"
                      style={{ ...inputStyle, resize: 'none' }}
                      rows={3}
                      placeholder={ar
                        ? 'مثال: يرجى إرفاق نماذج من أعمالك السابقة وملف CV'
                        : 'e.g., Please attach portfolio samples and CV'}
                      value={form.attachmentNote}
                      onChange={e => set('attachmentNote', e.target.value)}
                    />
                  </div>

                  <div className="p-3 rounded d-flex align-items-start gap-3" style={{ backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                    <Info style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <p className="small fw-semibold mb-1" style={{ color: 'var(--wesam-blue)' }}>
                        {ar ? 'نصيحة للحصول على أفضل النتائج' : 'Tips for best results'}
                      </p>
                      <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
                        {ar
                          ? 'المهام ذات المتطلبات الواضحة تحصل على طلبات أفضل جودة. حدد توقعاتك بدقة.'
                          : 'Tasks with clear requirements attract higher quality applications. Be specific about your expectations.'}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* STEP 5: Review & Post */}
              {step === 5 && (
                <>
                  <SectionTitle icon={<Shield style={{ width: '18px', height: '18px' }} />}>
                    {ar ? 'مراجعة ونشر المهمة' : 'Review & Post Task'}
                  </SectionTitle>

                  <div className="d-flex flex-column gap-3">
                    {[
                      {
                        label: { en: 'Task Basics', ar: 'الأساسيات' },
                        items: [
                          { key: ar ? 'العنوان' : 'Title', val: form.title },
                          { key: ar ? 'الفئة' : 'Category', val: form.category ? (ar ? CATEGORIES[form.category]?.ar : CATEGORIES[form.category]?.en) : '—' },
                          { key: ar ? 'الصعوبة' : 'Difficulty', val: form.difficulty },
                        ],
                      },
                      {
                        label: { en: 'Scope', ar: 'النطاق' },
                        items: [
                          { key: ar ? 'المهارات' : 'Skills', val: form.skills.join(', ') || '—' },
                          { key: ar ? 'التسليمات' : 'Deliverables', val: `${form.deliverables.length} ${ar ? 'عناصر' : 'items'}` },
                          { key: ar ? 'المراحل' : 'Milestones', val: form.milestones.length > 0 ? `${form.milestones.length}` : ar ? 'لا يوجد' : 'None' },
                        ],
                      },
                      {
                        label: { en: 'Budget & Timeline', ar: 'الميزانية' },
                        items: [
                          { key: ar ? 'الميزانية' : 'Budget', val: form.budget ? `${Number(form.budget).toLocaleString()} SAR` : '—' },
                          { key: ar ? 'الموعد النهائي' : 'Deadline', val: form.deadline || '—' },
                          { key: ar ? 'المراجعات' : 'Revisions', val: form.revisionLimit === 'unlimited' ? (ar ? 'غير محدود' : 'Unlimited') : form.revisionLimit },
                          { key: ar ? 'الخصوصية' : 'Visibility', val: form.visibility === 'public' ? (ar ? 'عام' : 'Public') : (ar ? 'خاص' : 'Private') },
                        ],
                      },
                    ].map((section, i) => (
                      <div key={i} className="p-3 rounded" style={{ backgroundColor: 'var(--wesam-bg)', border: '1px solid var(--border)' }}>
                        <div className="fw-semibold small mb-2 text-uppercase" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.05em' }}>
                          {ar ? section.label.ar : section.label.en}
                        </div>
                        <div className="row g-2">
                          {section.items.map((item, j) => (
                            <div key={j} className="col-md-4">
                              <div className="small" style={{ color: 'var(--muted-foreground)' }}>{item.key}</div>
                              <div className="small fw-medium" style={{ color: 'var(--foreground)' }}>{item.val || '—'}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 rounded d-flex align-items-start gap-3" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                    <CheckCircle style={{ width: '18px', height: '18px', color: 'var(--wesam-green)', flexShrink: 0, marginTop: '2px' }} />
                    <p className="small mb-0" style={{ color: '#065F46' }}>
                      {ar
                        ? 'بالنشر، تؤكد أن هذه المهمة حقيقية وأنك ستلتزم بالدفع عند الإنجاز وفقاً لشروط منصة وسام.'
                        : 'By posting, you confirm this task is genuine and you commit to releasing payment upon completion per Wesam platform terms.'}
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="d-flex align-items-center justify-content-between">
          <button
            type="button"
            onClick={step === 1 ? () => navigate('/company') : prevStep}
            className="btn btn-outline-secondary d-flex align-items-center gap-2 px-4"
            style={{ borderRadius: '0.75rem' }}
          >
            <ArrowLeft style={{ width: '16px', height: '16px' }} />
            {step === 1 ? (ar ? 'إلغاء' : 'Cancel') : (ar ? 'السابق' : 'Previous')}
          </button>

          {step < STEPS.length ? (
            <button
              type="button"
              onClick={nextStep}
              className="btn d-flex align-items-center gap-2 px-4 py-2"
              style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem' }}
            >
              {ar ? 'التالي' : 'Continue'}
              <ArrowRight style={{ width: '16px', height: '16px' }} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="btn d-flex align-items-center gap-2 px-4 py-2"
              style={{ backgroundColor: 'var(--wesam-green)', color: 'white', border: 'none', borderRadius: '0.75rem' }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" />
                  {ar ? 'جاري النشر...' : 'Publishing...'}
                </>
              ) : (
                <>
                  <BarChart2 style={{ width: '16px', height: '16px' }} />
                  {ar ? 'نشر المهمة' : 'Publish Task'}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
