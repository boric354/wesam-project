// Mock data for Wesam (وسام) platform - Realistic Examples

export type TaskStatus = 'draft' | 'active' | 'review' | 'approved' | 'rejected' | 'completed' | 'in_progress';
export type ApplicationStatus = 'pending' | 'accepted' | 'rejected' | 'submitted';

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  description: string;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  university: string;
  major: string;
  skills: string[];
  completedTasks: number;
  rating: number;
}

export interface Task {
  id: string;
  companyId: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  skills: string[];
  duration: string;
  reward: number;
  deadline: string;
  status: TaskStatus;
  applicants: number;
  createdAt: string;
  assignedTo?: string; // student ID
  submittedAt?: string;
  completedAt?: string;
}

export interface Application {
  id: string;
  taskId: string;
  studentId: string;
  status: ApplicationStatus;
  coverLetter: string;
  submittedAt: string;
  submittedWork?: string;
  feedback?: string;
}

export const companies: Company[] = [
  {
    id: 'c1',
    name: 'TechVision Saudi',
    logo: '🚀',
    industry: 'Technology',
    description: 'Leading AI and software development company',
  },
  {
    id: 'c2',
    name: 'الابتكار الرقمي',
    logo: '💡',
    industry: 'Digital Innovation',
    description: 'Digital transformation consultancy',
  },
  {
    id: 'c3',
    name: 'Green Energy KSA',
    logo: '🌱',
    industry: 'Renewable Energy',
    description: 'Sustainable energy solutions',
  },
  {
    id: 'c4',
    name: 'FinTech Arabia',
    logo: '💳',
    industry: 'Financial Technology',
    description: 'Modern banking and payment solutions',
  },
  {
    id: 'c5',
    name: 'Creative Studios',
    logo: '🎨',
    industry: 'Design & Creative',
    description: 'Brand design and creative agency',
  },
];

export const students: Student[] = [
  {
    id: 's1',
    name: 'Ahmed Ali',
    avatar: '👨‍💻',
    university: 'King Saud University',
    major: 'Computer Science',
    skills: ['React', 'TypeScript', 'UI Design'],
    completedTasks: 15,
    rating: 4.9,
  },
  {
    id: 's2',
    name: 'Sara Mohamed',
    avatar: '👩‍💻',
    university: 'KFUPM',
    major: 'Software Engineering',
    skills: ['Python', 'Data Analysis', 'Machine Learning'],
    completedTasks: 12,
    rating: 4.8,
  },
  {
    id: 's3',
    name: 'Noura Abdullah',
    avatar: '👩‍🎨',
    university: 'Princess Nourah University',
    major: 'Graphic Design',
    skills: ['Figma', 'Adobe XD', 'Branding'],
    completedTasks: 18,
    rating: 5.0,
  },
  {
    id: 's4',
    name: 'Khalid Mansour',
    avatar: '👨‍💼',
    university: 'KAUST',
    major: 'Business Analytics',
    skills: ['Excel', 'SQL', 'Data Visualization'],
    completedTasks: 10,
    rating: 4.7,
  },
  {
    id: 's5',
    name: 'Fatima Hassan',
    avatar: '👩‍🔬',
    university: 'King Abdulaziz University',
    major: 'Digital Marketing',
    skills: ['Social Media', 'Content Writing', 'SEO'],
    completedTasks: 14,
    rating: 4.8,
  },
];

export const tasks: Task[] = [
  // ACTIVE TASKS
  {
    id: 't1',
    companyId: 'c1',
    title: 'Build Landing Page Component',
    titleAr: 'بناء مكون صفحة هبوط',
    description: 'Create a responsive React component for our new product launch page. Must include animations, mobile optimization, and follow our design system.',
    descriptionAr: 'إنشاء مكون React متجاوب لصفحة إطلاق منتجنا الجديد. يجب أن يتضمن رسوم متحركة وتحسين للجوال واتباع نظام التصميم الخاص بنا.',
    skills: ['React', 'Tailwind CSS', 'Responsive Design'],
    duration: '1 week',
    reward: 1500,
    deadline: '2026-04-25',
    status: 'active',
    applicants: 8,
    createdAt: '2026-04-10',
  },
  {
    id: 't2',
    companyId: 'c2',
    title: 'Market Research Report',
    titleAr: 'تقرير بحث السوق',
    description: 'Conduct comprehensive market analysis for digital transformation trends in Saudi Arabia. Deliver a detailed 20-page report with data visualization.',
    descriptionAr: 'إجراء تحليل السوق الشامل لاتجاهات التحول الرقمي في المملكة العربية السعودية. تسليم تقرير تفصيلي من 20 صفحة مع تصور البيانات.',
    skills: ['Market Research', 'Data Analysis', 'Arabic Writing'],
    duration: '2 weeks',
    reward: 2000,
    deadline: '2026-05-01',
    status: 'review',
    applicants: 5,
    createdAt: '2026-04-08',
    assignedTo: 's4',
    submittedAt: '2026-04-14',
  },
  {
    id: 't3',
    companyId: 'c3',
    title: 'Social Media Content Creation',
    titleAr: 'إنشاء محتوى وسائل التواصل',
    description: 'Design 15 Instagram posts promoting renewable energy awareness. Bilingual content (Arabic/English) required with engaging visuals.',
    descriptionAr: 'تصميم 15 منشور إنستغرام للترويج للوعي بالطاقة المتجددة. مطلوب محتوى ثنائي اللغة مع مرئيات جذابة.',
    skills: ['Graphic Design', 'Canva', 'Copywriting'],
    duration: '5 days',
    reward: 1200,
    deadline: '2026-04-20',
    status: 'active',
    applicants: 12,
    createdAt: '2026-04-12',
  },
  {
    id: 't4',
    companyId: 'c4',
    title: 'API Integration Testing',
    titleAr: 'اختبار تكامل الواجهة البرمجية',
    description: 'Test our payment gateway API integration thoroughly. Document all bugs and create comprehensive test cases using Postman.',
    descriptionAr: 'اختبار تكامل واجهة برمجة بوابة الدفع بشكل شامل. توثيق جميع الأخطاء وإنشاء حالات اختبار شاملة.',
    skills: ['API Testing', 'Postman', 'Documentation'],
    duration: '3 days',
    reward: 800,
    deadline: '2026-04-18',
    status: 'in_progress',
    applicants: 6,
    createdAt: '2026-04-13',
    assignedTo: 's2',
  },
  {
    id: 't5',
    companyId: 'c1',
    title: 'Mobile App UI Mockup',
    titleAr: 'نموذج واجهة تطبيق الجوال',
    description: 'Design high-fidelity mockups for our iOS/Android app. Deliver complete Figma files with design system and component library.',
    descriptionAr: 'تصميم نماذج عالية الدقة لتطبيق iOS/Android. تسليم ملفات Figma كاملة مع نظام التصميم.',
    skills: ['Figma', 'UI/UX Design', 'Mobile Design'],
    duration: '1 week',
    reward: 1800,
    deadline: '2026-04-28',
    status: 'completed',
    applicants: 10,
    createdAt: '2026-04-05',
    assignedTo: 's3',
    completedAt: '2026-04-12',
  },
  {
    id: 't6',
    companyId: 'c5',
    title: 'Logo Design for Startup',
    titleAr: 'تصميم شعار لشركة ناشئة',
    description: 'Create a modern, memorable logo for a tech startup. Provide 3 concepts with variations and source files.',
    descriptionAr: 'إنشاء شعار حديث لا يُنسى لشركة ناشئة تقنية. تقديم 3 مفاهيم مع التنويعات والملفات المصدرية.',
    skills: ['Logo Design', 'Adobe Illustrator', 'Branding'],
    duration: '4 days',
    reward: 1000,
    deadline: '2026-04-22',
    status: 'completed',
    applicants: 15,
    createdAt: '2026-04-06',
    assignedTo: 's3',
    completedAt: '2026-04-10',
  },
  {
    id: 't7',
    companyId: 'c2',
    title: 'Website UI Enhancement',
    titleAr: 'تحسين واجهة الموقع',
    description: 'Improve the user interface of our existing website. Focus on modern design trends and better user experience.',
    descriptionAr: 'تحسين واجهة المستخدم لموقعنا الحالي. التركيز على اتجاهات التصميم الحديثة وتجربة مستخدم أفضل.',
    skills: ['UI Design', 'CSS', 'User Experience'],
    duration: '1 week',
    reward: 1400,
    deadline: '2026-04-26',
    status: 'active',
    applicants: 9,
    createdAt: '2026-04-11',
  },
  {
    id: 't8',
    companyId: 'c4',
    title: 'Mobile App Bug Fix',
    titleAr: 'إصلاح أخطاء تطبيق الجوال',
    description: 'Fix critical bugs in our React Native mobile application. Must have experience with iOS and Android debugging.',
    descriptionAr: 'إصلاح الأخطاء الحرجة في تطبيق React Native للجوال. يجب أن يكون لديك خبرة في تصحيح iOS و Android.',
    skills: ['React Native', 'Debugging', 'Mobile Development'],
    duration: '3 days',
    reward: 900,
    deadline: '2026-04-19',
    status: 'review',
    applicants: 4,
    createdAt: '2026-04-12',
    assignedTo: 's1',
    submittedAt: '2026-04-15',
  },
  {
    id: 't9',
    companyId: 'c3',
    title: 'Dashboard Design',
    titleAr: 'تصميم لوحة التحكم',
    description: 'Create a clean, modern dashboard design for energy monitoring. Include data visualization and responsive layout.',
    descriptionAr: 'إنشاء تصميم لوحة تحكم نظيف وحديث لمراقبة الطاقة. يتضمن تصور البيانات والتخطيط المتجاوب.',
    skills: ['Dashboard Design', 'Data Viz', 'Figma'],
    duration: '1 week',
    reward: 1600,
    deadline: '2026-04-27',
    status: 'completed',
    applicants: 11,
    createdAt: '2026-04-07',
    assignedTo: 's1',
    completedAt: '2026-04-13',
  },
  {
    id: 't10',
    companyId: 'c5',
    title: 'Create React Component Library',
    titleAr: 'إنشاء مكتبة مكونات React',
    description: 'Build a reusable React component library with Storybook documentation. Include buttons, forms, and cards.',
    descriptionAr: 'بناء مكتبة مكونات React قابلة لإعادة الاستخدام مع توثيق Storybook. يتضمن الأزرار والنماذج والبطاقات.',
    skills: ['React', 'Storybook', 'TypeScript'],
    duration: '2 weeks',
    reward: 2200,
    deadline: '2026-05-05',
    status: 'active',
    applicants: 7,
    createdAt: '2026-04-13',
  },
];

export const applications: Application[] = [
  {
    id: 'a1',
    taskId: 't2',
    studentId: 's4',
    status: 'accepted',
    coverLetter: 'I have extensive experience in market research and data analysis with focus on the Saudi market. I have completed similar projects for regional companies.',
    submittedAt: '2026-04-09',
    submittedWork: 'https://example.com/report.pdf',
    feedback: 'Excellent work! Very thorough analysis with actionable insights.',
  },
  {
    id: 'a2',
    taskId: 't1',
    studentId: 's1',
    status: 'pending',
    coverLetter: 'As a React developer with 2 years of experience, I have built numerous responsive landing pages. I specialize in modern UI with smooth animations.',
    submittedAt: '2026-04-11',
  },
  {
    id: 'a3',
    taskId: 't3',
    studentId: 's3',
    status: 'pending',
    coverLetter: 'I specialize in bilingual social media content with experience in environmental campaigns. My portfolio includes work for major Saudi brands.',
    submittedAt: '2026-04-13',
  },
  {
    id: 'a4',
    taskId: 't7',
    studentId: 's1',
    status: 'pending',
    coverLetter: 'I can modernize your website UI with latest design trends while maintaining usability. I have experience with similar redesign projects.',
    submittedAt: '2026-04-12',
  },
  {
    id: 'a5',
    taskId: 't10',
    studentId: 's2',
    status: 'pending',
    coverLetter: 'I have built several component libraries using React and TypeScript. I am proficient with Storybook and modern development practices.',
    submittedAt: '2026-04-14',
  },
  {
    id: 'a6',
    taskId: 't4',
    studentId: 's2',
    status: 'accepted',
    coverLetter: 'Experienced in API testing with Postman and automation. I have tested multiple payment gateways and can provide detailed documentation.',
    submittedAt: '2026-04-13',
  },
  {
    id: 'a7',
    taskId: 't8',
    studentId: 's1',
    status: 'submitted',
    coverLetter: 'Expert in React Native development with strong debugging skills for both iOS and Android platforms.',
    submittedAt: '2026-04-12',
    submittedWork: 'https://example.com/bugfix.zip',
  },
];

// Workflow stages for task approval dashboard
export const workflowStages = [
  { id: 1, key: 'draft', label: 'Draft', labelAr: 'مسودة' },
  { id: 2, key: 'active', label: 'Active', labelAr: 'نشط' },
  { id: 3, key: 'review', label: 'Under Review', labelAr: 'قيد المراجعة' },
  { id: 4, key: 'approval', label: 'Company Approval', labelAr: 'موافقة الشركة' },
  { id: 5, key: 'completed', label: 'Completed', labelAr: 'مكتمل' },
];

// Helper functions
export function getCompanyById(id: string): Company | undefined {
  return companies.find(c => c.id === id);
}

export function getStudentById(id: string): Student | undefined {
  return students.find(s => s.id === id);
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find(t => t.id === id);
}

export function getTasksByCompany(companyId: string): Task[] {
  return tasks.filter(t => t.companyId === companyId);
}

export function getApplicationsByTask(taskId: string): Application[] {
  return applications.filter(a => a.taskId === taskId);
}

export function getApplicationsByStudent(studentId: string): Application[] {
  return applications.filter(a => a.studentId === studentId);
}

export function getStudentActiveTasks(studentId: string): Task[] {
  return tasks.filter(t => t.assignedTo === studentId && (t.status === 'in_progress' || t.status === 'review'));
}

export function getStudentCompletedTasks(studentId: string): Task[] {
  return tasks.filter(t => t.assignedTo === studentId && t.status === 'completed');
}

export function getCompanyPendingReviewTasks(companyId: string): Task[] {
  return tasks.filter(t => t.companyId === companyId && t.status === 'review');
}

export function getCompanyActiveTasks(companyId: string): Task[] {
  return tasks.filter(t => t.companyId === companyId && (t.status === 'active' || t.status === 'in_progress'));
}

export function getCompanyCompletedTasks(companyId: string): Task[] {
  return tasks.filter(t => t.companyId === companyId && t.status === 'completed');
}
