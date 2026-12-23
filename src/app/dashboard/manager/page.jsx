'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Users, UserCheck, Package, Calendar, CheckCircle, DollarSign } from 'lucide-react';

export default function AdminDashboardClient() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/admin').then(r => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="animate-pulse space-y-4">
      <div className="h-32 bg-white rounded-xl"></div>
      <div className="h-64 bg-white rounded-xl"></div>
    </div>
  );

  const s = stats || { customers: 0, managers: 0, packages: 0, totalBookings: 0, completedEvents: 0, totalRevenue: 0 };
  const cards = [
    { label: 'Registered Customers', value: s.customers, icon: <Users size={24} />, color: 'bg-blue-100 text-blue-600' },
    { label: 'Catering Managers', value: s.managers, icon: <UserCheck size={24} />, color: 'bg-purple-100 text-purple-600' },
    { label: 'Catering Packages', value: s.packages, icon: <Package size={24} />, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Total Bookings', value: s.totalBookings, icon: <Calendar size={24} />, color: 'bg-green-100 text-green-600' },
    { label: 'Completed Events', value: s.completedEvents, icon: <CheckCircle size={24} />, color: 'bg-teal-100 text-teal-600' },
    { label: 'Total Revenue', value: `৳${(s.totalRevenue || 0).toLocaleString()}`, icon: <DollarSign size={24} />, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c, i) => (
          <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className={`w-12 h-12 rounded-lg ${c.color} flex items-center justify-center mb-3`}>{c.icon}</div>
            <p className="text-2xl font-bold text-gray-900">{c.value}</p>
            <p className="text-sm text-gray-500">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

