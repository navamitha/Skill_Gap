import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Assessment = () => {
  const [availableSkills, setAvailableSkills] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [phase, setPhase] = useState('select'); // select | quiz | result
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [current, setCurrent] = useState(0);   // current question index
  const [revealed, setRevealed] = useState(false); // show correct answer after selecting
  const [corrects, setCorrects] = useState({});    // per-question correct flag after reveal

  useEffect(() => {
    axios.get('/api/assessments/available').then(({ data }) => setAvailableSkills(data.availableSkills));
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await axios.get('/api/assessments/history');
      setHistory(data);
    } finally { setHistoryLoading(false); }
  };

  const startQuiz = async () => {
    if (!selectedSkill) return toast.error('Please select a skill');
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/assessments/quiz/${selectedSkill}`);
      setQuiz(data);
      setAnswers({});
      setCorrects({});
      setResult(null);
      setCurrent(0);
      setRevealed(false);
      setPhase('quiz');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load quiz');
    } finally { setLoading(false); }
  };

  const selectAnswer = (questionId, option) => {
    if (answers[questionId]) return; // already answered
    setAnswers(a => ({ ...a, [questionId]: option }));
  };

  const submitQuiz = async () => {
    const allAnswered = quiz.questions.every(q => answers[q.id]);
    if (!allAnswered) return toast.error('Please answer all questions before submitting');
    setLoading(true);
    try {
      const payload = {
        skill: quiz.skill,
        answers: quiz.questions.map(q => ({ questionId: q.id, selected: answers[q.id] }))
      };
      const { data } = await axios.post('/api/assessments/submit', payload);
      setResult(data);
      setPhase('result');
      await fetchHistory();
      toast[data.passed ? 'success' : 'info'](data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally { setLoading(false); }
  };

  const historyChartData = history.slice(0, 8).reverse().map(h => ({
    skill: h.skillTested.charAt(0).toUpperCase() + h.skillTested.slice(1),
    score: h.score
  }));

  // =================== SELECT PHASE ===================
  if (phase === 'select') return (
    <div className="page-container">
      <h1 className="section-title">Skill <span>Assessment</span></h1>

      <div className="two-col">
        <div>
          {/* Quiz selector */}
          <div className="card mb-3 animate-in">
            <h3 style={{ marginBottom: '1rem' }}>✏️ Take a Skill Quiz</h3>
            <div className="form-group">
              <label className="form-label">Select Skill to Test</label>
              <select className="form-select" value={selectedSkill} onChange={e => setSelectedSkill(e.target.value)}>
                <option value="">-- Choose a skill --</option>
                {availableSkills.map(s => (
                  <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
            <p className="text-muted mb-2" style={{ fontSize: '0.85rem' }}>
              Each quiz has 5 MCQ questions. Score ≥ 60% to pass. ⏱️ No time limit.
            </p>
            <button id="start-quiz" className="btn btn-primary" onClick={startQuiz} disabled={loading || !selectedSkill}>
              {loading ? 'Loading quiz…' : '🚀 Start Quiz'}
            </button>
          </div>

          {/* Available skills grid */}
          <div className="card animate-in">
            <h3 style={{ marginBottom: '1rem' }}>📋 Available Quiz Topics</h3>
            <div className="chip-row">
              {availableSkills.map(s => (
                <button key={s} className={`skill-chip ${selectedSkill === s ? 'skill-chip-have' : 'skill-chip-neutral'}`}
                  style={{ cursor: 'pointer' }} onClick={() => setSelectedSkill(s)}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* History panel */}
        <div>
          <div className="card animate-in">
            <h3 style={{ marginBottom: '1rem' }}>📊 Your Assessment History</h3>
            {historyLoading ? <div className="spinner" /> : history.length === 0 ? (
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>No quizzes taken yet. Take one to start tracking your progress! 🎯</p>
            ) : (
              <>
                {historyChartData.length > 0 && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <ResponsiveContainer width="100%" height={180}>
                      <BarChart data={historyChartData}>
                        <XAxis dataKey="skill" tick={{ fill: '#8888aa', fontSize: 10 }} />
                        <YAxis domain={[0, 100]} tick={{ fill: '#8888aa', fontSize: 10 }} />
                        <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} itemStyle={{ color: '#ffffff' }} labelStyle={{ color: '#ffffff' }} />
                        <Bar dataKey="score" radius={[4,4,0,0]}>
                          {historyChartData.map((entry, i) => (
                            <Cell key={i} fill={entry.score >= 60 ? '#00b894' : '#d63031'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
                <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                  {history.map((h, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
                      <div>
                        <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{h.skillTested}</span>
                        <p className="text-muted" style={{ fontSize: '0.75rem' }}>{new Date(h.takenAt).toLocaleDateString()}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 700, color: h.score >= 60 ? 'var(--success)' : 'var(--danger)' }}>{h.score}%</span>
                        <span className={`badge ${h.passed ? 'badge-success' : 'badge-danger'}`}>{h.passed ? 'Passed' : 'Failed'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // =================== QUIZ PHASE ===================
  if (phase === 'quiz' && quiz) {
    const q = quiz.questions[current];
    const totalQ = quiz.questions.length;
    const answered = Object.keys(answers).length;

    return (
      <div className="page-container">
        <div className="flex-between mb-3">
          <h1 className="section-title" style={{ margin: 0 }}>
            Quiz: <span>{quiz.skill.charAt(0).toUpperCase() + quiz.skill.slice(1)}</span>
          </h1>
          <button className="btn btn-secondary btn-sm" onClick={() => setPhase('select')}>✕ Exit Quiz</button>
        </div>

        {/* Progress */}
        <div className="card mb-3">
          <div className="flex-between mb-1">
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Question {current + 1} of {totalQ}</span>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{answered} answered</span>
          </div>
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${((current + 1) / totalQ) * 100}%` }} />
          </div>
        </div>

        {/* Question Card */}
        <div className="card mb-3 animate-in">
          <p style={{ fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.6, marginBottom: '1.2rem' }}>
            {q.questionText}
          </p>
          {q.options.map((opt) => {
            let cls = 'quiz-option';
            if (answers[q.id] === opt) cls += ' selected';
            return (
              <button key={opt} className={cls}
                onClick={() => selectAnswer(q.id, opt)}
                disabled={!!answers[q.id]}>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex-between">
          <button className="btn btn-secondary" onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}>
            ← Previous
          </button>
          <div className="flex gap-1">
            {quiz.questions.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                style={{
                  width: 28, height: 28, borderRadius: '50%', border: 'none',
                  background: answers[quiz.questions[i].id] ? 'var(--success)' : i === current ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                  color: '#fff', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600
                }}>{i + 1}</button>
            ))}
          </div>
          {current < totalQ - 1 ? (
            <button className="btn btn-primary" onClick={() => setCurrent(c => c + 1)}>Next →</button>
          ) : (
            <button className="btn btn-success" onClick={submitQuiz} disabled={loading || answered < totalQ}>
              {loading ? 'Submitting…' : '✅ Submit Quiz'}
            </button>
          )}
        </div>
      </div>
    );
  }

  // =================== RESULT PHASE ===================
  if (phase === 'result' && result) {
    const scoreColor = result.score >= 80 ? 'var(--success)' : result.score >= 60 ? 'var(--warning)' : 'var(--danger)';
    return (
      <div className="page-container">
        <div className="card animate-in text-center" style={{ maxWidth: 500, margin: '0 auto 2rem', padding: '2.5rem' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>
            {result.passed ? '🎉' : '📚'}
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: scoreColor, marginBottom: '0.25rem' }}>
            {result.score}%
          </h2>
          <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>
            {result.correctAnswers} / {result.totalQuestions} correct
          </p>
          <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>{result.message}</p>
          <span className={`badge ${result.passed ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>
            {result.passed ? '✅ Passed' : '❌ Not Passed'}
          </span>
        </div>

        {/* Score progress */}
        <div className="card mb-3" style={{ maxWidth: 500, margin: '0 auto 1.5rem' }}>
          <div className="flex-between mb-1">
            <span>Score</span>
            <span style={{ color: scoreColor, fontWeight: 700 }}>{result.score}%</span>
          </div>
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${result.score}%`, background: `linear-gradient(90deg, ${scoreColor}, ${scoreColor}aa)` }} />
          </div>
          <p className="text-muted mt-1" style={{ fontSize: '0.8rem' }}>Pass requirement: 60%</p>
        </div>

        <div className="flex gap-2 flex-center">
          <button className="btn btn-primary" onClick={() => { setPhase('select'); setResult(null); }}>
            🔄 Take Another Quiz
          </button>
          <button className="btn btn-secondary" onClick={() => setPhase('select')}>
            📊 View History
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default Assessment;
