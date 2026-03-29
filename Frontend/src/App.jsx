import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import DashboardHome from './pages/DashboardHome';
import EmployeesPage from './pages/EmployeesPage';
import DepartmentsPage from './pages/DepartmentsPage';
import SalariesPage from './pages/SalariesPage';
import AttendancePage from './pages/AttendancePage';
import HrProcessPage from './pages/HrProcessPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route 
        path="/dashboard" 
        element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
      >
        <Route index element={<DashboardHome />} />
        <Route path="departments" element={<DepartmentsPage />} />
        <Route path="employees" element={<EmployeesPage />} />
        <Route path="salaries" element={<SalariesPage />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="hr-process" element={<HrProcessPage />} />
      </Route>
      {/* Catch-all route for unknown URLs */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
