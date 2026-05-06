import { useLanguage } from '../contexts/LanguageContext';
import { Globe } from 'lucide-react';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
      className="btn btn-link text-decoration-none d-flex align-items-center gap-2 px-3 py-2 rounded"
      aria-label="Toggle language"
      style={{ color: 'var(--foreground)' }}
      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--wesam-bg)'}
      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
    >
      <Globe style={{ width: '20px', height: '20px' }} />
      <span className="fw-medium">{language === 'en' ? 'العربية' : 'English'}</span>
    </button>
  );
}
