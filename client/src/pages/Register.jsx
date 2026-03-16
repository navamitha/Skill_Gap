import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setError('');
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      return setError('Please fill in all fields.');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters long.');
    }
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match.');
    }

    setLoading(true);
    try {
      const { data } = await axios.post(
        '/api/auth/register',
        { name: form.name, email: form.email, password: form.password },
        { timeout: 8000 }
      );
      login(data, data.token);
      toast.success("Account created! Let's set up your profile 🚀");
      navigate('/profile');
    } catch (err) {
      let msg = 'Registration failed. Could not connect to the server.';
      if (err.code === 'ECONNABORTED' || err.code === 'ERR_NETWORK' || !err.response) {
        msg = '❌ Server unreachable. Make sure the backend is running:\n  cd server && npm run dev\n\nAlso make sure MongoDB is running: mongod';
      } else if (err.response?.data?.message) {
        msg = err.response.data.message;
      } else if (err.message) {
        msg = err.message;
      }
      setError(msg);
      toast.error(msg.split('\n')[0]);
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
        <h2 className="auth-title">Create your account</h2>
        <p className="auth-sub">Start identifying and bridging your skill gaps</p>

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
            <label className="form-label">Full Name</label>
            <input
              id="reg-name" name="name" type="text" className="form-input"
              placeholder="Aditya Kumar" value={form.name} onChange={handleChange}
              autoComplete="name"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              id="reg-email" name="email" type="email" className="form-input"
              placeholder="you@example.com" value={form.email} onChange={handleChange}
              autoComplete="email"
            />
          </div>
          <div className="two-col">
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                id="reg-password" name="password" type="password" className="form-input"
                placeholder="Min 6 chars" value={form.password} onChange={handleChange}
                autoComplete="new-password"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                id="reg-confirm" name="confirmPassword" type="password" className="form-input"
                placeholder="Repeat password" value={form.confirmPassword} onChange={handleChange}
                autoComplete="new-password"
              />
            </div>
          </div>
          <button
            id="reg-submit" type="submit"
            className="btn btn-primary w-full mt-1"
            disabled={loading}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
                Creating account…
              </span>
            ) : 'Create Account →'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
