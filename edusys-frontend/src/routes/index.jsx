import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import PublicLayout from '../layouts/PublicLayout';

// Route Protection
import ProtectedRoute from './ProtectedRoute';

// Lazy-loaded Pages
const Login = React.lazy(() => import('../pages/Login'));
const AdminDashboard = React.lazy(() => import('../pages/AdminDashboard'));
const AdminUserManagement = React.lazy(() => import('../pages/AdminUserManagement'));
const DirectorDashboard = React.lazy(() => import('../pages/DirectorDashboard'));
const DirectorAcademicManagement = React.lazy(() => import('../pages/DirectorAcademicManagement'));
const ProfessorDashboard = React.lazy(() => import('../pages/ProfessorDashboard'));
const LessonPlans = React.lazy(() => import('../pages/LessonPlans'));
const QuestionBank = React.lazy(() => import('../pages/QuestionBank'));
const TestBuilder = React.lazy(() => import('../pages/TestBuilder'));
const AIGrading = React.lazy(() => import('../pages/AIGrading'));
const Gradebook = React.lazy(() => import('../pages/Gradebook'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <h2>Welcome to EduSys</h2> },
        ],
      },
      {
        path: 'admin',
        element: <ProtectedRoute allowedRoles={['Admin']} />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: 'users', element: <AdminUserManagement /> },
        ],
      },
      {
        path: 'director',
        element: <ProtectedRoute allowedRoles={['Director']} />,
        children: [
          { index: true, element: <DirectorDashboard /> },
          { path: 'academic', element: <DirectorAcademicManagement /> },
        ],
      },
      {
        path: 'professor',
        element: <ProtectedRoute allowedRoles={['Professor']} />,
        children: [
          { index: true, element: <ProfessorDashboard /> },
          { path: 'lessons', element: <LessonPlans /> },
          { path: 'questions', element: <QuestionBank /> },
          { path: 'tests', element: <TestBuilder /> },
          { path: 'grading', element: <AIGrading /> },
          { path: 'gradebook', element: <Gradebook /> },
        ],
      },
    ],
  },
  {
    path: '/login',
    element: <PublicLayout />,
    children: [
      { index: true, element: <Login /> },
    ],
  },
]);
