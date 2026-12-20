'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [bookingStatus, setBookingStatus] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (customerName) params.set('customerName', customerName);
      if (bookingStatus) params.set('bookingStatus', bookingStatus);
      if (paymentStatus) params.set('paymentStatus', paymentStatus);
      const res = await api.get(`/bookings/all?${params.toString()}`);
      setBookings(res.data || []);
    } catch { setBookings([]); }
    finally { setLoading(false); }
  }, [customerName, bookingStatus, paymentStatus]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Bookings</h1>

      <div className="bg-white rounded-xl p-4 mb-6 flex flex-wrap gap-3 border border-gray-100">
        <input type="text" placeholder="Search customer name..." value={customerName} onChange={e => setCustomerName(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 flex-1 min-w-[200px]" />
        <select value={bookingStatus} onChange={e => setBookingStatus(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900">
          <option value="">All Statuses</option>
          <option>Pending</option><option>Confirmed</option><option>Preparation</option>
          <option>In Progress</option><option>Completed</option><option>Cancelled</option><option>Rejected</option>
        </select>
        <select value={paymentStatus} onChange={e => setPaymentStatus(e.target.value)} className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900">
          <option value="">All Payments</option><option>Pending</option><option>Paid</option><option>Failed</option><option>Refunded</option>
        </select>
      </div>

      {loading ? <div className="animate-pulse h-64 bg-white rounded-xl"></div> : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 border-b bg-gray-50">
              <tr><th className="p-4">Customer</th><th>Package</th><th>Manager</th><th>Event Date</th><th>Total</th><th>Booking</th><th>Payment</th></tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b._id} className="border-b last:border-0">
                  <td className="p-4 font-medium text-gray-900">{b.customer?.name}</td>
                  <td className="text-gray-600">{b.packageName}</td>
                  <td className="text-gray-600">{b.manager?.businessName || b.manager?.name}</td>
                  <td className="text-gray-500">{new Date(b.eventDate).toLocaleDateString()}</td>
                  <td className="font-semibold text-orange-600">৳{b.totalAmount?.toLocaleString()}</td>
                  <td><span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">{b.bookingStatus}</span></td>
                  <td><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${b.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{b.paymentStatus}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}