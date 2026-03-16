import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, LabelList
} from 'recharts';

const ReadinessBadge = ({ level }) => {
  const map = {
    'Job Ready': 'badge-success',
    'Intermediate': 'badge-info',
    'Developing': 'badge-warning',
    'Beginner': 'badge-danger'
  };
  return <span className={`badge ${map[level] || 'badge-muted'}`}>{level}</span>;
};

const Analysis = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rolesLoading, setRolesLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/analysis/roles')
      .then(({ data }) => { setRoles(data); setRolesLoading(false); })
      .catch(() => setRolesLoading(false));
    if (user?.careerGoal) setSelectedRole(user.careerGoal);
  }, [user]);

  const runAnalysis = async () => {
    if (!selectedRole) return toast.error('Please select a role to analyse');
    setLoading(true);
    setResult(null);
    try {
      const { data } = await axios.get(`/api/analysis?role=${encodeURIComponent(selectedRole)}`);
      setResult(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="page-container">
      <h1 className="section-title">Skill <span>Gap Analysis</span></h1>

      {/* Role Selector */}
      <div className="card mb-3 animate-in">
        <h3 style={{ marginBottom: '1rem' }}>🎯 Select Career Role to Analyse</h3>
        {rolesLoading ? <div className="spinner" /> : (
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ flex: 1, minWidth: '250px', marginBottom: 0 }}>
              <label className="form-label">Target Role</label>
              <select className="form-select" value={selectedRole} onChange={e => setSelectedRole(e.target.value)}>
                <option value="">-- Select a role --</option>
                {roles.map(r => (
                  <option key={r._id} value={r.title}>{r.title} — {r.demandLevel} Demand</option>
                ))}
              </select>
            </div>
            <button id="run-analysis" className="btn btn-primary" onClick={runAnalysis} disabled={loading}>
              {loading ? 'Analysing…' : '🔍 Run Analysis'}
            </button>
          </div>
        )}
        {user?.skills && (
          <p className="text-muted mt-2" style={{ fontSize: '0.8rem' }}>
            You have {(user.skills.technical?.length || 0) + (user.skills.nonTechnical?.length || 0) + (user.skills.toolsAndLanguages?.length || 0)} total skills on record.
            {!user.careerGoal && <span style={{ color: 'var(--warning)' }}> ⚠️ Set a career goal in your profile to pre-fill this.</span>}
          </p>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="animate-in">
          {/* Summary Cards */}
          <div className="dashboard-grid mb-3">
            <div className="stat-card">
              <div className="stat-icon gradient-purple">📊</div>
              <div className="stat-info">
                <h3>Match Score</h3>
                <div className="stat-value" style={{ color: result.matchPercentage >= 70 ? 'var(--success)' : result.matchPercentage >= 40 ? 'var(--warning)' : 'var(--danger)' }}>
                  {result.matchPercentage}%
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon gradient-teal">🎯</div>
              <div className="stat-info">
                <h3>Readiness</h3>
                <div className="stat-value" style={{ fontSize: '1.1rem' }}><ReadinessBadge level={result.readinessLevel} /></div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon gradient-purple">📋</div>
              <div className="stat-info">
                <h3>Required Skills</h3>
                <div className="stat-value" style={{ color: 'var(--primary)' }}>
                  {result.matched.technical.length + result.matched.nonTechnical.length + result.matched.toolsAndLanguages.length + result.missing.technical.length + result.missing.nonTechnical.length + result.missing.toolsAndLanguages.length}
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon gradient-green">✅</div>
              <div className="stat-info">
                <h3>Matched Skills</h3>
                <div className="stat-value" style={{ color: 'var(--success)' }}>
                  {result.matched.technical.length + result.matched.nonTechnical.length + result.matched.toolsAndLanguages.length}
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon gradient-pink">❌</div>
              <div className="stat-info">
                <h3>Missing Skills</h3>
                <div className="stat-value" style={{ color: 'var(--danger)' }}>
                  {result.missing.technical.length + result.missing.nonTechnical.length + result.missing.toolsAndLanguages.length}
                </div>
              </div>
            </div>
          </div>

          {/* Match progress bar & Info */}
          <div className="card mb-3">
            <div className="flex-between mb-2">
              <span style={{ fontWeight: 600 }}>Overall Match for <strong>{result.role}</strong></span>
              <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{result.matchPercentage}%</span>
            </div>
            <div className="progress-bar-wrap">
              <div className="progress-bar-fill" style={{ width: `${result.matchPercentage}%` }} />
            </div>
            <div className="flex-between mt-1 mb-2">
              <span className="text-muted" style={{ fontSize: '0.8rem' }}>Avg. Salary: {result.averageSalary}</span>
              <span className="badge badge-info">{result.demandLevel} Demand</span>
            </div>
            
            {result.hiringIndustries?.length > 0 && (
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.8rem', marginTop: '0.5rem' }}>
                <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Top Hiring Industries</p>
                <div className="chip-row">
                  {result.hiringIndustries.map(ind => (
                    <span key={ind} className="skill-chip" style={{ background: 'rgba(0,206,201,0.1)', color: 'var(--secondary)', border: '1px solid rgba(0,206,201,0.2)' }}>
                      🏢 {ind}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Charts */}
          <div className="mb-3">
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>📊 Skill Count Breakdown</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={result.chartData} margin={{ top: 25, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="category" tick={{ fill: '#6b6b80', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#6b6b80', fontSize: 11 }} allowDecimals={false} />
                  <Tooltip cursor={{ fill: 'rgba(108, 99, 255, 0.05)' }} contentStyle={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px', color: '#1b1b2f' }} />
                  <Legend wrapperStyle={{ color: '#1b1b2f', fontSize: '0.85rem' }} />
                  <Bar dataKey="matched" name="✅ Matched" fill="#00b894" radius={[4,4,0,0]}>
                    <LabelList dataKey="matched" position="top" fill="#6b6b80" fontSize={11} fontWeight={600} />
                  </Bar>
                  <Bar dataKey="required" name="🎯 Required" fill="#6c63ff" radius={[4,4,0,0]}>
                    <LabelList dataKey="required" position="top" fill="#6b6b80" fontSize={11} fontWeight={600} />
                  </Bar>
                  <Bar dataKey="student" name="👤 You Have" fill="#fd79a8" radius={[4,4,0,0]}>
                    <LabelList dataKey="student" position="top" fill="#6b6b80" fontSize={11} fontWeight={600} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Skills breakdown */}
          <div className="card mb-3">
            <h3 style={{ marginBottom: '1.2rem' }}>📋 Skill-by-Skill Report</h3>
            {[
              { label: '💻 Technical Skills', matched: result.matched.technical, missing: result.missing.technical },
              { label: '🤝 Soft Skills', matched: result.matched.nonTechnical, missing: result.missing.nonTechnical },
              { label: '🛠️ Tools & Languages', matched: result.matched.toolsAndLanguages, missing: result.missing.toolsAndLanguages }
            ].map(section => {
              const reqCount = section.matched.length + section.missing.length;
              return (
              <div key={section.label} style={{ marginBottom: '1.2rem' }}>
                <p style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  {section.label} <span style={{ color: 'var(--primary)', ml: '0.5rem' }}>({reqCount} Required)</span>
                </p>
                <div className="chip-row">
                  {section.matched.map(s => <span key={s} className="skill-chip skill-chip-have">✓ {s}</span>)}
                  {section.missing.map(s => <span key={s} className="skill-chip skill-chip-missing">✕ {s}</span>)}
                  {!section.matched.length && !section.missing.length && <span className="text-muted" style={{ fontSize: '0.85rem' }}>No data</span>}
                </div>
              </div>
            )})}
          </div>

          {/* Priority Skills */}
          {result.prioritySkills.length > 0 && (
            <div className="card mb-3" style={{ borderColor: 'rgba(253,121,168,0.3)' }}>
              <h3 style={{ marginBottom: '0.75rem', color: 'var(--accent)' }}>🚀 Priority Skills to Learn Next</h3>
              <div className="chip-row">
                {result.prioritySkills.map((s, i) => (
                  <span key={s} className="skill-chip" style={{ background: `rgba(253,121,168,${0.2 - i * 0.015})`, color: '#fd79a8', border: '1px solid rgba(253,121,168,0.2)' }}>
                    #{i+1} {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="flex gap-2">
            <button className="btn btn-primary" onClick={() => navigate(`/recommendations?skills=${result.prioritySkills.join(',')}`)} >
              📚 Get Learning Resources →
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/assessment')}>
              ✏️ Take a Skill Quiz →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analysis;
