/**
 * MVC MAPPING - Create Task Page (Company)
 * Route: /company/tasks/create (GET/POST)
 * Controller: TaskController@create
 * Model: Task { title, description, skills, budget, deadline, difficulty, category }
 * View: CreateTask.tsx (Bootstrap 5 Form + Cards)
 */

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import {
  Briefcase,
  DollarSign,
  Calendar,
  FileText,
  Tag,
  Clock,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';

export default function CreateTask() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skills: [] as string[],
    budget: '',
    deadline: '',
    difficulty: 'intermediate',
    category: 'web-development',
    estimatedDuration: '1-2',
  });

  const skillOptions = [
    'React',
    'TypeScript',
    'Node.js',
    'UI/UX',
    'Figma',
    'Python',
    'GraphQL',
    'MongoDB',
    'Tailwind CSS',
    'Next.js',
    'Flutter',
    'Swift',
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, submit to backend
    console.log('Task created:', formData);
    navigate('/company');
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="company" />

      <div className="container py-4" style={{ maxWidth: '900px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <button
            onClick={() => navigate('/company')}
            className="btn btn-link p-0 mb-3 d-flex align-items-center gap-2"
            style={{ color: 'var(--wesam-blue)', textDecoration: 'none' }}
          >
            <ArrowLeft style={{ width: '20px', height: '20px' }} />
            {language === 'ar' ? 'العودة إلى لوحة التحكم' : 'Back to Dashboard'}
          </button>
          <h1 className="h3 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'نشر مهمة جديدة' : 'Post a New Task'}
          </h1>
          <p style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar'
              ? 'املأ التفاصيل أدناه لنشر مهمتك والعثور على أفضل الطلاب'
              : 'Fill in the details below to post your task and find the best students'}
          </p>
        </motion.div>

        <form onSubmit={handleSubmit}>
          {/* Task Information Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card border shadow-sm p-4 mb-4"
            style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
          >
            <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
              <Briefcase style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
              {language === 'ar' ? 'معلومات المهمة' : 'Task Information'}
            </h2>

            {/* Task Title */}
            <div className="mb-4">
              <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'عنوان المهمة' : 'Task Title'} *
              </label>
              <input
                type="text"
                className="form-control"
                placeholder={language === 'ar' ? 'مثال: تطوير لوحة تحكم React' : 'e.g., Build a React Dashboard'}
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                style={{
                  borderColor: 'var(--border)',
                  borderRadius: '0.5rem',
                  padding: '0.75rem'
                }}
              />
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'الفئة' : 'Category'} *
              </label>
              <select
                className="form-select"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
                style={{
                  borderColor: 'var(--border)',
                  borderRadius: '0.5rem',
                  padding: '0.75rem'
                }}
              >
                <option value="web-development">{language === 'ar' ? 'تطوير الويب' : 'Web Development'}</option>
                <option value="mobile-development">{language === 'ar' ? 'تطوير التطبيقات' : 'Mobile Development'}</option>
                <option value="ui-ux-design">{language === 'ar' ? 'تصميم UI/UX' : 'UI/UX Design'}</option>
                <option value="graphic-design">{language === 'ar' ? 'التصميم الجرافيكي' : 'Graphic Design'}</option>
                <option value="data-analysis">{language === 'ar' ? 'تحليل البيانات' : 'Data Analysis'}</option>
                <option value="content-writing">{language === 'ar' ? 'كتابة المحتوى' : 'Content Writing'}</option>
              </select>
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'الوصف' : 'Description'} *
              </label>
              <textarea
                className="form-control"
                rows={5}
                placeholder={language === 'ar'
                  ? 'قدم وصفاً مفصلاً للمهمة والمتطلبات والتسليمات...'
                  : 'Provide a detailed description of the task, requirements, and deliverables...'}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                style={{
                  borderColor: 'var(--border)',
                  borderRadius: '0.5rem',
                  padding: '0.75rem'
                }}
              />
            </div>

            {/* Required Skills */}
            <div className="mb-4">
              <label className="form-label fw-medium d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                <Tag style={{ width: '18px', height: '18px' }} />
                {language === 'ar' ? 'المهارات المطلوبة' : 'Required Skills'} *
              </label>
              <div className="d-flex flex-wrap gap-2">
                {skillOptions.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    className={`badge ${formData.skills.includes(skill) ? 'bg-primary' : 'bg-light'}`}
                    onClick={() => handleSkillToggle(skill)}
                    style={{
                      padding: '0.5rem 1rem',
                      fontSize: '0.875rem',
                      cursor: 'pointer',
                      border: formData.skills.includes(skill)
                        ? '2px solid var(--wesam-blue)'
                        : '2px solid var(--border)',
                      backgroundColor: formData.skills.includes(skill)
                        ? 'var(--wesam-blue)'
                        : 'var(--wesam-bg)',
                      color: formData.skills.includes(skill)
                        ? 'white'
                        : 'var(--foreground)',
                      borderRadius: '2rem',
                      transition: 'all 0.2s'
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              {formData.skills.length === 0 && (
                <small className="text-muted">
                  {language === 'ar' ? 'اختر مهارة واحدة على الأقل' : 'Select at least one skill'}
                </small>
              )}
            </div>

            {/* Difficulty Level */}
            <div className="mb-0">
              <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'مستوى الصعوبة' : 'Difficulty Level'} *
              </label>
              <div className="d-flex gap-3">
                {['beginner', 'intermediate', 'advanced'].map((level) => (
                  <div key={level} className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="difficulty"
                      id={`difficulty-${level}`}
                      value={level}
                      checked={formData.difficulty === level}
                      onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    />
                    <label className="form-check-label" htmlFor={`difficulty-${level}`}>
                      {level === 'beginner' && (language === 'ar' ? 'مبتدئ' : 'Beginner')}
                      {level === 'intermediate' && (language === 'ar' ? 'متوسط' : 'Intermediate')}
                      {level === 'advanced' && (language === 'ar' ? 'متقدم' : 'Advanced')}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Budget & Timeline Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card border shadow-sm p-4 mb-4"
            style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
          >
            <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
              <DollarSign style={{ width: '24px', height: '24px', color: 'var(--wesam-green)' }} />
              {language === 'ar' ? 'الميزانية والجدول الزمني' : 'Budget & Timeline'}
            </h2>

            <div className="row g-4">
              {/* Budget */}
              <div className="col-md-6">
                <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                  {language === 'ar' ? 'الميزانية (ريال سعودي)' : 'Budget (SAR)'} *
                </label>
                <div className="input-group">
                  <span className="input-group-text" style={{ borderColor: 'var(--border)' }}>
                    <DollarSign style={{ width: '18px', height: '18px', color: 'var(--muted-foreground)' }} />
                  </span>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="500"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    required
                    min="100"
                    style={{ borderColor: 'var(--border)' }}
                  />
                </div>
                <small className="text-muted">
                  {language === 'ar' ? 'الحد الأدنى: 100 ريال' : 'Minimum: 100 SAR'}
                </small>
              </div>

              {/* Deadline */}
              <div className="col-md-6">
                <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                  {language === 'ar' ? 'الموعد النهائي' : 'Deadline'} *
                </label>
                <div className="input-group">
                  <span className="input-group-text" style={{ borderColor: 'var(--border)' }}>
                    <Calendar style={{ width: '18px', height: '18px', color: 'var(--muted-foreground)' }} />
                  </span>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    style={{ borderColor: 'var(--border)' }}
                  />
                </div>
              </div>

              {/* Estimated Duration */}
              <div className="col-md-6">
                <label className="form-label fw-medium" style={{ color: 'var(--foreground)' }}>
                  {language === 'ar' ? 'المدة المقدرة' : 'Estimated Duration'}
                </label>
                <select
                  className="form-select"
                  value={formData.estimatedDuration}
                  onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })}
                  style={{
                    borderColor: 'var(--border)',
                    borderRadius: '0.5rem',
                    padding: '0.75rem'
                  }}
                >
                  <option value="1-2">{language === 'ar' ? '1-2 أسبوع' : '1-2 weeks'}</option>
                  <option value="2-4">{language === 'ar' ? '2-4 أسابيع' : '2-4 weeks'}</option>
                  <option value="1-2-months">{language === 'ar' ? '1-2 شهر' : '1-2 months'}</option>
                  <option value="2-3-months">{language === 'ar' ? '2-3 أشهر' : '2-3 months'}</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="d-flex gap-3 justify-content-end"
          >
            <button
              type="button"
              onClick={() => navigate('/company')}
              className="btn btn-outline-secondary px-4 py-3"
              style={{ borderRadius: '0.75rem' }}
            >
              {language === 'ar' ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="btn d-flex align-items-center gap-2 px-4 py-3 shadow"
              style={{
                backgroundColor: 'var(--wesam-green)',
                color: 'white',
                borderRadius: '0.75rem',
                border: 'none'
              }}
              disabled={formData.skills.length === 0}
            >
              <CheckCircle style={{ width: '20px', height: '20px' }} />
              {language === 'ar' ? 'نشر المهمة' : 'Post Task'}
            </button>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
