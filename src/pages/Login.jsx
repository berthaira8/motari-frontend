import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => (u.email === identifier || u.phone === identifier) && u.password === password);

    if (!user) {
      setError('Invalid email/phone or password.');
      return;
    }

    localStorage.setItem('user', JSON.stringify(user));
    if (user.role === 'ADMIN') navigate('/admin');
    else navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="login-card">
        <div className="login-header">
          <h2>MMS Rwanda</h2>
          <p>Sign in to your account</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email or Phone</label>
            <input type="text" placeholder="name@email.com or 078..." value={identifier} onChange={e => setIdentifier(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-submit">Sign In</button>
        </form>

        <div className="auth-links">
          <Link to="/register">Create account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
