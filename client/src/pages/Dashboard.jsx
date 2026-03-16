import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from 'recharts';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [loadingA, setLoadingA] = useState(false);
  const [loadingH, setLoadingH] = useState(true);

  useEffect(() => {
    if (user?.careerGoal) {
      setLoadingA(true);
      axios.get(`/api/analysis?role=${encodeURIComponent(user.careerGoal)}`)
        .then(({ data }) => setAnalysis(data))
        .catch(() => {})
        .finally(() => setLoadingA(false));
    }
    axios.get('/api/assessments/history')
      .then(({ data }) => setHistory(data))
      .finally(() => setLoadingH(false));
  }, [user]);

  const totalSkills = user
    ? (user.skills?.technical?.length || 0) + (user.skills?.nonTechnical?.length || 0) + (user.skills?.toolsAndLanguages?.length || 0)
    : 0;

  const passRate = history.length
    ? Math.round((history.filter(h => h.passed).length / history.length) * 100)
    : 0;

  const histChart = history.slice(0, 6).reverse().map(h => ({
    skill: h.skillTested.slice(0, 8),
    score: h.score
  }));

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
          {greeting()}, <span style={{ color: 'var(--primary)' }}>{user?.name?.split(' ')[0]} 👋</span>
        </h1>
        <p className="text-muted">
          {user?.careerGoal
            ? `Working towards: ${user.careerGoal}`
            : 'Set a career goal in your profile to see your personalised analysis.'}
        </p>
      </div>

      {/* Stat Cards */}
      <div className="dashboard-grid">
        <div className="stat-card" onClick={() => navigate('/skills')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon gradient-purple">🛠️</div>
          <div className="stat-info">
            <h3>Total Skills</h3>
            <div className="stat-value">{totalSkills}</div>
            <div className="stat-label">in your profile</div>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/analysis')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon gradient-teal">📊</div>
          <div className="stat-info">
            <h3>Match Score</h3>
            <div className="stat-value" style={{ color: analysis ? (analysis.matchPercentage >= 70 ? 'var(--success)' : analysis.matchPercentage >= 40 ? 'var(--warning)' : 'var(--danger)') : 'var(--text-muted)' }}>
              {loadingA ? '…' : analysis ? `${analysis.matchPercentage}%` : '—'}
            </div>
            <div className="stat-label">{analysis?.readinessLevel || 'Run analysis'}</div>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/assessment')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon gradient-pink">✏️</div>
          <div className="stat-info">
            <h3>Quizzes Taken</h3>
            <div className="stat-value">{history.length}</div>
            <div className="stat-label">{passRate}% pass rate</div>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/recommendations')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon gradient-green">🎓</div>
          <div className="stat-info">
            <h3>Missing Skills</h3>
            <div className="stat-value" style={{ color: 'var(--danger)' }}>
              {analysis
                ? (analysis.missing.technical.length + analysis.missing.nonTechnical.length + analysis.missing.toolsAndLanguages.length)
                : '—'}
            </div>
            <div className="stat-label">to bridge the gap</div>
          </div>
        </div>
      </div>

      <div className="mt-3">
        {/* Quiz history */}
        <div className="card">
          <h3 style={{ marginBottom: '0.5rem' }}>📈 Quiz Scores</h3>
          {loadingH ? <div className="loading-center"><div className="spinner" /></div>
          : histChart.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={histChart}>
                <XAxis dataKey="skill" tick={{ fill: '#8888aa', fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fill: '#8888aa', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} itemStyle={{ color: '#ffffff' }} labelStyle={{ color: '#ffffff' }} formatter={(v) => [`${v}%`, 'Score']} />
                <Bar dataKey="score" radius={[4,4,0,0]}>
                  {histChart.map((entry, i) => (
                    <Cell key={i} fill={entry.score >= 60 ? '#00b894' : '#d63031'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <p style={{ fontSize: '2rem' }}>✏️</p>
              <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>No quizzes taken yet.</p>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/assessment')}>Take a Quiz</button>
            </div>
          )}
        </div>
      </div>

      {/* Priority skills + quick actions */}
      {analysis?.prioritySkills?.length > 0 && (
        <div className="card mt-3">
          <div className="flex-between mb-2">
            <h3>🔥 Top Skills to Learn Next</h3>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/recommendations?skills=${analysis.prioritySkills.join(',')}`)}>
              Get Resources →
            </button>
          </div>
          <div className="chip-row">
            {analysis.prioritySkills.map((s, i) => (
              <span key={s} className="skill-chip" style={{ background: `rgba(253,121,168,${0.2 - i * 0.015})`, color: '#fd79a8', border: '1px solid rgba(253,121,168,0.2)' }}>
                #{i+1} {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Missing Skills */}
      {analysis?.missing && (
        <div className="card mt-3">
          <div className="flex-between mb-2">
            <h3>🎯 Missing Skills Details</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {analysis.missing.technical?.length > 0 && (
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Technical Skills</h4>
                <div className="chip-row">
                  {analysis.missing.technical.map(s => (
                    <span key={s} className="skill-chip skill-chip-missing">{s}</span>
                  ))}
                </div>
              </div>
            )}
            
            {analysis.missing.toolsAndLanguages?.length > 0 && (
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tools & Languages</h4>
                <div className="chip-row">
                  {analysis.missing.toolsAndLanguages.map(s => (
                    <span key={s} className="skill-chip skill-chip-missing">{s}</span>
                  ))}
                </div>
              </div>
            )}
            
            {analysis.missing.nonTechnical?.length > 0 && (
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Soft Skills</h4>
                <div className="chip-row">
                  {analysis.missing.nonTechnical.map(s => (
                    <span key={s} className="skill-chip skill-chip-missing">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Profile completeness nudge */}
      {(!user?.careerGoal || totalSkills === 0) && (
        <div className="card mt-3" style={{ borderColor: 'rgba(108,99,255,0.3)', background: 'rgba(108,99,255,0.06)' }}>
          <h3 style={{ marginBottom: '0.75rem', color: 'var(--primary)' }}>🚀 Complete Your Profile</h3>
          <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
            {!user?.careerGoal && (
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('/profile')}>
                🎯 Set Career Goal
              </button>
            )}
            {totalSkills === 0 && (
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('/skills')}>
                🛠️ Add Your Skills
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
