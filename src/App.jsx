import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Attendance from './pages/Attendance';
import Payroll from './pages/Payroll';
import Rewards from './pages/Rewards';
import Leaves from './pages/Leaves';
import Projects from './pages/Projects';
import Procurement from './pages/Procurement';
import Awards from './pages/Awards';
import Departments from './pages/Departments';
import Loans from './pages/Loans';
import NoticeBoard from './pages/NoticeBoard';
import Recruitment from './pages/Recruitment';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function App() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/dashboard"
        element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
      />
      <Route
        path="/employees"
        element={isAuthenticated ? <Employees /> : <Navigate to="/login" />}
      />
      <Route
        path="/attendance"
        element={isAuthenticated ? <Attendance /> : <Navigate to="/login" />}
      />
      <Route
        path="/payroll"
        element={isAuthenticated ? <Payroll /> : <Navigate to="/login" />}
      />
      <Route
        path="/rewards"
        element={isAuthenticated ? <Rewards /> : <Navigate to="/login" />}
      />
      <Route
        path="/leaves"
        element={isAuthenticated ? <Leaves /> : <Navigate to="/login" />}
      />
      <Route
        path="/projects"
        element={isAuthenticated ? <Projects /> : <Navigate to="/login" />}
      />
      <Route
        path="/procurement"
        element={isAuthenticated ? <Procurement /> : <Navigate to="/login" />}
      />
      <Route
        path="/awards"
        element={isAuthenticated ? <Awards /> : <Navigate to="/login" />}
      />
      <Route
        path="/departments"
        element={isAuthenticated ? <Departments /> : <Navigate to="/login" />}
      />
      <Route
        path="/loans"
        element={isAuthenticated ? <Loans /> : <Navigate to="/login" />}
      />
      <Route
        path="/notice-board"
        element={isAuthenticated ? <NoticeBoard /> : <Navigate to="/login" />}
      />
      <Route
        path="/recruitment"
        element={isAuthenticated ? <Recruitment /> : <Navigate to="/login" />}
      />
      <Route
        path="/reports"
        element={isAuthenticated ? <Reports /> : <Navigate to="/login" />}
      />
      <Route
        path="/settings"
        element={isAuthenticated ? <Settings /> : <Navigate to="/login" />}
      />
      <Route
        path="/"
        element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />}
      />
    </Routes>
  );
}

export default App;
