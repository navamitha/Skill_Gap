import React, { useState, useEffect } from 'react';
import axios from 'axios';

/**
 * Shows a banner when the backend is unreachable.
 * Polls /api/health every 5 seconds.
 */
const ServerStatus = () => {
  const [status, setStatus] = useState('checking'); // 'checking' | 'ok' | 'down'

  const check = async () => {
    try {
      const { data } = await axios.get('/api/health', { timeout: 4000 });
      setStatus(data.db === 'connected' ? 'ok' : 'db_down');
    } catch {
      setStatus('down');
    }
  };

  useEffect(() => {
    check();
    const id = setInterval(check, 5000);
    return () => clearInterval(id);
  }, []);

  if (status === 'ok') return null;

  const msgs = {
    checking: { bg: 'rgba(253,203,110,0.12)', color: '#fdcb6e', text: '⏳ Connecting to backend server…' },
    down:     { bg: 'rgba(214,48,49,0.12)',   color: '#ff7675', text: '🔴 Backend server is not running. Start it with: cd server && npm run dev' },
    db_down:  { bg: 'rgba(214,48,49,0.12)',   color: '#ff7675', text: '🔴 MongoDB is not running. Start MongoDB first (mongod), then restart the server.' },
  };
  const m = msgs[status];

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999,
      background: m.bg, borderTop: `1px solid ${m.color}33`,
      padding: '0.6rem 1.5rem', textAlign: 'center',
      color: m.color, fontSize: '0.85rem', fontWeight: 600,
      backdropFilter: 'blur(8px)'
    }}>
      {m.text}
    </div>
  );
};

export default ServerStatus;
