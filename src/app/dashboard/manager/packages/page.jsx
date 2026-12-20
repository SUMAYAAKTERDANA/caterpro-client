'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, X, Utensils } from 'lucide-react';

const emptyForm = {
  name: '', description: '', category: 'Wedding Catering', image: '',
  pricePerPerson: '', minGuests: '', additionalInfo: '', isFeatured: false,
  menuItems: []
};

const emptyMenuItem = { name: '', image: '', description: '', foodCategory: 'Main Course' };

export default function ManagerPackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchPackages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/packages/mine');
      setPackages(res.data || []);
    } catch { setPackages([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchPackages(); }, [fetchPackages]);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };

  const openEdit = (pkg) => {
    setEditing(pkg);
    setForm({
      name: pkg.name, description: pkg.description, category: pkg.category,
      image: pkg.image, pricePerPerson: pkg.pricePerPerson, minGuests: pkg.minGuests,
      additionalInfo: pkg.additionalInfo || '', isFeatured: pkg.isFeatured,
      menuItems: pkg.menuItems || []
    });
    setShowModal(true);
  };

  const addMenuItem = () => setForm({ ...form, menuItems: [...form.menuItems, { ...emptyMenuItem }] });
  const updateMenuItem = (idx, key, value) => {
    const items = [...form.menuItems];
    items[idx][key] = value;
    setForm({ ...form, menuItems: items });
  };
  const removeMenuItem = (idx) => setForm({ ...form, menuItems: form.menuItems.filter((_, i) => i !== idx) });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        pricePerPerson: Number(form.pricePerPerson),
        minGuests: Number(form.minGuests)
      };
      if (editing) await api.put(`/packages/${editing._id}`, payload);
      else await api.post('/packages', payload);
      toast.success(editing ? 'Package updated' : 'Package created');
      setShowModal(false);
      fetchPackages();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this package?')) return;
    try {
      await api.delete(`/packages/${id}`);
      toast.success('Deleted');
      fetchPackages();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to delete'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Catering Packages</h1>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium">
          <Plus size={18} /> Create Package
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="h-80 bg-white rounded-xl animate-pulse"></div>)}
        </div>
      ) : packages.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center">
          <Utensils size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 mb-4">No packages yet</p>
          <button onClick={openCreate} className="px-5 py-2.5 bg-orange-600 text-white rounded-lg font-medium">Create Your First Package</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map(pkg => (
            <div key={pkg._id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
              <img src={pkg.image} alt={pkg.name} className="w-full h-40 object-cover" />
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full">{pkg.category}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${pkg.isVisible ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{pkg.isVisible ? 'Visible' : 'Hidden'}</span>
                </div>
                <h3 className="font-semibold text-gray-900">{pkg.name}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mt-1">{pkg.description}</p>
                <div className="flex justify-between items-center mt-3 text-sm">
                  <span className="font-bold text-orange-600">৳{pkg.pricePerPerson}/person</span>
                  <span className="text-gray-500">Min {pkg.minGuests} guests</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">🍽️ {pkg.menuItems?.length || 0} menu items</p>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => openEdit(pkg)} className="flex-1 flex items-center justify-center gap-1 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm font-medium">
                    <Edit size={15} /> Edit
                  </button>
                  <button onClick={() => handleDelete(pkg._id)} className="flex-1 flex items-center justify-center gap-1 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-sm font-medium">
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 my-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">{editing ? 'Edit Package' : 'Create Package'}</h2>
              <button onClick={() => setShowModal(false)}><X size={22} /></button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Package Name *</label>
                  <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900">
                    <option>Wedding Catering</option><option>Corporate Catering</option><option>Birthday Catering</option>
                    <option>Outdoor Catering</option><option>Family Gathering</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea required rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL *</label>
                <input type="url" required value={form.image} onChange={e => setForm({ ...form, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price per Person (৳) *</label>
                  <input type="number" required min={1} value={form.pricePerPerson} onChange={e => setForm({ ...form, pricePerPerson: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min Guests *</label>
                  <input type="number" required min={1} value={form.minGuests} onChange={e => setForm({ ...form, minGuests: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Additional Info</label>
                <textarea rows={2} value={form.additionalInfo} onChange={e => setForm({ ...form, additionalInfo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} />
                <span className="text-sm text-gray-700">Featured on Home Page</span>
              </label>

              {/* Menu Items */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">Menu Items ({form.menuItems.length})</h3>
                  <button type="button" onClick={addMenuItem} className="flex items-center gap-1 px-3 py-1.5 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium hover:bg-orange-200">
                    <Plus size={15} /> Add Item
                  </button>
                </div>
                <div className="space-y-3">
                  {form.menuItems.map((item, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-3 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Item #{idx + 1}</span>
                        <button type="button" onClick={() => removeMenuItem(idx)} className="text-red-600"><X size={16} /></button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <input type="text" placeholder="Item name" value={item.name} onChange={e => updateMenuItem(idx, 'name', e.target.value)}
                          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-900" />
                        <select value={item.foodCategory} onChange={e => updateMenuItem(idx, 'foodCategory', e.target.value)}
                          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-900">
                          <option>Main Course</option><option>Appetizer</option><option>Dessert</option><option>Beverage</option><option>Side Dish</option>
                        </select>
                      </div>
                      <input type="text" placeholder="Short description" value={item.description} onChange={e => updateMenuItem(idx, 'description', e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-900" />
                      <input type="url" placeholder="Image URL (optional)" value={item.image} onChange={e => updateMenuItem(idx, 'image', e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-900" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-gray-200 rounded-lg font-medium text-gray-700">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 disabled:opacity-60">
                  {saving ? 'Saving...' : editing ? 'Update Package' : 'Create Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}