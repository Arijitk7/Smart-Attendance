import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MarkAttendance from './pages/MarkAttendance';
import BulkAttendance from './pages/BulkAttendance';
import ManageSubjects from './pages/ManageSubjects';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<PrivateRoute />}>
            <Route element={<Layout><Dashboard /></Layout>} path="/dashboard" />
            <Route element={<Layout><BulkAttendance /></Layout>} path="/attendance/bulk" />
            <Route element={<Layout><MarkAttendance /></Layout>} path="/attendance/mark" />
            <Route element={<Layout><ManageSubjects /></Layout>} path="/subjects" />
            <Route element={<Layout><Reports /></Layout>} path="/attendance/reports" />
            <Route element={<Layout><Profile /></Layout>} path="/profile" />
          </Route>

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
