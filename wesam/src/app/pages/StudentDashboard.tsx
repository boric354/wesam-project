/**
 * MVC MAPPING - Student Dashboard
 * Route: /student (GET)
 * Controller: StudentController@dashboard
 * Model: Task[], Application[], Student
 * View: StudentDashboard.tsx (Bootstrap 5 Grid + Cards)
 */

import { useState } from 'react';
import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Navbar } from '../components/Navbar';
import { TaskCard } from '../components/TaskCard';
import { motion } from 'motion/react';
import { Filter, Search, Award, Briefcase, TrendingUp, Clock } from 'lucide-react';
import { tasks } from '../data/mockData';

export default function StudentDashboard() {
  const { t, language } = useLanguage();
  
  // 1. Get the real user data we saved during login
  const user = JSON.parse(localStorage.getItem('user_data') || '{"name": "Student"}');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const allSkills = Array.from(new Set(tasks.flatMap(task => task.skills)));
  const activeTasks = tasks.filter(task => task.status === 'active');

  const filteredTasks = activeTasks.filter(task => {
    const matchesSearch =
      searchQuery === '' ||
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.titleAr.includes(searchQuery);
    const matchesSkill = !selectedSkill || task.skills.includes(selectedSkill);
    return matchesSearch && matchesSkill;
  });

  const stats = [
    {
      label: language === 'ar' ? 'المهام المتاحة' : 'Available Tasks',
      value: activeTasks.length.toString(),
      icon: <Briefcase style={{ width: '24px', height: '24px' }} />,
      gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)',
      route: '/tasks',
    },
    {
      label: language === 'ar' ? 'طلباتي' : 'My Applications',
      value: '3',
      icon: <Clock style={{ width: '24px', height: '24px' }} />,
      gradient: 'linear-gradient(135deg, #F97316, #EA580C)',
      route: '/applications',
    },
    {
      label: language === 'ar' ? 'المكتملة' : 'Completed',
      value: '12',
      icon: <Award style={{ width: '24px', height: '24px' }} />,
      gradient: 'linear-gradient(135deg, #10B981, #059669)',
      route: '/completed',
    },
    {
      label: language === 'ar' ? 'الأرباح' : 'Earnings',
      value: '18,500',
      icon: <TrendingUp style={{ width: '24px', height: '24px' }} />,
      gradient: 'linear-gradient(135deg, #A855F7, #9333EA)',
      suffix: ' ' + t('common.sar'),
      route: '/earnings',
    },
  ];

  return (
    <div className="min-vh-100" style={{ backgroundColor: 'var(--wesam-bg)' }}>
      {/* 2. Passing the real user data to the Navbar */}
      <Navbar variant="dashboard" userRole="student" user={user} />

      <div className="container py-4" style={{ maxWidth: '1200px' }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <h1 className="display-5 fw-bold mb-2" style={{ color: 'var(--foreground)' }}>
            {language === 'ar' ? 'اكتشف الفرص' : 'Discover Opportunities'}
          </h1>
          <p style={{ color: 'var(--muted-foreground)' }}>
            {language === 'ar' ? 'ابحث عن مهام قصيرة تناسب مهاراتك واهتماماتك' : 'Find short-term tasks that match your skills and interests'}
          </p>
        </motion.div>

        <div className="row g-3 mb-4">
          {stats.map((stat, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-3">
              <Link to={stat.route} style={{ textDecoration: 'none' }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card border shadow-sm h-100"
                  style={{ borderColor: 'var(--border)', borderRadius: '0.75rem', cursor: 'pointer' }}
                  whileHover={{ y: -4, boxShadow: '0 0.5rem 1rem rgba(0,0,0,.15)' }}
                >
                  <div className="card-body">
                    <div className="d-flex align-items-start justify-content-between mb-3">
                      <div
                        className="rounded d-flex align-items-center justify-content-center text-white"
                        style={{ width: '48px', height: '48px', background: stat.gradient }}
                      >
                        {stat.icon}
                      </div>
                    </div>
                    <div className="display-6 fw-bold mb-1" style={{ color: 'var(--foreground)' }}>
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="small" style={{ color: 'var(--muted-foreground)' }}>
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              </Link>
            </div>
          ))}
        </div>

        {/* Search, Filter, and Task List sections remain the same... */}
        <div className="d-flex flex-column gap-3">
          {filteredTasks.map((task, index) => (
            <motion.div key={task.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <TaskCard task={task} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}