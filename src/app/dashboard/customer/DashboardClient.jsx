'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { Calendar, Clock, CheckCircle, DollarSign } from 'lucide-react';

export default function DashboardClient() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/customer')
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="animate-pulse space-y-4">
      <div className="h-32 bg-white rounded-xl"></div>
      <div className="h-64 bg-white rounded-xl"></div>
    </div>
  );

  const stats = data?.stats || { totalBookings: 0, pending: 0, confirmed: 0, completed: 0, totalPaid: 0 };
  const recent = data?.recentBookings || [];

  const cards = [
    { label: 'Total Bookings', value: stats.totalBookings, icon: <Calendar size={24} />, color: 'bg-blue-100 text-blue-600' },
    { label: 'Pending Requests', value: stats.pending, icon: <Clock size={24} />, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Confirmed', value: stats.confirmed, icon: <CheckCircle size={24} />, color: 'bg-green-100 text-green-600' },
    { label: 'Completed', value: stats.completed, icon: <CheckCircle size={24} />, color: 'bg-purple-100 text-purple-600' },
    { label: 'Total Paid', value: `৳${(stats.totalPaid || 0).toLocaleString()}`, icon: <DollarSign size={24} />, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {cards.map((c, i) => (
          <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className={`w-12 h-12 rounded-lg ${c.color} flex items-center justify-center mb-3`}>{c.icon}</div>
            <p className="text-2xl font-bold text-gray-900">{c.value}</p>
            <p className="text-sm text-gray-500">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Recent Bookings</h2>
          <Link href="/dashboard/customer/bookings" className="text-sm text-orange-600 font-medium hover:underline">View All</Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No bookings yet. <Link href="/packages" className="text-orange-600 font-semibold">Explore packages →</Link></p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-gray-500 border-b">
                <tr><th className="py-3">Package</th><th>Event Date</th><th>Guests</th><th>Total</th><th>Status</th></tr>
              </thead>
              <tbody>
                {recent.map(b => (
                  <tr key={b._id} className="border-b last:border-0">
                    <td className="py-3 font-medium text-gray-900">{b.packageName}</td>
                    <td>{new Date(b.eventDate).toLocaleDateString()}</td>
                    <td>{b.guestCount}</td>
                    <td className="font-semibold text-orange-600">৳{b.totalAmount?.toLocaleString()}</td>
                    <td><span className={`px-2 py-1 rounded-full text-xs font-medium ${b.bookingStatus === 'Completed' ? 'bg-green-100 text-green-700' : b.bookingStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'}`}>{b.bookingStatus}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}