/**
 * MVC MAPPING - Skills Passport Page (Student)
 * Route: /student/passport (GET)
 * Controller: StudentController@passport
 * Model: Student + CompletedTask + SkillBadge
 * View: SkillsPassport.tsx — Digital verifiable skill passport
 */

import React, { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award, CheckCircle, Star, Zap, TrendingUp, Download, Share2,
  Lock, ExternalLink, QrCode, Briefcase, Code, Palette, Database,
  PenTool, BarChart2, Globe, Clock, DollarSign, ArrowUpRight, Shield,
  Copy, ChevronRight,
} from 'lucide-react';

interface SkillEntry {
  name: string;
  nameAr: string;
  category: string;
  level: 'bronze' | 'silver' | 'gold' | 'platinum';
  tasksCompleted: number;
  tasksRequired: number;
  verified: boolean;
  earnedDate?: string;
  icon: React.ReactNode;
}

interface PassportTask {
  id: string;
  title: string;
  titleAr: string;
  company: string;
  earned: number;
  date: string;
  skills: string[];
  rating: number;
}

const LEVEL_CONFIG = {
  bronze:   { label: { en: 'Bronze',   ar: 'برونزي' },   color: '#CD7F32', bg: '#FDF3E7', ring: '#FED7AA' },
  silver:   { label: { en: 'Silver',   ar: 'فضي' },     color: '#9CA3AF', bg: '#F3F4F6', ring: '#E5E7EB' },
  gold:     { label: { en: 'Gold',     ar: 'ذهبي' },     color: '#D97706', bg: '#FFFBEB', ring: '#FDE68A' },
  platinum: { label: { en: 'Platinum', ar: 'بلاتيني' }, color: '#7C3AED', bg: '#F5F3FF', ring: '#DDD6FE' },
};

const SKILLS: SkillEntry[] = [
  { name: 'React Development', nameAr: 'تطوير React', category: 'Frontend', level: 'gold', tasksCompleted: 8, tasksRequired: 10, verified: true, earnedDate: '2026-03-15', icon: <Code style={{ width: '16px', height: '16px' }} /> },
  { name: 'UI/UX Design', nameAr: 'تصميم UI/UX', category: 'Design', level: 'platinum', tasksCompleted: 12, tasksRequired: 10, verified: true, earnedDate: '2026-04-01', icon: <Palette style={{ width: '16px', height: '16px' }} /> },
  { name: 'Data Analysis', nameAr: 'تحليل البيانات', category: 'Analytics', level: 'silver', tasksCompleted: 5, tasksRequired: 10, verified: true, earnedDate: '2026-02-20', icon: <BarChart2 style={{ width: '16px', height: '16px' }} /> },
  { name: 'API Integration', nameAr: 'تكامل API', category: 'Backend', level: 'bronze', tasksCompleted: 2, tasksRequired: 10, verified: true, earnedDate: '2026-01-10', icon: <Database style={{ width: '16px', height: '16px' }} /> },
  { name: 'Content Writing', nameAr: 'كتابة المحتوى', category: 'Writing', level: 'gold', tasksCompleted: 9, tasksRequired: 10, verified: true, earnedDate: '2026-03-28', icon: <PenTool style={{ width: '16px', height: '16px' }} /> },
  { name: 'TypeScript', nameAr: 'TypeScript', category: 'Frontend', level: 'silver', tasksCompleted: 4, tasksRequired: 10, verified: false, icon: <Code style={{ width: '16px', height: '16px' }} /> },
  { name: 'Python', nameAr: 'Python', category: 'Backend', level: 'bronze', tasksCompleted: 1, tasksRequired: 10, verified: false, icon: <Code style={{ width: '16px', height: '16px' }} /> },
  { name: 'Market Research', nameAr: 'بحث السوق', category: 'Business', level: 'silver', tasksCompleted: 6, tasksRequired: 10, verified: true, earnedDate: '2026-03-05', icon: <Globe style={{ width: '16px', height: '16px' }} /> },
];

const RECENT_TASKS: PassportTask[] = [
  { id: 't1', title: 'Admin Dashboard', titleAr: 'لوحة تحكم إدارية', company: 'TechVision', earned: 1200, date: '2026-04-01', skills: ['React', 'TypeScript'], rating: 4.9 },
  { id: 't2', title: 'Mobile App UI', titleAr: 'تصميم تطبيق جوال', company: 'DesignPro', earned: 800, date: '2026-03-28', skills: ['Figma', 'UI/UX'], rating: 5.0 },
  { id: 't3', title: 'API Integration', titleAr: 'تكامل API', company: 'DataHub', earned: 1500, date: '2026-03-25', skills: ['Node.js', 'REST API'], rating: 4.8 },
];

const EMPLOYMENT_SCORE = 82;

function LevelBadge({ level, language }: { level: SkillEntry['level']; language: string }) {
  const cfg = LEVEL_CONFIG[level];
  return (
    <span className="badge px-2 py-1 fw-semibold" style={{ backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.ring}`, fontSize: '0.68rem' }}>
      {language === 'ar' ? cfg.label.ar : cfg.label.en}
    </span>
  );
}

export default function SkillsPassport() {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'skills' | 'journey' | 'tasks'>('skills');
  const [showShareModal, setShowShareModal] = useState(false);

  const studentName = 'Ahmed Ali';
  const passportId = 'WSM-2026-A7834';
  const passportUrl = `https://wesam.sa/passport/${passportId}`;

  const verifiedCount = SKILLS.filter(s => s.verified).length;
  const totalEarned = RECENT_TASKS.reduce((s, t) => s + t.earned, 0);

  const handleCopy = () => {
    navigator.clipboard.writeText(passportUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="student" />

      <div className="container py-4" style={{ maxWidth: '1100px' }}>
        {/* Passport Card Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5"
        >
          <div className="card border-0 shadow-lg overflow-hidden" style={{ borderRadius: '1.25rem', background: 'linear-gradient(135deg, #1E3A5F 0%, #1D4ED8 50%, #0891B2 100%)' }}>
            <div className="card-body p-4 p-md-5">
              <div className="row align-items-center g-4">
                {/* Left: Identity */}
                <div className="col-md-7">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <Award style={{ width: '18px', height: '18px', color: '#93C5FD' }} />
                    <span className="small fw-semibold text-uppercase" style={{ color: '#93C5FD', letterSpacing: '0.08em' }}>
                      {ar ? 'جواز المهارات الرقمي' : 'Wesam Digital Skills Passport'}
                    </span>
                  </div>

                  <div className="d-flex align-items-center gap-4 mb-4">
                    <div className="d-flex align-items-center justify-content-center rounded-circle fw-bold flex-shrink-0"
                      style={{ width: '72px', height: '72px', background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '1.8rem', border: '2px solid rgba(255,255,255,0.3)' }}>
                      {studentName.charAt(0)}
                    </div>
                    <div>
                      <h1 className="h3 fw-bold mb-1 text-white">{studentName}</h1>
                      <p className="mb-0" style={{ color: '#93C5FD' }}>King Saud University · Computer Science</p>
                    </div>
                  </div>

                  <div className="row g-3">
                    {[
                      { label: ar ? 'مهارات موثقة' : 'Verified Skills', val: verifiedCount },
                      { label: ar ? 'مهام مكتملة' : 'Tasks Done', val: 15 },
                      { label: ar ? 'إجمالي الأرباح' : 'Total Earned', val: `${totalEarned.toLocaleString()} SAR` },
                    ].map((s, i) => (
                      <div key={i} className="col-4">
                        <div className="text-center p-2 rounded" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                          <div className="fw-bold text-white" style={{ fontSize: '1.1rem' }}>{s.val}</div>
                          <div style={{ fontSize: '0.68rem', color: '#93C5FD' }}>{s.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Passport Details */}
                <div className="col-md-5">
                  <div className="p-4 rounded-3" style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
                    {/* QR Placeholder */}
                    <div className="d-flex align-items-center justify-content-center rounded mb-3"
                      style={{ height: '120px', backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: '0.75rem' }}>
                      <div className="text-center">
                        <QrCode style={{ width: '64px', height: '64px', color: '#1D4ED8' }} />
                        <div className="small fw-semibold mt-1" style={{ color: '#1D4ED8', fontSize: '0.65rem' }}>{passportId}</div>
                      </div>
                    </div>

                    {/* Employment Readiness */}
                    <div className="mb-3">
                      <div className="d-flex justify-content-between small mb-1">
                        <span style={{ color: '#93C5FD' }}>{ar ? 'الجاهزية الوظيفية' : 'Employment Readiness'}</span>
                        <span className="fw-bold text-white">{EMPLOYMENT_SCORE}%</span>
                      </div>
                      <div className="rounded-pill" style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.15)' }}>
                        <div className="rounded-pill h-100"
                          style={{ width: `${EMPLOYMENT_SCORE}%`, background: 'linear-gradient(90deg, #34D399, #10B981)', transition: 'width 1s ease' }} />
                      </div>
                    </div>

                    <div className="d-flex gap-2">
                      <button onClick={() => setShowShareModal(true)}
                        className="btn flex-fill btn-sm d-flex align-items-center justify-content-center gap-1"
                        style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '0.5rem' }}>
                        <Share2 style={{ width: '13px', height: '13px' }} />
                        {ar ? 'مشاركة' : 'Share'}
                      </button>
                      <button className="btn flex-fill btn-sm d-flex align-items-center justify-content-center gap-1"
                        style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '0.5rem' }}>
                        <Download style={{ width: '13px', height: '13px' }} />
                        {ar ? 'تحميل' : 'Download'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Strip */}
            <div className="px-5 py-2 d-flex align-items-center justify-content-between" style={{ backgroundColor: 'rgba(0,0,0,0.25)' }}>
              <div className="d-flex align-items-center gap-2 small" style={{ color: '#93C5FD' }}>
                <Shield style={{ width: '13px', height: '13px' }} />
                {ar ? 'موثق رقمياً بواسطة منصة وسام' : 'Digitally verified by Wesam Platform'}
              </div>
              <span className="small" style={{ color: '#93C5FD', fontFamily: 'monospace' }}>{passportId}</span>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="d-flex gap-2 mb-4 flex-wrap">
          {[
            { key: 'skills' as const, label: { en: 'Skills & Badges', ar: 'المهارات والشارات' } },
            { key: 'journey' as const, label: { en: 'Skill Journey', ar: 'رحلة المهارات' } },
            { key: 'tasks' as const, label: { en: 'Verified Tasks', ar: 'المهام الموثقة' } },
          ].map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className="btn btn-sm"
              style={{
                borderRadius: '2rem', border: `1.5px solid ${activeTab === tab.key ? 'var(--wesam-blue)' : 'var(--border)'}`,
                backgroundColor: activeTab === tab.key ? 'var(--wesam-blue)' : 'white',
                color: activeTab === tab.key ? 'white' : 'var(--muted-foreground)',
                fontWeight: activeTab === tab.key ? 600 : 400,
              }}>
              {ar ? tab.label.ar : tab.label.en}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Skills Tab */}
          {activeTab === 'skills' && (
            <motion.div key="skills" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="row g-3">
                {SKILLS.map((skill, i) => {
                  const cfg = LEVEL_CONFIG[skill.level];
                  const pct = Math.min((skill.tasksCompleted / skill.tasksRequired) * 100, 100);
                  return (
                    <div key={i} className="col-md-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.04 }}
                        className="card border shadow-sm p-4"
                        style={{ borderColor: skill.verified ? cfg.ring : 'var(--border)', borderRadius: '1rem', backgroundColor: skill.verified ? cfg.bg : 'white' }}
                      >
                        <div className="d-flex align-items-start justify-content-between mb-3">
                          <div className="d-flex align-items-center gap-3">
                            <div className="d-flex align-items-center justify-content-center rounded"
                              style={{ width: '44px', height: '44px', backgroundColor: skill.verified ? cfg.bg : 'var(--wesam-bg)', color: skill.verified ? cfg.color : 'var(--muted-foreground)', border: `2px solid ${skill.verified ? cfg.ring : 'var(--border)'}` }}>
                              {skill.icon}
                            </div>
                            <div>
                              <div className="fw-semibold small" style={{ color: 'var(--foreground)' }}>
                                {ar ? skill.nameAr : skill.name}
                              </div>
                              <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>{skill.category}</div>
                            </div>
                          </div>
                          <div className="d-flex align-items-center gap-2">
                            <LevelBadge level={skill.level} language={language} />
                            {skill.verified
                              ? <CheckCircle style={{ width: '16px', height: '16px', color: 'var(--wesam-green)' }} />
                              : <Lock style={{ width: '16px', height: '16px', color: 'var(--muted-foreground)' }} />}
                          </div>
                        </div>

                        <div className="mb-2">
                          <div className="d-flex justify-content-between small mb-1">
                            <span style={{ color: 'var(--muted-foreground)' }}>
                              {skill.tasksCompleted}/{skill.tasksRequired} {ar ? 'مهام' : 'tasks'}
                            </span>
                            <span className="fw-semibold" style={{ color: cfg.color }}>{Math.round(pct)}%</span>
                          </div>
                          <div className="rounded-pill" style={{ height: '6px', backgroundColor: 'var(--border)' }}>
                            <div className="rounded-pill h-100" style={{ width: `${pct}%`, backgroundColor: cfg.color, transition: 'width 0.8s ease' }} />
                          </div>
                        </div>

                        {skill.earnedDate && (
                          <div className="small" style={{ color: 'var(--muted-foreground)', fontSize: '0.7rem' }}>
                            {ar ? `موثق منذ: ${skill.earnedDate}` : `Verified since: ${skill.earnedDate}`}
                          </div>
                        )}
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Journey Tab */}
          {activeTab === 'journey' && (
            <motion.div key="journey" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="card border shadow-sm p-4 mb-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                <h2 className="h6 fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                  <TrendingUp style={{ width: '18px', height: '18px', color: 'var(--wesam-blue)' }} />
                  {ar ? 'رحلتك: من التعلم إلى الكسب' : 'Your Journey: From Learning to Earning'}
                </h2>

                {/* Timeline */}
                <div className="ps-3" style={{ borderLeft: '2px solid var(--border)' }}>
                  {[
                    { icon: <Briefcase />, title: { en: 'Joined Wesam', ar: 'انضمت لوسام' }, desc: { en: 'Created your digital skills passport', ar: 'أنشأت جواز مهاراتك الرقمي' }, date: 'Jan 2026', color: 'var(--wesam-blue)', done: true },
                    { icon: <CheckCircle />, title: { en: 'First Task Completed', ar: 'أول مهمة مكتملة' }, desc: { en: 'API Integration for DataHub — earned Bronze badge', ar: 'تكامل API لـ DataHub — حصلت على شارة برونزية' }, date: 'Jan 2026', color: '#CD7F32', done: true },
                    { icon: <Star />, title: { en: 'Silver Milestone', ar: 'مرحلة الفضة' }, desc: { en: 'Data Analysis skill verified — 5 tasks', ar: 'مهارة تحليل البيانات موثقة — 5 مهام' }, date: 'Feb 2026', color: '#9CA3AF', done: true },
                    { icon: <Award />, title: { en: 'Gold Tier Achieved', ar: 'تحقيق مستوى ذهبي' }, desc: { en: 'React Development & Content Writing at Gold level', ar: 'تطوير React وكتابة المحتوى بمستوى ذهبي' }, date: 'Mar 2026', color: '#D97706', done: true },
                    { icon: <Zap />, title: { en: 'Platinum Unlocked', ar: 'بلاتيني مفتوح' }, desc: { en: 'UI/UX Design reached Platinum — 12 verified tasks', ar: 'تصميم UI/UX وصل للبلاتيني — 12 مهمة موثقة' }, date: 'Apr 2026', color: '#7C3AED', done: true },
                    { icon: <Globe />, title: { en: 'Job Market Ready', ar: 'جاهز لسوق العمل' }, desc: { en: 'Target: 5 platinum skills — currently at 1/5', ar: 'الهدف: 5 مهارات بلاتينية — حالياً 1 من 5' }, date: ar ? 'الهدف القادم' : 'Next Goal', color: 'var(--muted-foreground)', done: false },
                  ].map((step, i) => (
                    <div key={i} className="mb-4 position-relative">
                      <div className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                        style={{ width: '28px', height: '28px', left: '-15px', top: '0', backgroundColor: step.done ? step.color : 'var(--border)', color: step.done ? 'white' : 'var(--muted-foreground)' }}>
                        {React.cloneElement(step.icon as React.ReactElement, { style: { width: '14px', height: '14px' } })}
                      </div>
                      <div className="ms-4">
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <span className="fw-semibold small" style={{ color: step.done ? 'var(--foreground)' : 'var(--muted-foreground)' }}>
                            {ar ? step.title.ar : step.title.en}
                          </span>
                          {!step.done && (
                            <span className="badge" style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', fontSize: '0.65rem' }}>
                              {ar ? 'قادم' : 'Upcoming'}
                            </span>
                          )}
                        </div>
                        <p className="small mb-0" style={{ color: 'var(--muted-foreground)', lineHeight: 1.5 }}>{ar ? step.desc.ar : step.desc.en}</p>
                        <span style={{ fontSize: '0.68rem', color: step.color }}>{step.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Job Match Card */}
              <div className="card border shadow-sm p-4" style={{ borderColor: '#BFDBFE', backgroundColor: '#EFF6FF', borderRadius: '1rem' }}>
                <h3 className="h6 fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--wesam-blue)' }}>
                  <Briefcase style={{ width: '18px', height: '18px' }} />
                  {ar ? 'وظائف تناسب مهاراتك' : 'Jobs That Match Your Skills'}
                </h3>
                <div className="row g-3">
                  {[
                    { title: 'Frontend Developer', titleAr: 'مطور واجهات أمامية', match: 92, company: 'Noon.com' },
                    { title: 'UI/UX Designer', titleAr: 'مصمم UI/UX', match: 88, company: 'STC Solutions' },
                    { title: 'React Engineer', titleAr: 'مهندس React', match: 85, company: 'Mrsool' },
                  ].map((job, i) => (
                    <div key={i} className="col-md-4">
                      <div className="p-3 bg-white rounded shadow-sm">
                        <div className="fw-semibold small mb-1" style={{ color: 'var(--foreground)' }}>{ar ? job.titleAr : job.title}</div>
                        <div className="small mb-2" style={{ color: 'var(--muted-foreground)' }}>{job.company}</div>
                        <div className="d-flex align-items-center gap-2">
                          <div className="flex-fill rounded-pill" style={{ height: '5px', backgroundColor: '#E5E7EB' }}>
                            <div className="rounded-pill h-100" style={{ width: `${job.match}%`, backgroundColor: 'var(--wesam-green)' }} />
                          </div>
                          <span className="fw-bold small" style={{ color: 'var(--wesam-green)', whiteSpace: 'nowrap' }}>{job.match}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Tasks Tab */}
          {activeTab === 'tasks' && (
            <motion.div key="tasks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="card border shadow-sm" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                <div className="p-4 border-bottom" style={{ borderColor: 'var(--border)' }}>
                  <h2 className="h6 fw-bold mb-0" style={{ color: 'var(--foreground)' }}>
                    {ar ? 'المهام الموثقة في الجواز' : 'Tasks Recorded in Passport'}
                  </h2>
                </div>
                <div className="table-responsive">
                  <table className="table mb-0">
                    <thead style={{ backgroundColor: 'var(--wesam-bg)' }}>
                      <tr>
                        {[ar ? 'المهمة' : 'Task', ar ? 'الشركة' : 'Company', ar ? 'المهارات' : 'Skills', ar ? 'الأرباح' : 'Earned', ar ? 'التقييم' : 'Rating', ar ? 'الحالة' : 'Status'].map((h, i) => (
                          <th key={i} className="py-3 px-4 small fw-semibold" style={{ color: 'var(--muted-foreground)', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_TASKS.map((task, i) => (
                        <tr key={task.id} style={{ borderColor: 'var(--border)' }}>
                          <td className="py-3 px-4">
                            <Link to={`/task/${task.id}`} className="fw-semibold small d-flex align-items-center gap-1"
                              style={{ color: 'var(--wesam-blue)', textDecoration: 'none' }}>
                              {ar ? task.titleAr : task.title}
                              <ArrowUpRight style={{ width: '12px', height: '12px' }} />
                            </Link>
                          </td>
                          <td className="py-3 px-4 small" style={{ color: 'var(--muted-foreground)' }}>{task.company}</td>
                          <td className="py-3 px-4">
                            <div className="d-flex flex-wrap gap-1">
                              {task.skills.map(s => (
                                <span key={s} className="badge rounded-pill px-2" style={{ backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', fontSize: '0.65rem' }}>{s}</span>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 px-4 fw-semibold small" style={{ color: 'var(--wesam-green)' }}>{task.earned.toLocaleString()} SAR</td>
                          <td className="py-3 px-4">
                            <div className="d-flex align-items-center gap-1 small" style={{ color: '#D97706' }}>
                              <Star style={{ width: '12px', height: '12px', fill: '#D97706' }} />
                              {task.rating}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="badge" style={{ backgroundColor: '#F0FDF4', color: '#059669', border: '1px solid #BBF7D0', fontSize: '0.7rem' }}>
                              <CheckCircle style={{ width: '10px', height: '10px' }} className="me-1" />
                              {ar ? 'موثق' : 'Verified'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000 }}
            onClick={() => setShowShareModal(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-4" style={{ borderRadius: '1rem', maxWidth: '480px', width: '100%' }}
              onClick={e => e.stopPropagation()}>
              <h3 className="fw-bold mb-1" style={{ color: '#111827' }}>{ar ? 'مشاركة جواز المهارات' : 'Share Skills Passport'}</h3>
              <p className="small mb-4" style={{ color: '#6B7280' }}>
                {ar ? 'شارك رابط جوازك الرقمي مع الشركات وأصحاب العمل' : 'Share your digital passport link with companies and employers'}
              </p>
              <div className="d-flex gap-2 mb-4">
                <input readOnly value={passportUrl} className="form-control form-control-sm" style={{ borderColor: '#E5E7EB', fontFamily: 'monospace', fontSize: '0.8rem' }} />
                <button onClick={handleCopy} className="btn btn-sm px-3"
                  style={{ backgroundColor: copied ? 'var(--wesam-green)' : 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.5rem', whiteSpace: 'nowrap' }}>
                  {copied ? <CheckCircle style={{ width: '14px', height: '14px' }} /> : <Copy style={{ width: '14px', height: '14px' }} />}
                </button>
              </div>
              <div className="d-flex align-items-center gap-2 p-3 rounded mb-4" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <Shield style={{ width: '16px', height: '16px', color: 'var(--wesam-green)', flexShrink: 0 }} />
                <p className="small mb-0" style={{ color: '#065F46' }}>
                  {ar ? 'المهارات الموثقة فقط تظهر للشركات — بياناتك الشخصية خاصة' : 'Only verified skills are visible to companies — your personal data stays private'}
                </p>
              </div>
              <button onClick={() => setShowShareModal(false)} className="btn btn-outline-secondary w-100" style={{ borderRadius: '0.75rem' }}>
                {ar ? 'إغلاق' : 'Close'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

