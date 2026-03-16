import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Welcome = () => {
  const { token } = useAuth();
  
  // If user is already logged in, skip the welcome page
  if (token) return <Navigate to="/dashboard" replace />;

  return (
    <div className="auth-page">
      <div className="auth-card animate-in" style={{ textAlign: 'center', padding: '3.5rem 2.5rem' }}>
        <div className="auth-logo mb-2">
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>👋</span>
          <h1>Welcome</h1>
        </div>
        
        <h2 className="auth-title mb-1" style={{ fontSize: '1.25rem' }}>Skill Gap Analysis Platform</h2>
        <p className="auth-sub mb-3">Discover your potential, find your missing skills, and land your dream job with personalized learning paths.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2.5rem' }}>
          <Link to="/login" className="btn btn-primary w-full" style={{ padding: '0.9rem', fontSize: '1rem' }}>
            Login to your account
          </Link>
          <Link to="/register" className="btn btn-secondary w-full" style={{ padding: '0.9rem', fontSize: '1rem' }}>
            Create a new account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
