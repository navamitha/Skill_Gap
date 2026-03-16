import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import ServerStatus from './components/ServerStatus';

import Splash from './pages/Splash';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import SkillInput from './pages/SkillInput';
import Analysis from './pages/Analysis';
import Recommendations from './pages/Recommendations';
import Assessment from './pages/Assessment';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ServerStatus />
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/"         element={<Splash />} />
          <Route path="/welcome"  element={<Welcome />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route path="/dashboard"       element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/profile"         element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/skills"          element={<PrivateRoute><SkillInput /></PrivateRoute>} />
          <Route path="/analysis"        element={<PrivateRoute><Analysis /></PrivateRoute>} />
          <Route path="/recommendations" element={<PrivateRoute><Recommendations /></PrivateRoute>} />
          <Route path="/assessment"      element={<PrivateRoute><Assessment /></PrivateRoute>} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <ToastContainer
          position="bottom-right"
          autoClose={3500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="dark"
          toastStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
