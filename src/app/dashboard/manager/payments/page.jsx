'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';

export default function ManagerPaymentsPage() {
  const [transactions, setTransactions] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [txRes, bkRes] = await Promise.all([
        api.get('/payments/manager'),
        api.get('/bookings/manager')
      ]);
      setTransactions(txRes.data || []);
      setBookings(bkRes.data || []);
    } catch { }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const totalReceived = transactions.filter(t => t.status === 'Success').reduce((sum, t) => sum + t.amount, 0);
  const awaitingPayment = bookings.filter(b => b.bookingStatus === 'Completed' && b.paymentStatus !== 'Paid');

  if (loading) return <div className="animate-pulse space-y-4"><div className="h-24 bg-white rounded-xl"></div><div className="h-64 bg-white rounded-xl"></div></div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Payments & Revenue</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">Total Revenue Received</p>
          <p className="text-3xl font-bold text-orange-600 mt-1">৳{totalReceived.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">Successful Transactions</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{transactions.filter(t => t.status === 'Success').length}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">Awaiting Payment</p>
          <p className="text-3xl font-bold text-red-600 mt-1">{awaitingPayment.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="font-bold text-gray-900 mb-4">Completed Events Awaiting Payment</h2>
        {awaitingPayment.length === 0 ? <p className="text-gray-500 text-sm">None</p> : (
          <div className="space-y-2">
            {awaitingPayment.map(b => (
              <div key={b._id} className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 text-sm">{b.packageName}</p>
                  <p className="text-xs text-gray-500">Customer: {b.customer?.name} • {new Date(b.eventDate).toLocaleDateString()}</p>
                </div>
                <span className="font-bold text-red-600">৳{b.totalAmount?.toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-bold text-gray-900 mb-4">Transaction History</h2>
        {transactions.length === 0 ? <p className="text-gray-500 text-sm">No transactions yet</p> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-gray-500 border-b">
                <tr><th className="py-3">Customer</th><th>Booking</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {transactions.map(t => (
                  <tr key={t._id} className="border-b last:border-0">
                    <td className="py-3 font-medium text-gray-900">{t.customer?.name}</td>
                    <td className="text-gray-600">{t.booking?.packageName || '—'}</td>
                    <td className="font-bold text-orange-600">৳{t.amount?.toLocaleString()}</td>
                    <td className="text-gray-600">{t.paymentMethod}</td>
                    <td><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${t.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{t.status}</span></td>
                    <td className="text-gray-500">{new Date(t.createdAt).toLocaleDateString()}</td>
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

