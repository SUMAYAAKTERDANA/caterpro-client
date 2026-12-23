'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, X } from 'lucide-react';

export default function AdminManagersPage() {
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', businessName: '' });
  const [saving, setSaving] = useState(false);

  const fetchManagers = useCallback(async () => {
    setLoading(true);
    try { const res = await api.get('/users/managers'); setManagers(res.data || []); }
    catch { setManagers([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchManagers(); }, [fetchManagers]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/users/managers', form);
      toast.success('Manager created');
      setShowModal(false);
      setForm({ name: '', email: '', password: '', businessName: '' });
      fetchManagers();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const toggleActive = async (m) => {
    try {
      await api.patch(`/users/${m._id}/active`, { isActive: !m.isActive });
      toast.success(`Manager ${!m.isActive ? 'activated' : 'deactivated'}`);
      fetchManagers();
    } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manage Catering Managers</h1>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium">
          <Plus size={18} /> Add Manager
        </button>
      </div>

      {loading ? <div className="animate-pulse h-64 bg-white rounded-xl"></div> : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 border-b bg-gray-50">
              <tr><th className="p-4">Name</th><th>Email</th><th>Business</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {managers.map(m => (
                <tr key={m._id} className="border-b last:border-0">
                  <td className="p-4 font-medium text-gray-900">{m.name}</td>
                  <td className="text-gray-600">{m.email}</td>
                  <td className="text-gray-600">{m.businessName || '—'}</td>
                  <td><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${m.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{m.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td><button onClick={() => toggleActive(m)} className="text-sm text-orange-600 font-medium hover:underline">{m.isActive ? 'Deactivate' : 'Activate'}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-900">Add Manager</h2>
              <button onClick={() => setShowModal(false)}><X size={22} /></button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3">
              <input required type="text" placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-gray-900" />
              <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-gray-900" />
              <input required type="password" placeholder="Password (min 6)" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-gray-900" />
              <input type="text" placeholder="Business Name" value={form.businessName} onChange={e => setForm({ ...form, businessName: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-gray-900" />
              <button type="submit" disabled={saving} className="w-full py-2.5 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 disabled:opacity-60">{saving ? 'Creating...' : 'Create Manager'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

