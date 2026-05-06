/**
 * MVC MAPPING - Student Directory Page (Company)
 * Route: /company/students (GET)
 * Controller: CompanyController@studentDirectory
 * Model: Student[] with skills, ratings, availability
 * View: StudentDirectory.tsx — Searchable talent discovery grid
 */

import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, Star, CheckCircle, MessageSquare, Filter,
  Users, TrendingUp, Award, Briefcase, X,
} from 'lucide-react';
import { students } from '../data/mockData';

const ALL_SKILLS = ['React', 'TypeScript', 'Python', 'Figma', 'UI/UX', 'Data Analysis', 'Machine Learning', 'Adobe XD', 'SQL', 'Excel', 'Social Media', 'SEO', 'Content Writing', 'Branding'];
const UNIVERSITIES = ['All', 'King Saud University', 'KFUPM', 'Princess Nourah University', 'KAUST', 'King Abdulaziz University'];

// Extend mock students with extra data
const EXTENDED_STUDENTS = [
  { ...students[0], bio: 'Full-stack developer specializing in React and modern web technologies. 2 years of freelance experience.', bioAr: 'مطور متكامل متخصص في React وتقنيات الويب الحديثة. سنتان من الخبرة المستقلة.', available: true, responseTime: '< 2h', hourlyRate: 120, badges: ['gold', 'silver'], portfolio: 'github.com/ahmed' },
  { ...students[1], bio: 'Data scientist and ML engineer with expertise in predictive modeling and NLP.', bioAr: 'عالمة بيانات ومهندسة ML متخصصة في النمذجة التنبؤية ومعالجة اللغة الطبيعية.', available: true, responseTime: '< 4h', hourlyRate: 110, badges: ['silver', 'silver'], portfolio: 'kaggle.com/sara' },
  { ...students[2], bio: 'Award-winning graphic designer with a portfolio spanning branding, UI, and illustration.', bioAr: 'مصممة جرافيك حائزة على جوائز. محفظتها تشمل الهوية البصرية وواجهات المستخدم والرسوم التوضيحية.', available: false, responseTime: '< 6h', hourlyRate: 100, badges: ['platinum', 'gold'], portfolio: 'behance.net/noura' },
  { ...students[3], bio: 'Business analytics consultant helping companies turn data into actionable insights.', bioAr: 'مستشار تحليلات أعمال يساعد الشركات في تحويل البيانات إلى رؤى قابلة للتنفيذ.', available: true, responseTime: '< 3h', hourlyRate: 90, badges: ['silver'], portfolio: 'linkedin.com/khalid' },
  { ...students[4], bio: 'Digital marketing specialist with proven results in Saudi market SEO and social campaigns.', bioAr: 'متخصصة في التسويق الرقمي مع نتائج مثبتة في تحسين محركات البحث والحملات الاجتماعية في السوق السعودية.', available: true, responseTime: '< 1h', hourlyRate: 85, badges: ['gold'], portfolio: 'fatima.sa' },
  // Add 3 more students
  { id: 's6', name: 'Omar Al-Rashid', avatar: 'O', university: 'KFUPM', major: 'Electrical Engineering', skills: ['Python', 'MATLAB', 'Data Analysis', 'SQL'], completedTasks: 8, rating: 4.6, bio: 'Engineering graduate specializing in data analysis and automation scripts.', bioAr: 'خريج هندسة متخصص في تحليل البيانات وبرمجة النصوص الآلية.', available: true, responseTime: '< 5h', hourlyRate: 95, badges: ['silver'], portfolio: 'github.com/omar' },
  { id: 's7', name: 'Lina Hamdan', avatar: 'L', university: 'King Abdulaziz University', major: 'Information Systems', skills: ['SEO', 'Content Writing', 'Social Media', 'Canva'], completedTasks: 11, rating: 4.7, bio: 'Content strategist creating bilingual (AR/EN) content for digital brands.', bioAr: 'استراتيجية محتوى تُنشئ محتوى ثنائي اللغة (AR/EN) للعلامات التجارية الرقمية.', available: false, responseTime: '< 8h', hourlyRate: 75, badges: ['gold', 'bronze'], portfolio: 'lina.sa' },
  { id: 's8', name: 'Faris Qureshi', avatar: 'F', university: 'King Saud University', major: 'Software Engineering', skills: ['React Native', 'Node.js', 'TypeScript', 'MongoDB'], completedTasks: 20, rating: 5.0, bio: 'Top-rated mobile developer with 20 completed projects across iOS and Android.', bioAr: 'مطور جوال من أعلى التقييمات مع 20 مشروعاً مكتملاً على iOS وAndroid.', available: true, responseTime: '< 2h', hourlyRate: 140, badges: ['platinum', 'gold', 'silver'], portfolio: 'faris.dev' },
];

const LEVEL_COLORS: Record<string, string> = {
  bronze: '#CD7F32', silver: '#9CA3AF', gold: '#D97706', platinum: '#7C3AED',
};

interface InviteModalState { studentName: string; studentId: string }

export default function StudentDirectory() {
  const { language } = useLanguage();
  const ar = language === 'ar';

  const [search, setSearch] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedUniversity, setSelectedUniversity] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'rating' | 'tasks' | 'rate'>('rating');
  const [inviteModal, setInviteModal] = useState<InviteModalState | null>(null);
  const [inviteMsg, setInviteMsg] = useState('');
  const [inviteSent, setInviteSent] = useState(false);
  const [inviteLoading, setInviteLoading] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  };

  const filtered = EXTENDED_STUDENTS
    .filter(s => {
      const term = search.toLowerCase();
      const nameMatch = s.name.toLowerCase().includes(term) || s.university.toLowerCase().includes(term) || s.major.toLowerCase().includes(term);
      const skillMatch = selectedSkills.length === 0 || selectedSkills.some(sk => s.skills.includes(sk));
      const uniMatch = selectedUniversity === 'All' || s.university === selectedUniversity;
      const availMatch = !availableOnly || s.available;
      return nameMatch && skillMatch && uniMatch && availMatch;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'tasks') return b.completedTasks - a.completedTasks;
      return b.hourlyRate - a.hourlyRate;
    });

  const handleInvite = async () => {
    setInviteLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setInviteLoading(false);
    setInviteSent(true);
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      <Navbar variant="dashboard" userRole="company" />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <h1 className="h4 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
            {ar ? 'مجتمع المواهب' : 'Talent Directory'}
          </h1>
          <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
            {ar ? 'اكتشف الطلاب المهرة وادعوهم للتقدم على مهامك' : 'Discover skilled students and invite them to apply for your tasks'}
          </p>
        </motion.div>

        {/* Stats Row */}
        <div className="row g-3 mb-4">
          {[
            { label: ar ? 'طلاب نشطون' : 'Active Students', val: EXTENDED_STUDENTS.filter(s => s.available).length, color: '#059669', bg: '#F0FDF4', icon: <Users style={{ width: '20px', height: '20px' }} /> },
            { label: ar ? 'متوسط التقييم' : 'Avg. Rating', val: '4.8', color: '#D97706', bg: '#FFFBEB', icon: <Star style={{ width: '20px', height: '20px' }} /> },
            { label: ar ? 'إجمالي المهام المكتملة' : 'Total Tasks Done', val: EXTENDED_STUDENTS.reduce((s, st) => s + st.completedTasks, 0), color: 'var(--wesam-blue)', bg: '#EFF6FF', icon: <CheckCircle style={{ width: '20px', height: '20px' }} /> },
            { label: ar ? 'المهارات المتاحة' : 'Skills Available', val: ALL_SKILLS.length, color: '#7C3AED', bg: '#F5F3FF', icon: <Award style={{ width: '20px', height: '20px' }} /> },
          ].map((s, i) => (
            <div key={i} className="col-6 col-lg-3">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                className="card border shadow-sm p-3 h-100" style={{ borderColor: 'var(--border)', borderRadius: '0.75rem' }}>
                <div className="d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center justify-content-center rounded"
                    style={{ width: '44px', height: '44px', backgroundColor: s.bg, color: s.color, flexShrink: 0 }}>
                    {s.icon}
                  </div>
                  <div>
                    <div className="fw-bold mb-0" style={{ color: 'var(--foreground)', fontSize: '1.15rem' }}>{s.val}</div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>{s.label}</div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="row g-4">
          {/* Filters Sidebar */}
          <div className="col-lg-3">
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="card border shadow-sm p-4" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
              <h3 className="h6 fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--foreground)' }}>
                <Filter style={{ width: '16px', height: '16px' }} />
                {ar ? 'فلتر البحث' : 'Filters'}
              </h3>

              {/* Search */}
              <div className="position-relative mb-4">
                <Search style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', width: '14px', color: 'var(--muted-foreground)' }} />
                <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                  className="form-control form-control-sm ps-4" placeholder={ar ? 'بحث...' : 'Search...'}
                  style={{ borderColor: 'var(--border)', borderRadius: '0.5rem' }} />
              </div>

              {/* Available Only */}
              <div className="form-check mb-4">
                <input className="form-check-input" type="checkbox" id="available" checked={availableOnly} onChange={e => setAvailableOnly(e.target.checked)} />
                <label className="form-check-label small" htmlFor="available" style={{ color: 'var(--foreground)' }}>
                  {ar ? 'متاح فقط' : 'Available only'}
                </label>
              </div>

              {/* Sort */}
              <div className="mb-4">
                <div className="small fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>{ar ? 'ترتيب حسب' : 'Sort by'}</div>
                {[{ key: 'rating', label: { en: 'Rating', ar: 'التقييم' } }, { key: 'tasks', label: { en: 'Tasks Done', ar: 'المهام' } }, { key: 'rate', label: { en: 'Hourly Rate', ar: 'السعر/ساعة' } }].map(s => (
                  <div key={s.key} className="form-check">
                    <input className="form-check-input" type="radio" name="sort" id={`sort-${s.key}`}
                      checked={sortBy === s.key as any} onChange={() => setSortBy(s.key as any)} />
                    <label className="form-check-label small" htmlFor={`sort-${s.key}`} style={{ color: 'var(--foreground)' }}>
                      {ar ? s.label.ar : s.label.en}
                    </label>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="mb-4">
                <div className="small fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>{ar ? 'المهارات' : 'Skills'}</div>
                <div className="d-flex flex-wrap gap-1">
                  {ALL_SKILLS.map(skill => (
                    <button key={skill} onClick={() => toggleSkill(skill)}
                      className="btn btn-sm"
                      style={{
                        borderRadius: '2rem', fontSize: '0.7rem',
                        border: `1px solid ${selectedSkills.includes(skill) ? 'var(--wesam-blue)' : 'var(--border)'}`,
                        backgroundColor: selectedSkills.includes(skill) ? 'var(--wesam-blue)' : 'transparent',
                        color: selectedSkills.includes(skill) ? 'white' : 'var(--muted-foreground)',
                        padding: '2px 8px',
                      }}>
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* University */}
              <div>
                <div className="small fw-semibold mb-2" style={{ color: 'var(--foreground)' }}>{ar ? 'الجامعة' : 'University'}</div>
                <select className="form-select form-select-sm" value={selectedUniversity} onChange={e => setSelectedUniversity(e.target.value)}
                  style={{ borderColor: 'var(--border)', borderRadius: '0.5rem' }}>
                  {UNIVERSITIES.map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
            </motion.div>
          </div>

          {/* Student Grid */}
          <div className="col-lg-9">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="small" style={{ color: 'var(--muted-foreground)' }}>
                {ar ? `${filtered.length} طالب` : `${filtered.length} students`}
                {selectedSkills.length > 0 && (
                  <button onClick={() => setSelectedSkills([])} className="btn btn-link btn-sm p-0 ms-2" style={{ color: 'var(--wesam-blue)', fontSize: '0.75rem' }}>
                    {ar ? 'إزالة الفلاتر' : 'Clear filters'}
                  </button>
                )}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="card border shadow-sm p-5 text-center" style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}>
                <Users style={{ width: '40px', height: '40px', color: 'var(--muted-foreground)', margin: '0 auto 12px' }} />
                <p className="fw-medium mb-0" style={{ color: 'var(--foreground)' }}>{ar ? 'لا يوجد طلاب مطابقون' : 'No students match your filters'}</p>
              </div>
            ) : (
              <div className="row g-3">
                {filtered.map((student, i) => (
                  <div key={student.id} className="col-md-6">
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="card border shadow-sm p-4 h-100"
                      style={{ borderColor: 'var(--border)', borderRadius: '1rem' }}
                    >
                      {/* Header */}
                      <div className="d-flex align-items-start gap-3 mb-3">
                        <div className="d-flex align-items-center justify-content-center rounded-circle fw-bold flex-shrink-0"
                          style={{ width: '52px', height: '52px', background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-green))', color: 'white', fontSize: '1.3rem' }}>
                          {student.name.charAt(0)}
                        </div>
                        <div className="flex-fill">
                          <div className="d-flex align-items-center gap-2 mb-1">
                            <span className="fw-semibold" style={{ color: 'var(--foreground)' }}>{student.name}</span>
                            <span className="badge rounded-pill px-2" style={{
                              backgroundColor: student.available ? '#F0FDF4' : '#F3F4F6',
                              color: student.available ? '#059669' : '#9CA3AF',
                              border: `1px solid ${student.available ? '#BBF7D0' : '#E5E7EB'}`,
                              fontSize: '0.65rem',
                            }}>
                              {student.available ? (ar ? 'متاح' : 'Available') : (ar ? 'مشغول' : 'Busy')}
                            </span>
                          </div>
                          <div className="small" style={{ color: 'var(--muted-foreground)' }}>{student.major} · {student.university}</div>
                        </div>
                        <div className="text-end flex-shrink-0">
                          <div className="fw-semibold small d-flex align-items-center gap-1" style={{ color: '#D97706' }}>
                            <Star style={{ width: '12px', height: '12px', fill: '#D97706' }} />
                            {student.rating}
                          </div>
                          <div style={{ fontSize: '0.68rem', color: 'var(--muted-foreground)' }}>
                            {student.completedTasks} {ar ? 'مهام' : 'tasks'}
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="small mb-3" style={{ color: 'var(--muted-foreground)', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                        {ar ? student.bioAr : student.bio}
                      </p>

                      {/* Skills */}
                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {student.skills.slice(0, 4).map(skill => (
                          <span key={skill} className="badge rounded-pill px-2"
                            style={{ backgroundColor: selectedSkills.includes(skill) ? 'var(--wesam-blue)' : '#EFF6FF', color: selectedSkills.includes(skill) ? 'white' : 'var(--wesam-blue)', fontSize: '0.68rem' }}>
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Badges */}
                      {student.badges && student.badges.length > 0 && (
                        <div className="d-flex gap-1 mb-3">
                          {student.badges.map((b, bi) => (
                            <span key={bi} className="badge px-2" style={{ backgroundColor: LEVEL_COLORS[b] + '20', color: LEVEL_COLORS[b], border: `1px solid ${LEVEL_COLORS[b]}40`, fontSize: '0.65rem' }}>
                              {b}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Footer */}
                      <div className="d-flex align-items-center justify-content-between mt-auto">
                        <div className="small d-flex align-items-center gap-3" style={{ color: 'var(--muted-foreground)' }}>
                          <span>{student.hourlyRate} SAR/hr</span>
                          <span>{student.responseTime}</span>
                        </div>
                        <button onClick={() => { setInviteModal({ studentName: student.name, studentId: student.id }); setInviteSent(false); setInviteMsg(''); }}
                          className="btn btn-sm d-flex align-items-center gap-1"
                          style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.5rem', fontSize: '0.75rem' }}>
                          <MessageSquare style={{ width: '12px', height: '12px' }} />
                          {ar ? 'دعوة' : 'Invite'}
                        </button>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      <AnimatePresence>
        {inviteModal && (
          <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000 }}
            onClick={() => setInviteModal(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-4" style={{ borderRadius: '1rem', maxWidth: '480px', width: '100%' }}
              onClick={e => e.stopPropagation()}>
              {inviteSent ? (
                <div className="text-center py-3">
                  <div className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-3"
                    style={{ width: '64px', height: '64px', backgroundColor: '#F0FDF4' }}>
                    <CheckCircle style={{ width: '32px', height: '32px', color: 'var(--wesam-green)' }} />
                  </div>
                  <h3 className="fw-bold mb-1" style={{ color: '#111827' }}>{ar ? 'تم إرسال الدعوة!' : 'Invitation Sent!'}</h3>
                  <p className="small mb-4" style={{ color: '#6B7280' }}>
                    {ar ? `سيتلقى ${inviteModal.studentName} إشعاراً بدعوتك` : `${inviteModal.studentName} will receive your invitation notification`}
                  </p>
                  <button onClick={() => setInviteModal(null)} className="btn btn-outline-secondary px-4" style={{ borderRadius: '0.75rem' }}>
                    {ar ? 'إغلاق' : 'Close'}
                  </button>
                </div>
              ) : (
                <>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h3 className="fw-bold mb-0" style={{ color: '#111827', fontSize: '1rem' }}>
                      {ar ? `دعوة ${inviteModal.studentName}` : `Invite ${inviteModal.studentName}`}
                    </h3>
                    <button onClick={() => setInviteModal(null)} className="btn btn-link p-0"><X style={{ width: '18px', height: '18px', color: '#9CA3AF' }} /></button>
                  </div>
                  <label className="form-label small fw-medium" style={{ color: '#374151' }}>
                    {ar ? 'رسالة الدعوة' : 'Invitation Message'}
                  </label>
                  <textarea className="form-control mb-4" rows={4}
                    style={{ borderColor: '#E5E7EB', borderRadius: '0.75rem' }}
                    placeholder={ar ? 'اشرح لماذا تريد التعاون مع هذا الطالب وما هي المهمة المتاحة...' : 'Explain why you want to work with this student and what task is available...'}
                    value={inviteMsg} onChange={e => setInviteMsg(e.target.value)} />
                  <div className="d-flex gap-3">
                    <button onClick={() => setInviteModal(null)} className="btn btn-outline-secondary flex-fill" style={{ borderRadius: '0.75rem' }}>
                      {ar ? 'إلغاء' : 'Cancel'}
                    </button>
                    <button onClick={handleInvite} disabled={inviteLoading || !inviteMsg.trim()}
                      className="btn flex-fill d-flex align-items-center justify-content-center gap-2"
                      style={{ backgroundColor: 'var(--wesam-blue)', color: 'white', border: 'none', borderRadius: '0.75rem', fontWeight: 600 }}>
                      {inviteLoading ? <span className="spinner-border spinner-border-sm" /> : <MessageSquare style={{ width: '15px', height: '15px' }} />}
                      {ar ? 'إرسال الدعوة' : 'Send Invitation'}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
