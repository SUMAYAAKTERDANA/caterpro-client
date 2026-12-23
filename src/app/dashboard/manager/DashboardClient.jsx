'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { Package, ClipboardList, CheckCircle, DollarSign, Clock, TrendingUp } from 'lucide-react';

export default function ManagerDashboardClient() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/manager').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="animate-pulse space-y-4">
      <div className="h-32 bg-white rounded-xl"></div>
      <div className="h-64 bg-white rounded-xl"></div>
    </div>
  );

  const stats = data?.stats || { totalBookings: 0, confirmed: 0, completed: 0, totalRevenue: 0, awaitingPayment: 0 };

  const cards = [
    { label: 'Total Packages', value: data?.totalPackages || 0, icon: <Package size={24} />, color: 'bg-blue-100 text-blue-600' },
    { label: 'Booking Requests', value: stats.totalBookings, icon: <ClipboardList size={24} />, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Confirmed', value: stats.confirmed, icon: <CheckCircle size={24} />, color: 'bg-green-100 text-green-600' },
    { label: 'Completed Events', value: stats.completed, icon: <CheckCircle size={24} />, color: 'bg-purple-100 text-purple-600' },
    { label: 'Total Revenue', value: `৳${(stats.totalRevenue || 0).toLocaleString()}`, icon: <DollarSign size={24} />, color: 'bg-orange-100 text-orange-600' },
    { label: 'Awaiting Payment', value: stats.awaitingPayment, icon: <Clock size={24} />, color: 'bg-red-100 text-red-600' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Manager Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cards.map((c, i) => (
          <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className={`w-12 h-12 rounded-lg ${c.color} flex items-center justify-center mb-3`}>{c.icon}</div>
            <p className="text-2xl font-bold text-gray-900">{c.value}</p>
            <p className="text-sm text-gray-500">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900 flex items-center gap-2"><TrendingUp size={20} className="text-orange-600" /> Payment & Revenue</h2>
            <Link href="/dashboard/manager/payments" className="text-sm text-orange-600 font-medium">View all</Link>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between p-3 bg-orange-50 rounded-lg">
              <span className="text-sm text-gray-700">Total Revenue Received</span>
              <span className="font-bold text-orange-600">৳{(stats.totalRevenue || 0).toLocaleString()}</span>
            </div>
            <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm text-gray-700">Successful Transactions</span>
              <span className="font-bold text-gray-900">{data?.txCount || 0}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">My Packages</h2>
            <Link href="/dashboard/manager/packages" className="text-sm text-orange-600 font-medium">Manage</Link>
          </div>
          {(!data?.packages || data.packages.length === 0) ? (
            <p className="text-gray-500 text-sm py-6 text-center">No packages yet. <Link href="/dashboard/manager/packages" className="text-orange-600 font-semibold">Create one →</Link></p>
          ) : (
            <div className="space-y-2">
              {data.packages.slice(0, 4).map(p => (
                <div key={p._id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{p.name}</p>
                    <p className="text-xs text-gray-500">৳{p.pricePerPerson}/person</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}