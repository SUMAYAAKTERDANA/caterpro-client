'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Search } from 'lucide-react';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/users/customers${search ? `?search=${search}` : ''}`);
      setCustomers(res.data || []);
    } catch { setCustomers([]); }
    finally { setLoading(false); }
  }, [search]);

  useEffect(() => { fetchCustomers(); }, [fetchCustomers]);

  const changeRole = async (id, role) => {
    if (!confirm(`Change role to ${role}?`)) return;
    try {
      await api.patch(`/users/${id}/role`, { role });
      toast.success('Role updated');
      fetchCustomers();
    } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Customers</h1>
      <div className="relative mb-4 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input type="text" placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
      </div>

      {loading ? <div className="animate-pulse h-64 bg-white rounded-xl"></div> : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 border-b bg-gray-50">
              <tr><th className="p-4">Name</th><th>Email</th><th>Joined</th><th>Role</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c._id} className="border-b last:border-0">
                  <td className="p-4 font-medium text-gray-900">{c.name}</td>
                  <td className="text-gray-600">{c.email}</td>
                  <td className="text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</td>
                  <td><span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">{c.role}</span></td>
                  <td className="flex gap-2">
                    <button onClick={() => changeRole(c._id, 'manager')} className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200">Make Manager</button>
                    <button onClick={() => changeRole(c._id, 'admin')} className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">Make Admin</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

