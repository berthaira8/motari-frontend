import React, { useState } from 'react';
import API from '../api/axios';

const Group = () => {
  const [groupName, setGroupName] = useState('');
  const [addForm, setAddForm] = useState({ groupId: '', motariId: '' });
  const [suspendForm, setSuspendForm] = useState({ groupId: '', motariId: '' });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true); setMessage(null);
    try {
      const res = await API.post('/groups', { name: groupName });
      setMessage({ type: 'success', text: `Group "${res.data.name}" created! ID: ${res.data.id}` });
      setGroupName('');
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to create group' });
    } finally { setLoading(false); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true); setMessage(null);
    try {
      await API.post('/groups/add', addForm);
      setMessage({ type: 'success', text: 'Motari added to group!' });
      setAddForm({ groupId: '', motariId: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to add member' });
    } finally { setLoading(false); }
  };

  const handleSuspend = async (e) => {
    e.preventDefault();
    setLoading(true); setMessage(null);
    try {
      await API.post('/groups/suspend', suspendForm);
      setMessage({ type: 'success', text: 'Motari suspended from group.' });
      setSuspendForm({ groupId: '', motariId: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to suspend member' });
    } finally { setLoading(false); }
  };

  return (
    <div>
      <h2 className="page-title">Group Management 👥</h2>

      {message && <div className={`alert alert-${message.type === 'success' ? 'success' : 'error'}`}>{message.text}</div>}

      <div className="grid-3">
        <div className="card">
          <h3>➕ Create Group</h3>
          <form onSubmit={handleCreate}>
            <div className="form-section">
              <label className="form-label">Group Name</label>
              <input className="input" placeholder="e.g. Nyabugogo Zone A" value={groupName} onChange={e => setGroupName(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>Create Group</button>
          </form>
        </div>

        <div className="card">
          <h3>👤 Add Motari</h3>
          <form onSubmit={handleAdd}>
            <div className="form-section">
              <label className="form-label">Group ID</label>
              <input className="input" type="number" placeholder="Group ID" value={addForm.groupId} onChange={e => setAddForm({ ...addForm, groupId: e.target.value })} required />
            </div>
            <div className="form-section">
              <label className="form-label">Motari ID</label>
              <input className="input" type="number" placeholder="Motari User ID" value={addForm.motariId} onChange={e => setAddForm({ ...addForm, motariId: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-success btn-block" disabled={loading}>Add Member</button>
          </form>
        </div>

        <div className="card">
          <h3>🚫 Suspend Motari</h3>
          <form onSubmit={handleSuspend}>
            <div className="form-section">
              <label className="form-label">Group ID</label>
              <input className="input" type="number" placeholder="Group ID" value={suspendForm.groupId} onChange={e => setSuspendForm({ ...suspendForm, groupId: e.target.value })} required />
            </div>
            <div className="form-section">
              <label className="form-label">Motari ID</label>
              <input className="input" type="number" placeholder="Motari User ID" value={suspendForm.motariId} onChange={e => setSuspendForm({ ...suspendForm, motariId: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-danger btn-block" disabled={loading}>Suspend Member</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Group;
