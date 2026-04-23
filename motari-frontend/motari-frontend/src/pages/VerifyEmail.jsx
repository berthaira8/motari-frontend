import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import API from '../api/axios';

const VerifyEmail = () => {
  const [codes, setCodes] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const inputs = useRef([]);
  const navigate = useNavigate();
  const { state } = useLocation();
  const userId = state?.userId;
  const email = state?.email;

  if (!userId) {
    navigate('/register');
    return null;
  }

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...codes];
    next[i] = val;
    setCodes(next);
    if (val && i < 5) inputs.current[i + 1].focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !codes[i] && i > 0) {
      inputs.current[i - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setCodes(pasted.split(''));
      inputs.current[5].focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = codes.join('');
    if (code.length < 6) return setError('Enter the full 6-digit code');
    setLoading(true); setError('');
    try {
      await API.post('/auth/verify-email', { userId, code });
      setSuccess('Email verified! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid code. Please try again.');
      setCodes(['', '', '', '', '', '']);
      inputs.current[0].focus();
    } finally { setLoading(false); }
  };

  const handleResend = async () => {
    setResending(true); setError(''); setSuccess('');
    try {
      await API.post('/auth/resend-code', { userId });
      setSuccess('New code sent to your email!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend code');
    } finally { setResending(false); }
  };

  return (
    <div className="auth-page">
      <div className="login-card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>📧</div>
        <div className="login-header">
          <h2>Verify your email</h2>
          <p>We sent a 6-digit code to<br /><strong>{email}</strong></p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleVerify}>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', margin: '24px 0' }} onPaste={handlePaste}>
            {codes.map((c, i) => (
              <input
                key={i}
                ref={el => inputs.current[i] = el}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={c}
                onChange={e => handleChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                style={{
                  width: 48, height: 56,
                  textAlign: 'center',
                  fontSize: 24, fontWeight: 700,
                  border: `2px solid ${c ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: 8,
                  outline: 'none',
                  transition: 'border 0.2s',
                }}
              />
            ))}
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify Account'}
          </button>
        </form>

        <div style={{ marginTop: 20, fontSize: 14, color: 'var(--muted)' }}>
          Didn't receive the code?{' '}
          <button
            onClick={handleResend}
            disabled={resending}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}
          >
            {resending ? 'Sending...' : 'Resend code'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
