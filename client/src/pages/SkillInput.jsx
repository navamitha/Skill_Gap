import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const SUGGESTED = {
  technical: ['Data Structures', 'Algorithms', 'OOP', 'System Design', 'REST APIs', 'Testing', 'React', 'Node.js', 'Frontend Development', 'Backend Development', 'Machine Learning', 'Deep Learning', 'NLP', 'Mobile UI Design', 'API Integration', 'Cloud Architecture'],
  nonTechnical: ['Problem Solving', 'Teamwork', 'Communication', 'Time Management', 'Analytical Thinking', 'Attention to Detail', 'Business Acumen', 'Critical Thinking', 'Research Skills', 'Creativity', 'Ethical Mindset', 'Documentation'],
  toolsAndLanguages: ['JavaScript', 'Python', 'Git', 'SQL', 'Linux', 'Docker', 'React', 'Node.js', 'MongoDB', 'AWS', 'Azure', 'Figma', 'PostgreSQL', 'TypeScript', 'Kubernetes', 'TensorFlow', 'scikit-learn', 'Excel', 'HTML', 'CSS', 'React Native', 'Flutter']
};

const TagInput = ({ values, onChange, suggestions, placeholder }) => {
  const [input, setInput] = useState('');

  const addTag = (tag) => {
    const clean = tag.trim();
    if (clean && !values.map(v => v.toLowerCase()).includes(clean.toLowerCase())) {
      onChange([...values, clean]);
    }
    setInput('');
  };

  const removeTag = (idx) => onChange(values.filter((_, i) => i !== idx));

  const handleKey = (e) => {
    if (['Enter', ',', 'Tab'].includes(e.key)) {
      e.preventDefault();
      addTag(input);
    } else if (e.key === 'Backspace' && !input && values.length) {
      removeTag(values.length - 1);
    }
  };

  const filtered = suggestions.filter(
    s => s.toLowerCase().includes(input.toLowerCase()) && !values.map(v => v.toLowerCase()).includes(s.toLowerCase())
  ).slice(0, 8);

  return (
    <div>
      <div className="tag-container">
        {values.map((v, i) => (
          <span key={i} className="tag">
            {v}
            <button className="tag-remove" onClick={() => removeTag(i)}>×</button>
          </span>
        ))}
        <input
          className="tag-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={values.length ? '' : placeholder}
        />
      </div>
      {input && filtered.length > 0 && (
        <div className="chip-row mt-1">
          {filtered.map(s => (
            <button key={s} type="button" style={{ cursor: 'pointer' }}
              className="skill-chip skill-chip-neutral btn-sm"
              onClick={() => addTag(s)}>+ {s}</button>
          ))}
        </div>
      )}
    </div>
  );
};

const SkillInput = () => {
  const { user, fetchMe } = useAuth();
  const [skills, setSkills] = useState({ technical: [], nonTechnical: [], toolsAndLanguages: [] });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user?.skills) setSkills(user.skills);
  }, [user]);

  const updateSkill = (type, values) => setSkills(s => ({ ...s, [type]: values }));

  const save = async () => {
    setSaving(true);
    try {
      await axios.put('/api/users/skills', skills);
      await fetchMe();
      toast.success('Skills saved! ✅');
    } catch { toast.error('Failed to save skills'); }
    finally { setSaving(false); }
  };

  const totalSkills = skills.technical.length + skills.nonTechnical.length + skills.toolsAndLanguages.length;

  return (
    <div className="page-container">
      <div className="flex-between mb-3">
        <h1 className="section-title" style={{ margin: 0 }}>My <span>Skills</span></h1>
        <span className="badge badge-info">{totalSkills} skills added</span>
      </div>

      <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
        Type a skill and press <kbd style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>Enter</kbd> or comma to add it.
        You can also click suggestions below the tag box.
      </p>

      <div className="card mb-3 animate-in">
        <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>💻 Technical Skills</h3>
        <TagInput
          values={skills.technical}
          onChange={(v) => updateSkill('technical', v)}
          suggestions={SUGGESTED.technical}
          placeholder="e.g. React, Node.js, Data Structures…"
        />
        <p className="text-muted mt-1" style={{ fontSize: '0.8rem' }}>
          Include frameworks, libraries, methodologies (e.g. REST APIs, Testing, OOP).
        </p>
      </div>

      <div className="card mb-3 animate-in">
        <h3 style={{ marginBottom: '1rem', color: 'var(--secondary)' }}>🤝 Soft / Non-Technical Skills</h3>
        <TagInput
          values={skills.nonTechnical}
          onChange={(v) => updateSkill('nonTechnical', v)}
          suggestions={SUGGESTED.nonTechnical}
          placeholder="e.g. Communication, Problem Solving…"
        />
      </div>

      <div className="card mb-3 animate-in">
        <h3 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>🛠️ Tools, Languages & Platforms</h3>
        <TagInput
          values={skills.toolsAndLanguages}
          onChange={(v) => updateSkill('toolsAndLanguages', v)}
          suggestions={SUGGESTED.toolsAndLanguages}
          placeholder="e.g. Python, Git, Docker, SQL…"
        />
        <p className="text-muted mt-1" style={{ fontSize: '0.8rem' }}>
          Include programming languages, IDEs, cloud platforms, databases, etc.
        </p>
      </div>

      {/* Quick-select popular sets */}
      <div className="card mb-3">
        <h3 style={{ marginBottom: '1rem' }}>⚡ Quick-Add Sets</h3>
        <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
          {[
            { label: 'Web Basics', skills: { technical: ['Frontend Development', 'Backend Development', 'REST APIs'], toolsAndLanguages: ['HTML', 'CSS', 'JavaScript', 'Git'] } },
            { label: 'Data Skills', skills: { technical: ['Data Cleaning', 'Statistical Analysis'], toolsAndLanguages: ['Python', 'SQL', 'Excel', 'Pandas'] } },
            { label: 'DevOps Starter', skills: { technical: ['CI/CD', 'Containerisation', 'Cloud Architecture'], toolsAndLanguages: ['Docker', 'Linux', 'Git'] } }
          ].map(set => (
            <button key={set.label} className="btn btn-secondary btn-sm" onClick={() => {
              setSkills(s => ({
                technical: [...new Set([...s.technical, ...(set.skills.technical || [])])],
                nonTechnical: s.nonTechnical,
                toolsAndLanguages: [...new Set([...s.toolsAndLanguages, ...(set.skills.toolsAndLanguages || [])])]
              }));
              toast.info(`Added ${set.label} starter skills`);
            }}>
              + {set.label}
            </button>
          ))}
        </div>
      </div>

      <button id="save-skills" className="btn btn-primary" onClick={save} disabled={saving}>
        {saving ? 'Saving…' : '💾 Save All Skills'}
      </button>
    </div>
  );
};

export default SkillInput;
