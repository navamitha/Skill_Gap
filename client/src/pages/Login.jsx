import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setError('');
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Please fill in both email and password.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/login', form, { timeout: 8000 });
      login(data, data.token);
      toast.success(`Welcome back, ${data.name}! 🎉`);
      navigate('/dashboard');
    } catch (err) {
      // Extract the most helpful error message available
      let msg = 'Could not connect to the server.';
      if (err.code === 'ECONNABORTED' || err.code === 'ERR_NETWORK') {
        msg = '❌ Server unreachable. Make sure the backend is running:\n  cd server && npm run dev';
      } else if (err.response?.data?.message) {
        msg = err.response.data.message;
      } else if (err.message) {
        msg = err.message;
      }
      setError(msg);
      toast.error(msg.split('\n')[0]); // show first line in toast
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card animate-in">
        <div className="auth-logo">
          <h1>⚡ SkillGap</h1>
          <p>Skill Gap Analysis Platform</p>
        </div>
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-sub">Sign in to continue your learning journey</p>

        {error && (
          <div style={{
            background: 'rgba(214,48,49,0.12)', border: '1px solid rgba(214,48,49,0.3)',
            borderRadius: '8px', padding: '0.75rem 1rem', marginBottom: '1rem',
            color: '#ff7675', fontSize: '0.85rem', lineHeight: 1.5, whiteSpace: 'pre-line'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              id="login-email" name="email" type="email" className="form-input"
              placeholder="you@example.com" value={form.email} onChange={handleChange}
              autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              id="login-password" name="password" type="password" className="form-input"
              placeholder="••••••••" value={form.password} onChange={handleChange}
              autoComplete="current-password"
            />
          </div>
          <button
            id="login-submit" type="submit"
            className="btn btn-primary w-full mt-2"
            disabled={loading}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                Signing in…
              </span>
            ) : 'Sign In →'}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
