import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import AuthLayout from './components/layout/AuthLayout';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const RoleListPage = lazy(() => import('./pages/RoleListPage'));
const RoleFormPage = lazy(() => import('./pages/RoleFormPage'));
const UserListPage = lazy(() => import('./pages/UserListPage'));
const UserFormPage = lazy(() => import('./pages/UserFormPage'));
const RoleUserListPage = lazy(() => import('./pages/RoleUserListPage'));
const RoleUserFormPage = lazy(() => import('./pages/RoleUserFormPage'));
const ProjectListPage = lazy(() => import('./pages/ProjectListPage'));
const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetailsPage'));
const ProjectFormPage = lazy(() => import('./pages/ProjectFormPage'));
const TaskListPage = lazy(() => import('./pages/TaskListPage'));
const TaskDetailsPage = lazy(() => import('./pages/TaskDetailsPage'));
const TaskFormPage = lazy(() => import('./pages/TaskFormPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));

import './css/design-system.css';
import './css/components.css';
import './css/forms.css';
import './css/pages/landing.css';
import './css/pages/login.css';
import './css/pages/dashboard.css';
import './css/pages/profile.css';
import './css/pages/roles.css';
import './css/pages/users.css';
import './css/pages/role-users.css';
import './css/pages/projects.css';
import './css/pages/project-details.css';
import './css/pages/tasks.css';
import './css/pages/task-details.css';
import './css/pages/reports.css';

import { AppProvider, useApp } from './context/AppContext';

function RouteLoader() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: 'var(--text-secondary)', fontSize: '14px' }}>
      Loading...
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { currentUser } = useApp();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function RoleGate({ allowedRoles, children }) {
  const { currentUser } = useApp();
  if (!currentUser || !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route element={<AuthLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
            </Route>

            <Route element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<ProfilePage />} />

              <Route path="/roles" element={
                <RoleGate allowedRoles={['Admin']}>
                  <RoleListPage />
                </RoleGate>
              } />
              <Route path="/roles/new" element={
                <RoleGate allowedRoles={['Admin']}>
                  <RoleFormPage />
                </RoleGate>
              } />
              <Route path="/roles/:id/edit" element={
                <RoleGate allowedRoles={['Admin']}>
                  <RoleFormPage />
                </RoleGate>
              } />

              <Route path="/users" element={
                <RoleGate allowedRoles={['Admin']}>
                  <UserListPage />
                </RoleGate>
              } />
              <Route path="/users/new" element={
                <RoleGate allowedRoles={['Admin']}>
                  <UserFormPage />
                </RoleGate>
              } />
              <Route path="/users/:id/edit" element={
                <RoleGate allowedRoles={['Admin']}>
                  <UserFormPage />
                </RoleGate>
              } />

              <Route path="/role-users" element={
                <RoleGate allowedRoles={['Admin']}>
                  <RoleUserListPage />
                </RoleGate>
              } />
              <Route path="/role-users/new" element={
                <RoleGate allowedRoles={['Admin']}>
                  <RoleUserFormPage />
                </RoleGate>
              } />
              <Route path="/role-users/:id/edit" element={
                <RoleGate allowedRoles={['Admin']}>
                  <RoleUserFormPage />
                </RoleGate>
              } />

              <Route path="/projects" element={<ProjectListPage />} />
              <Route path="/projects/new" element={
                <RoleGate allowedRoles={['Admin', 'Faculty']}>
                  <ProjectFormPage />
                </RoleGate>
              } />
              <Route path="/projects/:id" element={<ProjectDetailsPage />} />
              <Route path="/projects/:id/edit" element={
                <RoleGate allowedRoles={['Admin', 'Faculty']}>
                  <ProjectFormPage />
                </RoleGate>
              } />

              <Route path="/tasks" element={<TaskListPage />} />
              <Route path="/tasks/new" element={
                <RoleGate allowedRoles={['Admin', 'Faculty']}>
                  <TaskFormPage />
                </RoleGate>
              } />
              <Route path="/tasks/:id" element={<TaskDetailsPage />} />
              <Route path="/tasks/:id/edit" element={
                <RoleGate allowedRoles={['Admin', 'Faculty']}>
                  <TaskFormPage />
                </RoleGate>
              } />

              <Route path="/reports" element={
                <RoleGate allowedRoles={['Admin', 'Faculty', 'Student']}>
                  <ReportsPage />
                </RoleGate>
              } />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
