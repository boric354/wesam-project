import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'ar';
type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Comprehensive bilingual translations for Wesam
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'nav.dashboard': 'Dashboard',
    'nav.tasks': 'Tasks',
    'nav.applications': 'Applications',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',

    // Landing Page
    'landing.hero.title': 'Connect Students with Real Opportunities',
    'landing.hero.subtitle': 'Wesam bridges the gap between ambitious students and innovative companies through micro-internships',
    'landing.cta.student': 'Find Tasks',
    'landing.cta.company': 'Post Task',
    'landing.feature.1.title': 'Quick Projects',
    'landing.feature.1.desc': 'Short-term tasks perfect for student schedules',
    'landing.feature.2.title': 'Build Portfolio',
    'landing.feature.2.desc': 'Earn verified badges for your achievements',
    'landing.feature.3.title': 'Get Rewarded',
    'landing.feature.3.desc': 'Competitive compensation for your work',

    // Auth
    'auth.student.title': 'Students',
    'auth.student.subtitle': 'Start your career journey',
    'auth.company.title': 'Companies',
    'auth.company.subtitle': 'Find talented students',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.login': 'Login',
    'auth.signup': 'Sign Up',
    'auth.or': 'or',
    'auth.forgot': 'Forgot password?',

    // Dashboard
    'dashboard.welcome': 'Welcome back',
    'dashboard.stats.active': 'Active Tasks',
    'dashboard.stats.completed': 'Completed',
    'dashboard.stats.pending': 'Pending Review',
    'dashboard.stats.students': 'Top Students',

    // Tasks
    'task.create': 'Create Task',
    'task.title': 'Task Title',
    'task.description': 'Description',
    'task.duration': 'Duration',
    'task.reward': 'Reward',
    'task.deadline': 'Deadline',
    'task.skills': 'Required Skills',
    'task.apply': 'Apply Now',
    'task.submit': 'Submit Work',
    'task.approve': 'Approve & Release Payment',
    'task.revision': 'Request Revision',
    'task.status.draft': 'Draft',
    'task.status.active': 'Active',
    'task.status.review': 'Under Review',
    'task.status.approved': 'Approved',
    'task.status.rejected': 'Rejected',

    // Workflow
    'workflow.stage.1': 'Draft',
    'workflow.stage.2': 'Active',
    'workflow.stage.3': 'Under Review',
    'workflow.stage.4': 'Company Approval',
    'workflow.stage.5': 'Completed',

    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.view': 'View',
    'common.filter': 'Filter',
    'common.search': 'Search',
    'common.sar': 'SAR',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.contact': 'تواصل معنا',
    'nav.login': 'تسجيل الدخول',
    'nav.signup': 'إنشاء حساب',
    'nav.dashboard': 'لوحة التحكم',
    'nav.tasks': 'المهام',
    'nav.applications': 'الطلبات',
    'nav.profile': 'الملف الشخصي',
    'nav.logout': 'تسجيل الخروج',

    // Landing Page
    'landing.hero.title': 'نربط الطلاب بفرص حقيقية',
    'landing.hero.subtitle': 'وسام تجسر الفجوة بين الطلاب الطموحين والشركات المبتكرة من خلال التدريبات القصيرة',
    'landing.cta.student': 'ابحث عن مهام',
    'landing.cta.company': 'أضف مهمة',
    'landing.feature.1.title': 'مشاريع سريعة',
    'landing.feature.1.desc': 'مهام قصيرة المدى مناسبة لجداول الطلاب',
    'landing.feature.2.title': 'بناء السيرة',
    'landing.feature.2.desc': 'احصل على شارات موثقة لإنجازاتك',
    'landing.feature.3.title': 'احصل على المكافأة',
    'landing.feature.3.desc': 'تعويض تنافسي لعملك',

    // Auth
    'auth.student.title': 'الطلاب',
    'auth.student.subtitle': 'ابدأ رحلتك المهنية',
    'auth.company.title': 'الشركات',
    'auth.company.subtitle': 'ابحث عن طلاب موهوبين',
    'auth.email': 'البريد الإلكتروني',
    'auth.password': 'كلمة المرور',
    'auth.login': 'تسجيل الدخول',
    'auth.signup': 'إنشاء حساب',
    'auth.or': 'أو',
    'auth.forgot': 'نسيت كلمة المرور؟',

    // Dashboard
    'dashboard.welcome': 'مرحباً بعودتك',
    'dashboard.stats.active': 'المهام النشطة',
    'dashboard.stats.completed': 'المكتملة',
    'dashboard.stats.pending': 'قيد المراجعة',
    'dashboard.stats.students': 'أفضل الطلاب',

    // Tasks
    'task.create': 'إنشاء مهمة',
    'task.title': 'عنوان المهمة',
    'task.description': 'الوصف',
    'task.duration': 'المدة',
    'task.reward': 'المكافأة',
    'task.deadline': 'الموعد النهائي',
    'task.skills': 'المهارات المطلوبة',
    'task.apply': 'تقدم الآن',
    'task.submit': 'إرسال العمل',
    'task.approve': 'الموافقة وإصدار الدفع',
    'task.revision': 'طلب مراجعة',
    'task.status.draft': 'مسودة',
    'task.status.active': 'نشط',
    'task.status.review': 'قيد المراجعة',
    'task.status.approved': 'موافق عليه',
    'task.status.rejected': 'مرفوض',

    // Workflow
    'workflow.stage.1': 'مسودة',
    'workflow.stage.2': 'نشط',
    'workflow.stage.3': 'قيد المراجعة',
    'workflow.stage.4': 'موافقة الشركة',
    'workflow.stage.5': 'مكتمل',

    // Common
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.delete': 'حذف',
    'common.edit': 'تعديل',
    'common.view': 'عرض',
    'common.filter': 'تصفية',
    'common.search': 'بحث',
    'common.sar': 'ريال',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('wesam-language', lang);
    } catch (error) {
      // localStorage not available
      console.log('localStorage not available');
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  useEffect(() => {
    // Load saved language preference
    try {
      const savedLang = localStorage.getItem('wesam-language') as Language;
      if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
        setLanguageState(savedLang);
      }
    } catch (error) {
      // localStorage not available, use default
      console.log('localStorage not available, using default language');
    }
  }, []);

  useEffect(() => {
    // Apply direction to document
    try {
      if (typeof document !== 'undefined') {
        document.documentElement.dir = direction;
        document.documentElement.lang = language;
      }
    } catch (error) {
      // document not available
      console.log('document not available');
    }
  }, [language, direction]);

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
