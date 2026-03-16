import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

const TYPE_ICONS = { Course: '🎓', Tutorial: '▶️', Certification: '🏅', Project: '🚀', Book: '📖' };
const LEVEL_COLORS = { Beginner: 'var(--success)', Intermediate: 'var(--warning)', Advanced: 'var(--danger)' };

const RecCard = ({ rec }) => (
  <div className="card" style={{ marginBottom: '1rem', transition: 'transform 0.2s, box-shadow 0.2s' }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.35)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
    <div className="flex-between mb-1">
      <span style={{ fontSize: '1.2rem' }}>{TYPE_ICONS[rec.type] || '📌'}</span>
      <div className="flex gap-1">
        <span className="badge badge-muted">{rec.type}</span>
        <span className="badge" style={{ background: `rgba(0,0,0,0.2)`, color: LEVEL_COLORS[rec.difficultyLevel] }}>{rec.difficultyLevel}</span>
        {rec.isFree ? <span className="badge badge-success">FREE</span> : <span className="badge badge-warning">PAID</span>}
      </div>
    </div>
    <h4 style={{ marginBottom: '0.25rem', fontSize: '1rem' }}>{rec.title}</h4>
    {rec.provider && <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.5rem' }}>by {rec.provider}</p>}
    {rec.durationHours > 0 && <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.7rem' }}>⏱️ ~{rec.durationHours} hours</p>}
    <a href={rec.link} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
      Open Resource →
    </a>
  </div>
);

const Recommendations = () => {
  const location = useLocation();
  const [skillsInput, setSkillsInput] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeSkill, setActiveSkill] = useState('all');

  // Auto-fetch if redirected from Analysis page with skills param
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const skills = params.get('skills');
    if (skills) {
      setSkillsInput(skills.split(',').join(', '));
      fetchRecs(skills);
    }
  }, [location]);

  const fetchRecs = async (override) => {
    const query = override || skillsInput;
    if (!query.trim()) return toast.error('Enter at least one skill');
    setLoading(true);
    setData(null);
    setActiveSkill('all');
    try {
      const { data } = await axios.get(`/api/recommendations?skills=${encodeURIComponent(query.trim())}`);
      setData(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch recommendations');
    } finally { setLoading(false); }
  };

  const allRecs = data?.recommendations || [];
  const groups = data?.grouped || {};
  const skillsFound = Object.keys(groups);
  const displayed = activeSkill === 'all' ? allRecs : (groups[activeSkill.toLowerCase()] || []);

  return (
    <div className="page-container">
      <h1 className="section-title">Learning <span>Recommendations</span></h1>

      <div className="card mb-3 animate-in">
        <h3 style={{ marginBottom: '1rem' }}>🔍 Search by Skill</h3>
        <div className="flex gap-2" style={{ flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ flex: 1, minWidth: '280px', marginBottom: 0 }}>
            <label className="form-label">Skills (comma-separated)</label>
            <input
              className="form-input"
              value={skillsInput}
              onChange={e => setSkillsInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && fetchRecs()}
              placeholder="e.g. React, Python, SQL, Machine Learning"
            />
          </div>
          <button id="fetch-recs" className="btn btn-primary" onClick={() => fetchRecs()} disabled={loading}>
            {loading ? 'Loading…' : '📚 Find Resources'}
          </button>
        </div>
      </div>

      {loading && <div className="loading-center"><div className="spinner" /></div>}

      {data && (
        <div className="animate-in">
          <div className="flex-between mb-2">
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>
              Found <strong style={{ color: 'var(--text)' }}>{allRecs.length}</strong> resources for{' '}
              <strong style={{ color: 'var(--primary)' }}>{data.skills.join(', ')}</strong>
            </p>
          </div>

          {/* Skill filter tabs */}
          <div className="flex gap-1 mb-3" style={{ flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${activeSkill === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveSkill('all')}>All ({allRecs.length})</button>
            {skillsFound.map(sk => (
              <button key={sk}
                className={`btn btn-sm ${activeSkill === sk ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveSkill(sk)}>
                {sk.charAt(0).toUpperCase() + sk.slice(1)} ({groups[sk].length})
              </button>
            ))}
          </div>

          {displayed.length === 0 ? (
            <div className="card text-center">
              <p style={{ fontSize: '2rem' }}>😕</p>
              <p className="text-muted">No resources found for the selected skill. Try a different skill name.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '0' }}>
              {displayed.map(rec => <RecCard key={rec._id} rec={rec} />)}
            </div>
          )}
        </div>
      )}

      {!data && !loading && (
        <div className="card text-center animate-in" style={{ padding: '3rem' }}>
          <p style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>📚</p>
          <h3 style={{ marginBottom: '0.5rem' }}>Get Personalised Resources</h3>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>
            Enter the skills you want to learn, or run a Gap Analysis first and we'll pre-fill your missing skills.
          </p>
        </div>
      )}
    </div>
  );
};

export default Recommendations;
