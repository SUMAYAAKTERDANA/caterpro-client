'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function ManagerBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchBookings = useCallback(async () => {
    try {
      const res = await api.get('/bookings/manager');
      setBookings(res.data || []);
    } catch (err) {
      console.error('Booking fetch error:', err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      toast.success(`Booking ${status}`);
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.bookingStatus === filter);

  if (loading) return (
    <div className="animate-pulse space-y-3">
      {[1, 2, 3].map(i => <div key={i} className="h-28 bg-white rounded-xl"></div>)}
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Booking Requests</h1>

      <div className="flex gap-2 mb-6 flex-wrap">
        {['all', 'Pending', 'Confirmed', 'Rejected'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${filter === f ? 'bg-orange-600 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'}`}>
            {f === 'all' ? 'All' : f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center text-gray-500">No bookings found</div>
      ) : (
        <div className="space-y-4">
          {filtered.map(b => (
            <div key={b._id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900">{b.packageName}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${b.bookingStatus === 'Completed' ? 'bg-green-100 text-green-700' : b.bookingStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : b.bookingStatus === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>{b.bookingStatus}</span>
                  </div>
                  <p className="text-sm text-gray-600">Customer: <span className="font-medium">{b.customer?.name}</span> ({b.customer?.email})</p>
                  <p className="text-sm text-gray-600">Event: {b.eventType} • {new Date(b.eventDate).toLocaleDateString()} • {b.eventLocation}</p>
                  <p className="text-sm text-gray-600">Guests: {b.guestCount} • Total: <span className="font-semibold text-orange-600">৳{b.totalAmount?.toLocaleString()}</span></p>
                  {b.specialInstructions && <p className="text-xs text-gray-500 mt-1">Note: {b.specialInstructions}</p>}
                </div>
                <div className="flex flex-col gap-2 min-w-[140px]">
                  {b._id && (
                    <Link href={`/dashboard/manager/bookings/${b._id}`} className="text-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">View Details</Link>
                  )}
                  {b.bookingStatus === 'Pending' && (
                    <>
                      <button onClick={() => updateStatus(b._id, 'Confirmed')} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">Accept</button>
                      <button onClick={() => updateStatus(b._id, 'Rejected')} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">Reject</button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

