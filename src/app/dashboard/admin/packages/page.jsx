'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Trash2, Eye, EyeOff } from 'lucide-react';

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPackages = useCallback(async () => {
    setLoading(true);
    try { const res = await api.get('/packages?limit=100'); setPackages(res.data.packages || []); }
    catch { setPackages([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchPackages(); }, [fetchPackages]);

  const toggleVisible = async (pkg) => {
    try {
      await api.put(`/packages/${pkg._id}`, { isVisible: !pkg.isVisible });
      toast.success(`Package ${!pkg.isVisible ? 'visible' : 'hidden'}`);
      fetchPackages();
    } catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this package?')) return;
    try { await api.delete(`/packages/${id}`); toast.success('Deleted'); fetchPackages(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Catering Packages</h1>
      {loading ? <div className="animate-pulse h-64 bg-white rounded-xl"></div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map(p => (
            <div key={p._id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
              <img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full">{p.category}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${p.isVisible ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{p.isVisible ? 'Visible' : 'Hidden'}</span>
                </div>
                <h3 className="font-semibold text-gray-900">{p.name}</h3>
                <p className="text-sm text-gray-500 mt-1">৳{p.pricePerPerson}/person • Min {p.minGuests}</p>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => toggleVisible(p)} className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-sm hover:bg-blue-100">
                    {p.isVisible ? <><EyeOff size={14} /> Hide</> : <><Eye size={14} /> Show</>}
                  </button>
                  <button onClick={() => handleDelete(p._id)} className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-red-50 text-red-600 rounded-lg text-sm hover:bg-red-100">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

