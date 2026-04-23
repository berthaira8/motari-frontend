import React, { useState, useEffect } from 'react';
import { Trash2, Edit, Check, X } from 'lucide-react';
import API from '../api/axios';

const TABS = ['Users', 'Rides', 'Groups', 'Payments'];

const AdminManage = () => {
  const [tab, setTab] = useState('Users');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const endpoints = { Users: '/admin/users', Rides: '/admin/rides', Groups: '/admin/groups', Payments: '/admin/payments' };
  const deleteEndpoints = { Users: '/admin/users', Rides: '/admin/rides', Groups: '/admin/groups' };

  useEffect(() => {
    setLoading(true);
    setEditId(null);
    API.get(endpoints[tab]).then(r => setData(r.data)).catch(() => setData([])).finally(() => setLoading(false));
  }, [tab]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    await API.delete(`${deleteEndpoints[tab]}/${id}`);
    setData(prev => prev.filter(item => item.id !== id));
  };

  const handleEdit = (item) => { setEditId(item.id); setEditData({ fullName: item.fullName, email: item.email, role: item.role, phone: item.phone }); };

  const handleSave = async (id) => {
    const updated = await API.put(`/admin/users/${id}`, editData);
    setData(prev => prev.map(item => item.id === id ? updated.data : item));
    setEditId(null);
  };

  const renderUsers = () => (
    <table className="admin-table">
      <thead><tr><th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Verified</th><th>Actions</th></tr></thead>
      <tbody>
        {data.map((u, i) => (
          <tr key={u.id}>
            <td>{i + 1}</td>
            <td>{editId === u.id ? <input value={editData.fullName} onChange={e => setEditData({ ...editData, fullName: e.target.value })} className="admin-input" /> : u.fullName}</td>
            <td>{editId === u.id ? <input value={editData.email} onChange={e => setEditData({ ...editData, email: e.target.value })} className="admin-input" /> : u.email}</td>
            <td>{editId === u.id ? <input value={editData.phone} onChange={e => setEditData({ ...editData, phone: e.target.value })} className="admin-input" /> : u.phone}</td>
            <td>{editId === u.id
              ? <select value={editData.role} onChange={e => setEditData({ ...editData, role: e.target.value })} className="admin-input">
                  {['PASSENGER', 'MOTARI', 'LEADER', 'ADMIN'].map(r => <option key={r}>{r}</option>)}
                </select>
              : <span className={`badge badge-${u.role?.toLowerCase()}`}>{u.role}</span>}
            </td>
            <td><span className={`badge ${u.isVerified ? 'badge-green' : 'badge-red'}`}>{u.isVerified ? 'Yes' : 'No'}</span></td>
            <td style={{ display: 'flex', gap: 6 }}>
              {editId === u.id
                ? <><button className="btn btn-sm btn-primary" onClick={() => handleSave(u.id)}><Check size={14} /></button>
                    <button className="btn btn-sm btn-secondary" onClick={() => setEditId(null)}><X size={14} /></button></>
                : <><button className="btn btn-sm btn-secondary" onClick={() => handleEdit(u)}><Edit size={14} /></button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.id)}><Trash2 size={14} /></button></>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderRides = () => (
    <table className="admin-table">
      <thead><tr><th>#</th><th>ID</th><th>Status</th><th>From</th><th>To</th><th>Fare</th><th>Actions</th></tr></thead>
      <tbody>
        {data.map((r, i) => (
          <tr key={r.id}>
            <td>{i + 1}</td><td>{r.id}</td>
            <td><span className="badge badge-green">{r.status}</span></td>
            <td>{r.pickupLocation}</td><td>{r.dropoffLocation}</td><td>{r.fare} RWF</td>
            <td><button className="btn btn-sm btn-danger" onClick={() => handleDelete(r.id)}><Trash2 size={14} /></button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderGroups = () => (
    <table className="admin-table">
      <thead><tr><th>#</th><th>Name</th><th>Description</th><th>Actions</th></tr></thead>
      <tbody>
        {data.map((g, i) => (
          <tr key={g.id}>
            <td>{i + 1}</td><td>{g.name}</td><td>{g.description}</td>
            <td><button className="btn btn-sm btn-danger" onClick={() => handleDelete(g.id)}><Trash2 size={14} /></button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderPayments = () => (
    <table className="admin-table">
      <thead><tr><th>#</th><th>ID</th><th>Amount</th><th>Status</th><th>Method</th><th>Date</th></tr></thead>
      <tbody>
        {data.map((p, i) => (
          <tr key={p.id}>
            <td>{i + 1}</td><td>{p.id}</td><td>{p.amount} RWF</td>
            <td><span className="badge badge-green">{p.status}</span></td>
            <td>{p.method}</td><td>{new Date(p.createdAt).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renders = { Users: renderUsers, Rides: renderRides, Groups: renderGroups, Payments: renderPayments };

  return (
    <div>
      <h2 className="page-title">⚙️ System Management</h2>
      <div className="tab-bar" style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {TABS.map(t => (
          <button key={t} className={`btn ${tab === t ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <div className="card" style={{ overflowX: 'auto' }}>
        <h3>{tab} ({data.length})</h3>
        {loading ? <p>Loading...</p> : data.length === 0 ? <p className="empty-state">No {tab.toLowerCase()} found.</p> : renders[tab]()}
      </div>
    </div>
  );
};

export default AdminManage;
