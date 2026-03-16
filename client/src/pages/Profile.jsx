import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const CAREER_OPTIONS = [
  'Software Engineer', 'Full Stack Developer', 'Data Analyst',
  'Data Scientist', 'UI/UX Designer', 'Cloud Engineer',
  'Cybersecurity Analyst', 'Mobile App Developer'
];

const Profile = () => {
  const { user, fetchMe } = useAuth();
  const [form, setForm] = useState({
    name: '', academicDetails: { degree: '', university: '', branch: '', graduationYear: '' },
    careerGoal: '', careerInterests: []
  });
  const [certs, setCerts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        academicDetails: { ...{ degree: '', university: '', branch: '', graduationYear: '' }, ...user.academicDetails },
        careerGoal: user.careerGoal || '',
        careerInterests: user.careerInterests || []
      });
      setCerts(user.certifications?.length ? user.certifications : [{ name: '', issuer: '', date: '' }]);
      setProjects(user.projects?.length ? user.projects : [{ title: '', description: '', techUsed: [], link: '' }]);
    }
  }, [user]);

  const handleFormChange = (field, value) => setForm(f => ({ ...f, [field]: value }));
  const handleAcademic = (field, value) => setForm(f => ({ ...f, academicDetails: { ...f.academicDetails, [field]: value } }));
  const toggleInterest = (opt) => {
    setForm(f => ({
      ...f,
      careerInterests: f.careerInterests.includes(opt)
        ? f.careerInterests.filter(i => i !== opt)
        : [...f.careerInterests, opt]
    }));
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      await axios.put('/api/users/profile', form);
      await fetchMe();
      toast.success('Profile saved! ✅');
    } catch { toast.error('Failed to save profile'); }
    finally { setSaving(false); }
  };

  // Certs
  const updateCert = (i, field, val) => setCerts(c => c.map((ce, idx) => idx === i ? { ...ce, [field]: val } : ce));
  const addCert = () => setCerts(c => [...c, { name: '', issuer: '', date: '' }]);
  const removeCert = (i) => setCerts(c => c.filter((_, idx) => idx !== i));
  const saveCerts = async () => {
    setSaving(true);
    try {
      await axios.put('/api/users/certifications', { certifications: certs.filter(c => c.name) });
      await fetchMe();
      toast.success('Certifications saved! ✅');
    } catch { toast.error('Failed to save certifications'); }
    finally { setSaving(false); }
  };

  // Projects
  const updateProject = (i, field, val) => setProjects(p => p.map((pr, idx) => idx === i ? { ...pr, [field]: val } : pr));
  const addProject = () => setProjects(p => [...p, { title: '', description: '', techUsed: [], link: '' }]);
  const removeProject = (i) => setProjects(p => p.filter((_, idx) => idx !== i));
  const saveProjects = async () => {
    setSaving(true);
    try {
      await axios.put('/api/users/projects', { projects: projects.filter(p => p.title) });
      await fetchMe();
      toast.success('Projects saved! ✅');
    } catch { toast.error('Failed to save projects'); }
    finally { setSaving(false); }
  };

  const tabs = [
    { id: 'personal', label: '👤 Personal' },
    { id: 'academic', label: '🎓 Academic' },
    { id: 'career',   label: '🎯 Career Goals' },
    { id: 'certs',    label: '🏅 Certifications' },
    { id: 'projects', label: '🚀 Projects' }
  ];

  return (
    <div className="page-container">
      <h1 className="section-title">My <span>Profile</span></h1>

      {/* Tabs */}
      <div className="flex gap-1 mb-3" style={{ flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button key={t.id} id={`tab-${t.id}`}
            className={`btn btn-sm ${activeTab === t.id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab(t.id)}>{t.label}
          </button>
        ))}
      </div>

      {/* Personal Tab */}
      {activeTab === 'personal' && (
        <div className="card animate-in">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" value={form.name} onChange={e => handleFormChange('name', e.target.value)} placeholder="Your full name" />
          </div>
          <button className="btn btn-primary" onClick={saveProfile} disabled={saving}>
            {saving ? 'Saving…' : 'Save Personal Info'}
          </button>
        </div>
      )}

      {/* Academic Tab */}
      {activeTab === 'academic' && (
        <div className="card animate-in">
          <div className="two-col">
            <div className="form-group">
              <label className="form-label">Degree / Program</label>
              <input className="form-input" value={form.academicDetails.degree} onChange={e => handleAcademic('degree', e.target.value)} placeholder="e.g. B.Tech, BCA, MCA" />
            </div>
            <div className="form-group">
              <label className="form-label">Branch / Specialization</label>
              <input className="form-input" value={form.academicDetails.branch} onChange={e => handleAcademic('branch', e.target.value)} placeholder="e.g. Computer Science" />
            </div>
          </div>
          <div className="two-col">
            <div className="form-group">
              <label className="form-label">University / College</label>
              <input className="form-input" value={form.academicDetails.university} onChange={e => handleAcademic('university', e.target.value)} placeholder="e.g. Anna University" />
            </div>
            <div className="form-group">
              <label className="form-label">Graduation Year</label>
              <input className="form-input" type="number" value={form.academicDetails.graduationYear} onChange={e => handleAcademic('graduationYear', e.target.value)} placeholder="e.g. 2025" min="2020" max="2035" />
            </div>
          </div>
          <button className="btn btn-primary" onClick={saveProfile} disabled={saving}>
            {saving ? 'Saving…' : 'Save Academic Details'}
          </button>
        </div>
      )}

      {/* Career Goals Tab */}
      {activeTab === 'career' && (
        <div className="card animate-in">
          <div className="form-group">
            <label className="form-label">Primary Career Goal (used for Gap Analysis)</label>
            <select className="form-select" value={form.careerGoal} onChange={e => handleFormChange('careerGoal', e.target.value)}>
              <option value="">-- Select a role --</option>
              {CAREER_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Career Interests (select all that apply)</label>
            <div className="chip-row mt-1">
              {CAREER_OPTIONS.map(opt => (
                <button key={opt} type="button"
                  className={`skill-chip ${form.careerInterests.includes(opt) ? 'skill-chip-have' : 'skill-chip-neutral'}`}
                  onClick={() => toggleInterest(opt)}
                  style={{ cursor: 'pointer' }}>
                  {form.careerInterests.includes(opt) ? '✓ ' : ''}{opt}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary mt-2" onClick={saveProfile} disabled={saving}>
            {saving ? 'Saving…' : 'Save Career Goals'}
          </button>
        </div>
      )}

      {/* Certifications Tab */}
      {activeTab === 'certs' && (
        <div className="animate-in">
          {certs.map((cert, i) => (
            <div key={i} className="card mb-2">
              <div className="flex-between mb-2">
                <strong style={{ color: 'var(--primary)' }}>Certification #{i + 1}</strong>
                {certs.length > 1 && <button className="btn btn-sm btn-danger" onClick={() => removeCert(i)}>✕ Remove</button>}
              </div>
              <div className="two-col">
                <div className="form-group">
                  <label className="form-label">Certification Name</label>
                  <input className="form-input" value={cert.name} onChange={e => updateCert(i, 'name', e.target.value)} placeholder="e.g. AWS Certified Developer" />
                </div>
                <div className="form-group">
                  <label className="form-label">Issuing Organization</label>
                  <input className="form-input" value={cert.issuer} onChange={e => updateCert(i, 'issuer', e.target.value)} placeholder="e.g. Amazon Web Services" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Date Obtained</label>
                <input className="form-input" type="date" value={cert.date ? cert.date.split('T')[0] : ''} onChange={e => updateCert(i, 'date', e.target.value)} />
              </div>
            </div>
          ))}
          <div className="flex gap-2 mt-2">
            <button className="btn btn-secondary" onClick={addCert}>+ Add Another</button>
            <button className="btn btn-primary" onClick={saveCerts} disabled={saving}>
              {saving ? 'Saving…' : 'Save Certifications'}
            </button>
          </div>
        </div>
      )}

      {/* Projects Tab */}
      {activeTab === 'projects' && (
        <div className="animate-in">
          {projects.map((proj, i) => (
            <div key={i} className="card mb-2">
              <div className="flex-between mb-2">
                <strong style={{ color: 'var(--secondary)' }}>Project #{i + 1}</strong>
                {projects.length > 1 && <button className="btn btn-sm btn-danger" onClick={() => removeProject(i)}>✕ Remove</button>}
              </div>
              <div className="form-group">
                <label className="form-label">Project Title</label>
                <input className="form-input" value={proj.title} onChange={e => updateProject(i, 'title', e.target.value)} placeholder="e.g. E-Commerce Website" />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={proj.description} onChange={e => updateProject(i, 'description', e.target.value)} placeholder="Brief description of what this project does..." />
              </div>
              <div className="form-group">
                <label className="form-label">Technologies Used (comma-separated)</label>
                <input className="form-input" value={Array.isArray(proj.techUsed) ? proj.techUsed.join(', ') : proj.techUsed} onChange={e => updateProject(i, 'techUsed', e.target.value.split(',').map(s => s.trim()))} placeholder="e.g. React, Node.js, MongoDB" />
              </div>
              <div className="form-group">
                <label className="form-label">GitHub / Live Link</label>
                <input className="form-input" value={proj.link} onChange={e => updateProject(i, 'link', e.target.value)} placeholder="https://github.com/..." />
              </div>
            </div>
          ))}
          <div className="flex gap-2 mt-2">
            <button className="btn btn-secondary" onClick={addProject}>+ Add Another</button>
            <button className="btn btn-primary" onClick={saveProjects} disabled={saving}>
              {saving ? 'Saving…' : 'Save Projects'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
