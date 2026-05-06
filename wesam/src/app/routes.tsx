import { createBrowserRouter } from 'react-router';
import { ProtectedRoute } from './components/ProtectedRoute';

// Entry Flow
import Landing from './pages/Landing';
import RoleSelection from './pages/RoleSelection';
import AuthStudent from './pages/AuthStudent';
import AuthCompany from './pages/AuthCompany';
import ForgotPassword from './pages/ForgotPassword';

// Student Pages
import StudentDashboard from './pages/StudentDashboard';
import StudentProfile from './pages/StudentProfile';
import EditStudentProfile from './pages/EditStudentProfile';
import AvailableTasks from './pages/AvailableTasks';
import MyApplications from './pages/MyApplications';
import CompletedTasks from './pages/CompletedTasks';
import Earnings from './pages/Earnings';
import SkillsPassport from './pages/SkillsPassport';
import SITTool from './pages/SITTool';

// Company Pages
import CompanyDashboard from './pages/CompanyDashboard';
import CompanyProfile from './pages/CompanyProfile';
import TaskApproval from './pages/TaskApproval';
import TopStudents from './pages/TopStudents';
import CompletedProjects from './pages/CompletedProjects';
import CreateTask from './pages/CreateTask';
import StudentDirectory from './pages/StudentDirectory';

// Shared Pages
import TaskDetail from './pages/TaskDetail';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import Contact from './pages/Contact';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import Messages from './pages/Messages';
import Onboarding from './pages/Onboarding';

export const router = createBrowserRouter([
  // ── Public Pages ──────────────────────────────────────────────────────────
  { path: '/', Component: Landing },
  { path: '/how-it-works', Component: HowItWorks },
  { path: '/about', Component: About },
  { path: '/contact', Component: Contact },
  { path: '/role-selection', Component: RoleSelection },

  // ── Auth Flow ─────────────────────────────────────────────────────────────
  { path: '/auth/student', Component: AuthStudent },
  { path: '/auth/company', Component: AuthCompany },
  { path: '/forgot-password', Component: ForgotPassword },

  // ── Shared Authenticated Pages ─────────────────────────────────────────────
  // ── Onboarding (accessible after auth) ────────────────────────────────────
  { path: '/onboarding', Component: Onboarding },

  // ── Shared Authenticated Pages ─────────────────────────────────────────────
  { path: '/task/:taskId', Component: TaskDetail },
  { path: '/company/:companyId/profile', Component: CompanyProfile },
  { path: '/settings', Component: Settings },
  { path: '/notifications', Component: Notifications },
  { path: '/messages', Component: Messages },

  // ── Student-Only Routes ────────────────────────────────────────────────────
  {
    element: <ProtectedRoute requiredRole="student" />,
    children: [
      { path: '/tasks', Component: AvailableTasks },
      { path: '/applications', Component: MyApplications },
      { path: '/completed', Component: CompletedTasks },
      { path: '/earnings', Component: Earnings },
      { path: '/sit-tool', Component: SITTool },
      {
        path: '/student',
        children: [
          { index: true, Component: StudentDashboard },
          { path: 'profile', Component: StudentProfile },
          { path: 'profile/edit', Component: EditStudentProfile },
          { path: 'passport', Component: SkillsPassport },
        ],
      },
    ],
  },

  // ── Company-Only Routes ────────────────────────────────────────────────────
  {
    element: <ProtectedRoute requiredRole="company" />,
    children: [
      {
        path: '/company',
        children: [
          { index: true, Component: CompanyDashboard },
          { path: 'tasks/create', Component: CreateTask },
          { path: 'tasks/:taskId/approval', Component: TaskApproval },
          { path: 'top-students', Component: TopStudents },
          { path: 'completed', Component: CompletedProjects },
          { path: 'students', Component: StudentDirectory },
        ],
      },
    ],
  },
]);
