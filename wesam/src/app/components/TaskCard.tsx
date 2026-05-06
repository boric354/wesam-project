/**
 * Component: TaskCard (Bootstrap 5)
 * Used in: Student Dashboard, Company Dashboard
 * Bootstrap Classes: card, badge, d-flex, gap-*
 */

import { Link } from 'react-router';
import { useLanguage } from '../contexts/LanguageContext';
import { Badge } from './Badge';
import { Calendar, Clock, DollarSign, Users } from 'lucide-react';
import type { Task } from '../data/mockData';
import { getCompanyById } from '../data/mockData';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const { language, t } = useLanguage();
  const company = getCompanyById(task.companyId);
  const title = language === 'ar' ? task.titleAr : task.title;
  const description = language === 'ar' ? task.descriptionAr : task.description;

  const statusLabels = {
    draft: t('task.status.draft'),
    active: t('task.status.active'),
    review: t('task.status.review'),
    approved: t('task.status.approved'),
    rejected: t('task.status.rejected'),
    completed: t('task.status.approved'),
  };

  const cardContent = (
    <>
      <div className="d-flex align-items-start justify-content-between mb-3">
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded d-flex align-items-center justify-content-center fs-4"
            style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, var(--wesam-blue), var(--wesam-blue-light))',
            }}
          >
            {company?.logo}
          </div>
          <div>
            <h3 className="fw-semibold mb-0" style={{ fontSize: '1.125rem', color: 'var(--foreground)' }}>
              {title}
            </h3>
            <p className="small mb-0" style={{ color: 'var(--muted-foreground)' }}>
              {company?.name}
            </p>
          </div>
        </div>
        <Badge status={task.status} label={statusLabels[task.status]} />
      </div>

      <p className="mb-3" style={{ color: 'var(--muted-foreground)', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
        {description}
      </p>

      <div className="d-flex flex-wrap gap-2 mb-3">
        {task.skills.map((skill) => (
          <span
            key={skill}
            className="badge rounded-pill px-3 py-2"
            style={{
              backgroundColor: 'var(--wesam-bg)',
              color: 'var(--wesam-blue)',
              fontWeight: 500,
            }}
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="d-flex align-items-center justify-content-between small" style={{ color: 'var(--muted-foreground)' }}>
        <div className="d-flex align-items-center gap-3">
          <span className="d-flex align-items-center gap-1">
            <DollarSign style={{ width: '16px', height: '16px' }} />
            {task.reward} {t('common.sar')}
          </span>
          <span className="d-flex align-items-center gap-1">
            <Clock style={{ width: '16px', height: '16px' }} />
            {task.duration}
          </span>
          <span className="d-flex align-items-center gap-1">
            <Users style={{ width: '16px', height: '16px' }} />
            {task.applicants}
          </span>
        </div>
        <span className="d-flex align-items-center gap-1">
          <Calendar style={{ width: '16px', height: '16px' }} />
          {task.deadline}
        </span>
      </div>
    </>
  );

  // If onClick is provided (for company dashboard), use onClick, otherwise link to detail
  if (onClick) {
    return (
      <div
        onClick={onClick}
        className="card border shadow-sm p-4"
        style={{
          borderColor: 'var(--border)',
          borderRadius: '0.75rem',
          transition: 'box-shadow 0.3s ease',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 0.5rem 1rem rgba(0,0,0,.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 0.125rem 0.25rem rgba(0,0,0,.075)';
        }}
      >
        {cardContent}
      </div>
    );
  }

  return (
    <Link to={`/task/${task.id}`} className="text-decoration-none">
      <div
        className="card border shadow-sm p-4"
        style={{
          borderColor: 'var(--border)',
          borderRadius: '0.75rem',
          transition: 'box-shadow 0.3s ease',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 0.5rem 1rem rgba(0,0,0,.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 0.125rem 0.25rem rgba(0,0,0,.075)';
        }}
      >
        {cardContent}
      </div>
    </Link>
  );
}
