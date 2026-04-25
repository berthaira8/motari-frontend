import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', password: '', role: 'PASSENGER' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true); setError('');

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.find(u => u.email === formData.email || u.phone === formData.phone);
    if (exists) {
      setError('An account with this email or phone already exists.');
      setLoading(false);
      return;
    }

    const newUser = { ...formData, id: Date.now() };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    setLoading(false);
    navigate('/login');
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        <div className="login-header">
          <h2>Get Started</h2>
          <p>Join the MMS community today</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" onChange={e => setFormData({ ...formData, fullName: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="john@example.com" onChange={e => setFormData({ ...formData, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" placeholder="078..." onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>I am a...</label>
            <select onChange={e => setFormData({ ...formData, role: e.target.value })} value={formData.role}>
              <option value="PASSENGER">Passenger</option>
              <option value="MOTARI">Motari (Driver)</option>
            </select>
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="At least 8 characters" onChange={e => setFormData({ ...formData, password: e.target.value })} required />
          </div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <input type="checkbox" required id="terms" />
            <label htmlFor="terms" style={{ fontSize: '12px' }}>I agree to the Terms of Service and Privacy Policy</label>
          </div>
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Log in</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
