/**
 * MVC MAPPING - Edit Student Profile Page (6-Section Form)
 * Route: /student/profile/edit (GET, PUT)
 * Controller: StudentController@edit, StudentController@update
 * Model: Student { name, bio, university, major, skills, portfolio, experience, contact }
 * View: EditStudentProfile.tsx (Bootstrap 5 Grid + Forms)
 */

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion } from 'motion/react';
import {
  User,
  GraduationCap,
  Briefcase,
  Award,
  Mail,
  Phone,
  Upload,
  Plus,
  X,
  Save,
  ArrowLeft,
  Link as LinkIcon,
  Github,
  Linkedin,
} from 'lucide-react';

export default function EditStudentProfile() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    // Personal Info
    name: 'Ahmed Ali',
    bio: 'Passionate computer science student with focus on web development and UI design',
    profilePicture: null as File | null,

    // Academic Info
    university: 'King Saud University',
    major: 'Computer Science',
    graduationYear: '2026',

    // Skills
    skills: [
      { name: 'React', level: 'expert' },
      { name: 'TypeScript', level: 'intermediate' },
      { name: 'UI Design', level: 'intermediate' },
    ],

    // Portfolio
    portfolio: [
      {
        id: '1',
        title: 'E-commerce Dashboard',
        description: 'Complete admin dashboard for online store',
        link: 'https://github.com/ahmed/ecommerce',
      },
    ],

    // Experience
    experience: [
      {
        id: '1',
        role: 'Frontend Developer Intern',
        company: 'TechVision Saudi',
        duration: '3 months',
        description: 'Built responsive React components for SaaS platform',
      },
    ],

    // Contact
    email: 'ahmed.ali@ksu.edu.sa',
    phone: '+966 50 123 4567',
    linkedin: 'linkedin.com/in/ahmed-ali',
    github: 'github.com/ahmedali',
  });

  const [newSkill, setNewSkill] = useState({ name: '', level: 'beginner' });
  const [newPortfolio, setNewPortfolio] = useState({ title: '', description: '', link: '' });
  const [newExperience, setNewExperience] = useState({ role: '', company: '', duration: '', description: '' });

  const handleSave = () => {
    // Save logic here
    navigate('/student/profile');
  };

  const addSkill = () => {
    if (newSkill.name) {
      setFormData({
        ...formData,
        skills: [...formData.skills, { ...newSkill }],
      });
      setNewSkill({ name: '', level: 'beginner' });
    }
  };

  const removeSkill = (index: number) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index),
    });
  };

  const addPortfolio = () => {
    if (newPortfolio.title) {
      setFormData({
        ...formData,
        portfolio: [...formData.portfolio, { ...newPortfolio, id: Date.now().toString() }],
      });
      setNewPortfolio({ title: '', description: '', link: '' });
    }
  };

  const removePortfolio = (id: string) => {
    setFormData({
      ...formData,
      portfolio: formData.portfolio.filter((p) => p.id !== id),
    });
  };

  const addExperience = () => {
    if (newExperience.role && newExperience.company) {
      setFormData({
        ...formData,
        experience: [...formData.experience, { ...newExperience, id: Date.now().toString() }],
      });
      setNewExperience({ role: '', company: '', duration: '', description: '' });
    }
  };

  const removeExperience = (id: string) => {
    setFormData({
      ...formData,
      experience: formData.experience.filter((e) => e.id !== id),
    });
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '900px' }}>
        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <button
            onClick={() => navigate('/student/profile')}
            className="btn btn-link d-flex align-items-center gap-2 p-0"
            style={{ color: 'var(--muted-foreground)', textDecoration: 'none' }}
          >
            <ArrowLeft style={{ width: '20px', height: '20px' }} />
            {language === 'ar' ? 'العودة' : 'Back'}
          </button>

          <button
            onClick={handleSave}
            className="btn d-flex align-items-center gap-2 px-4 py-3 fw-medium shadow"
            style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', borderRadius: '0.75rem' }}
          >
            <Save style={{ width: '20px', height: '20px' }} />
            {language === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
          </button>
        </div>

        <h1 className="h3 fw-bold mb-4" style={{ color: 'var(--foreground)' }}>
          {language === 'ar' ? 'تعديل الملف الشخصي' : 'Edit Profile'}
        </h1>

        {/* SECTION 1: Personal Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <User style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information'}
          </h2>

          <div className="d-flex flex-column gap-3">
            <div>
              <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="form-control form-control-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              />
            </div>

            <div>
              <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'السيرة الذاتية' : 'Bio'}
              </label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows={4}
                className="form-control form-control-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
                placeholder={language === 'ar' ? 'اكتب نبذة عنك...' : 'Tell us about yourself...'}
              />
            </div>

            <div>
              <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'صورة الملف الشخصي' : 'Profile Picture'}
              </label>
              <div className="d-flex align-items-center gap-3">
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: '80px',
                    height: '80px',
                    background: 'linear-gradient(135deg, var(--wesam-blue) 0%, var(--wesam-green) 100%)',
                    borderRadius: '50%',
                    color: 'white',
                    fontSize: '2rem'
                  }}
                >
                  👨‍💻
                </div>
                <label
                  className="btn px-3 py-2 fw-medium"
                  style={{
                    borderColor: 'var(--wesam-blue)',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    color: 'var(--wesam-blue)',
                    backgroundColor: 'transparent',
                    borderRadius: '0.75rem',
                    cursor: 'pointer'
                  }}
                >
                  <Upload style={{ width: '16px', height: '16px' }} className="me-2" />
                  {language === 'ar' ? 'رفع صورة' : 'Upload Image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="d-none"
                    onChange={(e) => setFormData({ ...formData, profilePicture: e.target.files?.[0] || null })}
                  />
                </label>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SECTION 2: Academic Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <GraduationCap style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'المعلومات الأكاديمية' : 'Academic Information'}
          </h2>

          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'الجامعة' : 'University'}
              </label>
              <input
                type="text"
                value={formData.university}
                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                className="form-control form-control-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'التخصص' : 'Major'}
              </label>
              <input
                type="text"
                value={formData.major}
                onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                className="form-control form-control-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium" style={{ color: 'var(--foreground)' }}>
                {language === 'ar' ? 'سنة التخرج' : 'Graduation Year'}
              </label>
              <select
                value={formData.graduationYear}
                onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                className="form-select form-select-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              >
                {[2024, 2025, 2026, 2027, 2028].map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* SECTION 3: Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Award style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'المهارات' : 'Skills'}
          </h2>

          {/* Existing Skills */}
          <div className="d-flex flex-wrap gap-3 mb-3">
            {formData.skills.map((skill, index) => (
              <div
                key={index}
                className="d-flex align-items-center gap-2 px-3 py-2 border"
                style={{
                  backgroundColor: 'var(--wesam-bg)',
                  borderColor: 'var(--wesam-blue-light)',
                  borderRadius: '0.75rem'
                }}
              >
                <span className="fw-medium" style={{ color: 'var(--wesam-blue)' }}>{skill.name}</span>
                <span style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                  ({skill.level === 'expert' ? (language === 'ar' ? 'خبير' : 'Expert') : skill.level === 'intermediate' ? (language === 'ar' ? 'متوسط' : 'Intermediate') : (language === 'ar' ? 'مبتدئ' : 'Beginner')})
                </span>
                <button
                  onClick={() => removeSkill(index)}
                  className="btn btn-sm rounded-circle p-1"
                  style={{ color: 'var(--wesam-red)' }}
                >
                  <X style={{ width: '16px', height: '16px' }} />
                </button>
              </div>
            ))}
          </div>

          {/* Add New Skill */}
          <div className="d-flex gap-3">
            <input
              type="text"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              placeholder={language === 'ar' ? 'اسم المهارة' : 'Skill name'}
              className="form-control flex-fill"
              style={{ borderColor: 'var(--border)' }}
            />
            <select
              value={newSkill.level}
              onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
              className="form-select"
              style={{ borderColor: 'var(--border)', width: 'auto' }}
            >
              <option value="beginner">{language === 'ar' ? 'مبتدئ' : 'Beginner'}</option>
              <option value="intermediate">{language === 'ar' ? 'متوسط' : 'Intermediate'}</option>
              <option value="expert">{language === 'ar' ? 'خبير' : 'Expert'}</option>
            </select>
            <button
              onClick={addSkill}
              className="btn px-3 py-2"
              style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', borderRadius: '0.75rem' }}
            >
              <Plus style={{ width: '20px', height: '20px' }} />
            </button>
          </div>
        </motion.div>

        {/* SECTION 4: Portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Briefcase style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'الأعمال' : 'Portfolio'}
          </h2>

          {/* Existing Portfolio Items */}
          <div className="d-flex flex-column gap-3 mb-4">
            {formData.portfolio.map((item) => (
              <div key={item.id} className="p-3 border rounded" style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-start justify-content-between mb-2">
                  <div className="flex-fill">
                    <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>{item.title}</h3>
                    <p className="small mb-2" style={{ color: 'var(--muted-foreground)' }}>{item.description}</p>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="small d-inline-flex align-items-center gap-1"
                      style={{ color: 'var(--wesam-blue)', textDecoration: 'none' }}
                    >
                      <LinkIcon style={{ width: '12px', height: '12px' }} />
                      {item.link}
                    </a>
                  </div>
                  <button
                    onClick={() => removePortfolio(item.id)}
                    className="btn btn-sm rounded-circle p-2"
                    style={{ color: 'var(--wesam-red)' }}
                  >
                    <X style={{ width: '16px', height: '16px' }} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Portfolio Item */}
          <div className="d-flex flex-column gap-3 p-3 rounded" style={{ backgroundColor: 'var(--wesam-bg)' }}>
            <input
              type="text"
              value={newPortfolio.title}
              onChange={(e) => setNewPortfolio({ ...newPortfolio, title: e.target.value })}
              placeholder={language === 'ar' ? 'عنوان المشروع' : 'Project title'}
              className="form-control"
              style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
            />
            <textarea
              value={newPortfolio.description}
              onChange={(e) => setNewPortfolio({ ...newPortfolio, description: e.target.value })}
              placeholder={language === 'ar' ? 'وصف المشروع' : 'Project description'}
              rows={2}
              className="form-control"
              style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
            />
            <div className="d-flex gap-3">
              <input
                type="url"
                value={newPortfolio.link}
                onChange={(e) => setNewPortfolio({ ...newPortfolio, link: e.target.value })}
                placeholder={language === 'ar' ? 'رابط المشروع' : 'Project link'}
                className="form-control flex-fill"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              />
              <button
                onClick={addPortfolio}
                className="btn px-4 py-2 fw-medium"
                style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', borderRadius: '0.75rem' }}
              >
                <Plus style={{ width: '20px', height: '20px' }} className="me-1" />
                {language === 'ar' ? 'إضافة' : 'Add'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* SECTION 5: Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Briefcase style={{ width: '24px', height: '24px', color: 'var(--wesam-green)' }} />
            {language === 'ar' ? 'الخبرة العملية' : 'Experience'}
          </h2>

          {/* Existing Experience */}
          <div className="d-flex flex-column gap-3 mb-4">
            {formData.experience.map((exp) => (
              <div key={exp.id} className="p-3 border rounded" style={{ borderColor: 'var(--border)' }}>
                <div className="d-flex align-items-start justify-content-between">
                  <div className="flex-fill">
                    <h3 className="fw-semibold mb-1" style={{ color: 'var(--foreground)', fontSize: '1rem' }}>{exp.role}</h3>
                    <p className="small mb-2" style={{ color: 'var(--muted-foreground)' }}>
                      {exp.company} • {exp.duration}
                    </p>
                    <p className="small mb-0" style={{ color: 'var(--foreground)' }}>{exp.description}</p>
                  </div>
                  <button
                    onClick={() => removeExperience(exp.id)}
                    className="btn btn-sm rounded-circle p-2"
                    style={{ color: 'var(--wesam-red)' }}
                  >
                    <X style={{ width: '16px', height: '16px' }} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Experience */}
          <div className="d-flex flex-column gap-3 p-3 rounded" style={{ backgroundColor: 'var(--wesam-bg)' }}>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  value={newExperience.role}
                  onChange={(e) => setNewExperience({ ...newExperience, role: e.target.value })}
                  placeholder={language === 'ar' ? 'المنصب' : 'Role'}
                  className="form-control"
                  style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  value={newExperience.company}
                  onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                  placeholder={language === 'ar' ? 'الشركة' : 'Company'}
                  className="form-control"
                  style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
                />
              </div>
            </div>
            <input
              type="text"
              value={newExperience.duration}
              onChange={(e) => setNewExperience({ ...newExperience, duration: e.target.value })}
              placeholder={language === 'ar' ? 'المدة (مثال: 3 أشهر)' : 'Duration (e.g., 3 months)'}
              className="form-control"
              style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
            />
            <textarea
              value={newExperience.description}
              onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
              placeholder={language === 'ar' ? 'الوصف' : 'Description'}
              rows={2}
              className="form-control"
              style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
            />
            <button
              onClick={addExperience}
              className="btn px-4 py-2 fw-medium"
              style={{ backgroundColor: 'var(--wesam-green)', color: 'white', borderRadius: '0.75rem' }}
            >
              <Plus style={{ width: '20px', height: '20px' }} className="me-1" />
              {language === 'ar' ? 'إضافة خبرة' : 'Add Experience'}
            </button>
          </div>
        </motion.div>

        {/* SECTION 6: Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card border shadow-sm p-4 mb-4"
          style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
        >
          <h2 className="h5 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <Mail style={{ width: '24px', height: '24px', color: 'var(--wesam-blue)' }} />
            {language === 'ar' ? 'معلومات الاتصال' : 'Contact Information'}
          </h2>

          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small fw-medium d-block" style={{ color: 'var(--foreground)' }}>
                <Mail style={{ width: '16px', height: '16px' }} className="me-2" />
                {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="form-control form-control-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium d-block" style={{ color: 'var(--foreground)' }}>
                <Phone style={{ width: '16px', height: '16px' }} className="me-2" />
                {language === 'ar' ? 'رقم الجوال' : 'Phone'}
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="form-control form-control-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium d-block" style={{ color: 'var(--foreground)' }}>
                <Linkedin style={{ width: '16px', height: '16px' }} className="me-2" />
                LinkedIn
              </label>
              <input
                type="text"
                value={formData.linkedin}
                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                className="form-control form-control-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium d-block" style={{ color: 'var(--foreground)' }}>
                <Github style={{ width: '16px', height: '16px' }} className="me-2" />
                GitHub
              </label>
              <input
                type="text"
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                className="form-control form-control-lg"
                style={{ backgroundColor: 'white', borderColor: 'var(--border)' }}
              />
            </div>
          </div>
        </motion.div>

        {/* Save Button (Bottom) */}
        <div className="d-flex justify-content-end gap-3">
          <button
            onClick={() => navigate('/student/profile')}
            className="btn px-4 py-3 fw-medium"
            style={{
              borderColor: 'var(--border)',
              borderWidth: '2px',
              borderStyle: 'solid',
              color: 'var(--foreground)',
              backgroundColor: 'transparent',
              borderRadius: '0.75rem'
            }}
          >
            {language === 'ar' ? 'إلغاء' : 'Cancel'}
          </button>
          <button
            onClick={handleSave}
            className="btn px-5 py-3 fw-medium shadow d-flex align-items-center gap-2"
            style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', borderRadius: '0.75rem' }}
          >
            <Save style={{ width: '20px', height: '20px' }} />
            {language === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
