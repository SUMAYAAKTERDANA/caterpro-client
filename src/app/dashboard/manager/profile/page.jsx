'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function ManagerProfilePage() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    image: user?.image || '',
    businessName: user?.businessName || '',
    businessDescription: user?.businessDescription || '',
    businessImage: user?.businessImage || ''
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/users/profile', form);
      await refreshUser();
      toast.success('Profile updated');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to update'); }
    finally { setSaving(false); }
  };

  const inputCls = "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900";
  const labelCls = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Business Profile</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-orange-600 text-white flex items-center justify-center text-3xl font-bold">
            {(user?.businessName || user?.name)?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-lg">{user?.businessName || user?.name}</p>
            <p className="text-gray-500">{user?.email}</p>
            <span className="text-xs px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full">Catering Manager</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="font-semibold text-gray-900 pt-2 border-t">Personal Info</h3>
          <div><label className={labelCls}>Full Name</label><input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} /></div>
          <div><label className={labelCls}>Phone</label><input type="text" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputCls} /></div>
          <div><label className={labelCls}>Address</label><input type="text" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className={inputCls} /></div>

          <h3 className="font-semibold text-gray-900 pt-4 border-t">Business Info</h3>
          <div><label className={labelCls}>Business Name</label><input type="text" value={form.businessName} onChange={e => setForm({ ...form, businessName: e.target.value })} className={inputCls} /></div>
          <div><label className={labelCls}>Business Description</label><textarea rows={3} value={form.businessDescription} onChange={e => setForm({ ...form, businessDescription: e.target.value })} className={inputCls} /></div>
          <div><label className={labelCls}>Business Image URL</label><input type="url" value={form.businessImage} onChange={e => setForm({ ...form, businessImage: e.target.value })} placeholder="https://..." className={inputCls} /></div>

          <button type="submit" disabled={saving} className="px-6 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium disabled:opacity-60">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}

