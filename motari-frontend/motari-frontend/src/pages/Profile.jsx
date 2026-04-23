import React, { useState, useContext } from 'react';
import { User, Lock, Trash2, Save, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';

const TABS = [
  { id: 'info', label: 'My Info', icon: <User size={16} /> },
  { id: 'password', label: 'Change Password', icon: <Lock size={16} /> },
  { id: 'delete', label: 'Delete Account', icon: <Trash2 size={16} /> },
];

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const [tab, setTab] = useState('info');

  // Info
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [infoMsg, setInfoMsg] = useState(null);
  const [infoLoading, setInfoLoading] = useState(false);

  // Password
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [pwdMsg, setPwdMsg] = useState(null);
  const [pwdLoading, setPwdLoading] = useState(false);

  // Delete
  const [deletePwd, setDeletePwd] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [showDeletePwd, setShowDeletePwd] = useState(false);
  const [deleteMsg, setDeleteMsg] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    setInfoLoading(true); setInfoMsg(null);
    try {
      const res = await API.put('/auth/profile', { fullName, phone });
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setInfoMsg({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setInfoMsg({ type: 'error', text: err.response?.data?.message || 'Failed to update profile' });
    }
    setInfoLoading(false);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdMsg(null);
    if (newPwd !== confirmPwd) return setPwdMsg({ type: 'error', text: 'New passwords do not match' });
    if (newPwd.length < 6) return setPwdMsg({ type: 'error', text: 'Password must be at least 6 characters' });
    setPwdLoading(true);
    try {
      const res = await API.put('/auth/profile/password', { currentPassword: currentPwd, newPassword: newPwd });
      setPwdMsg({ type: 'success', text: res.data.message });
      setCurrentPwd(''); setNewPwd(''); setConfirmPwd('');
    } catch (err) {
      setPwdMsg({ type: 'error', text: err.response?.data?.message || 'Failed to change password' });
    }
    setPwdLoading(false);
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDeleteMsg(null);
    if (deleteConfirm !== 'DELETE') return setDeleteMsg({ type: 'error', text: 'Please type DELETE to confirm' });
    setDeleteLoading(true);
    try {
      const body = user?.googleId ? {} : { password: deletePwd };
      await API.delete('/auth/profile', { data: body });
      logout();
    } catch (err) {
      setDeleteMsg({ type: 'error', text: err.response?.data?.message || 'Failed to delete account' });
    }
    setDeleteLoading(false);
  };

  const roleColors = { ADMIN: 'badge-red', MOTARI: 'badge-green', PASSENGER: 'badge-blue', LEADER: 'badge-orange' };

  return (
    <div>
      <h2 className="page-title">My Profile 👤</h2>

      <div className="profile-layout">
        {/* Sidebar */}
        <div className="profile-sidebar">
          <div className="profile-avatar-big">{user?.fullName?.[0]?.toUpperCase()}</div>
          <div className="profile-name">{user?.fullName}</div>
          <div className="profile-email">{user?.email}</div>
          <span className={`badge ${roleColors[user?.role] || 'badge-gray'}`} style={{ marginTop: 8 }}>{user?.role}</span>
          <div className="profile-verified">
            {user?.isVerified ? '✅ Verified Account' : '⚠️ Not Verified'}
          </div>
          <div className="profile-tabs">
            {TABS.map(t => (
              <button key={t.id}
                className={`profile-tab ${tab === t.id ? 'active' : ''} ${t.id === 'delete' ? 'danger' : ''}`}
                onClick={() => setTab(t.id)}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="profile-content">

          {/* ── MY INFO ── */}
          {tab === 'info' && (
            <div className="card">
              <h3><User size={16} style={{ marginRight: 8 }} />Personal Information</h3>
              {infoMsg && <div className={`alert alert-${infoMsg.type === 'success' ? 'success' : 'error'}`}>{infoMsg.text}</div>}
              <form onSubmit={handleUpdateInfo}>
                <div className="form-section">
                  <label className="form-label">Full Name</label>
                  <input className="input" value={fullName} onChange={e => setFullName(e.target.value)} required />
                </div>
                <div className="form-section">
                  <label className="form-label">Phone Number</label>
                  <input className="input" value={phone} onChange={e => setPhone(e.target.value)} required />
                </div>
                <div className="form-section">
                  <label className="form-label">Email</label>
                  <input className="input" value={user?.email || ''} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                  <small style={{ color: 'var(--muted)', fontSize: 12 }}>Email cannot be changed</small>
                </div>
                <div className="form-section">
                  <label className="form-label">Role</label>
                  <input className="input" value={user?.role || ''} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                </div>
                <button type="submit" className="btn btn-primary" disabled={infoLoading}>
                  <Save size={15} style={{ marginRight: 6 }} />
                  {infoLoading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}

          {/* ── CHANGE PASSWORD ── */}
          {tab === 'password' && (
            <div className="card">
              <h3><Lock size={16} style={{ marginRight: 8 }} />Change Password</h3>
              <div className="alert alert-info" style={{ marginBottom: 20 }}>
                🔒 For security, you must enter your current password to set a new one.
              </div>
              {pwdMsg && <div className={`alert alert-${pwdMsg.type === 'success' ? 'success' : 'error'}`}>{pwdMsg.text}</div>}
              <form onSubmit={handleChangePassword}>
                <div className="form-section">
                  <label className="form-label">Current Password</label>
                  <div className="pwd-input-wrap">
                    <input className="input" type={showCurrent ? 'text' : 'password'} value={currentPwd} onChange={e => setCurrentPwd(e.target.value)} required placeholder="Enter current password" />
                    <button type="button" className="pwd-eye" onClick={() => setShowCurrent(o => !o)}>{showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                  </div>
                </div>
                <div className="form-section">
                  <label className="form-label">New Password</label>
                  <div className="pwd-input-wrap">
                    <input className="input" type={showNew ? 'text' : 'password'} value={newPwd} onChange={e => setNewPwd(e.target.value)} required placeholder="Min. 6 characters" />
                    <button type="button" className="pwd-eye" onClick={() => setShowNew(o => !o)}>{showNew ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                  </div>
                  {newPwd && (
                    <div className="pwd-strength">
                      <div className="progress-bar" style={{ marginTop: 8 }}>
                        <div className={`progress-fill ${newPwd.length < 6 ? 'fill-red' : newPwd.length < 10 ? 'fill-orange' : 'fill-green'}`}
                          style={{ width: `${Math.min(100, (newPwd.length / 12) * 100)}%` }} />
                      </div>
                      <small style={{ color: 'var(--muted)', fontSize: 11 }}>
                        {newPwd.length < 6 ? 'Weak' : newPwd.length < 10 ? 'Medium' : 'Strong'}
                      </small>
                    </div>
                  )}
                </div>
                <div className="form-section">
                  <label className="form-label">Confirm New Password</label>
                  <input className="input" type="password" value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)} required placeholder="Repeat new password" />
                  {confirmPwd && newPwd !== confirmPwd && <small style={{ color: 'var(--danger)', fontSize: 12 }}>Passwords do not match</small>}
                  {confirmPwd && newPwd === confirmPwd && <small style={{ color: 'var(--success)', fontSize: 12 }}>✓ Passwords match</small>}
                </div>
                <button type="submit" className="btn btn-primary" disabled={pwdLoading}>
                  <Lock size={15} style={{ marginRight: 6 }} />
                  {pwdLoading ? 'Changing...' : 'Change Password'}
                </button>
              </form>
            </div>
          )}

          {/* ── DELETE ACCOUNT ── */}
          {tab === 'delete' && (
            <div className="card">
              <h3 style={{ color: 'var(--danger)' }}><ShieldAlert size={16} style={{ marginRight: 8 }} />Delete Account</h3>
              <div className="alert alert-error" style={{ marginBottom: 20 }}>
                ⚠️ <strong>This action is permanent and cannot be undone.</strong> All your data including rides, wallet, and history will be permanently deleted.
              </div>
              {deleteMsg && <div className={`alert alert-${deleteMsg.type === 'success' ? 'success' : 'error'}`}>{deleteMsg.text}</div>}
              <form onSubmit={handleDeleteAccount}>
                {/* Only show password field for non-Google users */}
                {!user?.googleId && (
                  <div className="form-section">
                    <label className="form-label">Enter your password to confirm</label>
                    <div className="pwd-input-wrap">
                      <input className="input" type={showDeletePwd ? 'text' : 'password'} value={deletePwd} onChange={e => setDeletePwd(e.target.value)} required placeholder="Your current password" />
                      <button type="button" className="pwd-eye" onClick={() => setShowDeletePwd(o => !o)}>{showDeletePwd ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                    </div>
                  </div>
                )}
                {user?.googleId && (
                  <div className="alert alert-info" style={{ marginBottom: 16 }}>
                    🔵 You signed in with Google. No password needed — just type DELETE below to confirm.
                  </div>
                )}
                <div className="form-section">
                  <label className="form-label">Type <strong>DELETE</strong> to confirm</label>
                  <input className="input" value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)} required placeholder="Type DELETE here" />
                </div>
                <button type="submit" className="btn btn-danger" disabled={deleteLoading || deleteConfirm !== 'DELETE'}>
                  <Trash2 size={15} style={{ marginRight: 6 }} />
                  {deleteLoading ? 'Deleting...' : 'Permanently Delete My Account'}
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
