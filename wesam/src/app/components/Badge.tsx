/**
 * Component: Badge (Bootstrap 5)
 * Used in: TaskCard, Dashboards
 * Bootstrap Classes: badge
 */

import type { TaskStatus } from '../data/mockData';

interface BadgeProps {
  status: TaskStatus | 'pending' | 'accepted' | 'rejected';
  label: string;
  size?: 'sm' | 'md';
}

export function Badge({ status, label, size = 'md' }: BadgeProps) {
  const statusStyles = {
    draft: { backgroundColor: '#F3F4F6', color: '#374151', borderColor: '#D1D5DB' },
    active: { backgroundColor: '#EFF6FF', color: 'var(--wesam-blue)', borderColor: 'var(--wesam-blue-light)' },
    review: { backgroundColor: '#FFF7ED', color: 'var(--wesam-orange)', borderColor: 'var(--wesam-orange)' },
    approved: { backgroundColor: '#ECFDF5', color: 'var(--wesam-green)', borderColor: 'var(--wesam-green)' },
    completed: { backgroundColor: '#ECFDF5', color: 'var(--wesam-green)', borderColor: 'var(--wesam-green)' },
    rejected: { backgroundColor: '#FEF2F2', color: 'var(--wesam-red)', borderColor: 'var(--wesam-red)' },
    pending: { backgroundColor: '#FFF7ED', color: 'var(--wesam-orange)', borderColor: 'var(--wesam-orange)' },
    accepted: { backgroundColor: '#ECFDF5', color: 'var(--wesam-green)', borderColor: 'var(--wesam-green)' },
  };

  const sizeClasses = {
    sm: 'px-2 py-1',
    md: 'px-3 py-2',
  };

  const fontSize = {
    sm: '0.75rem',
    md: '0.875rem',
  };

  return (
    <span
      className={`badge rounded-pill border d-inline-flex align-items-center ${sizeClasses[size]}`}
      style={{
        ...statusStyles[status],
        fontWeight: 500,
        fontSize: fontSize[size],
      }}
    >
      {label}
    </span>
  );
}
