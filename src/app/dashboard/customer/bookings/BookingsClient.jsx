'use client';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function BookingsClient() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = useCallback(async () => {
    try {
      const res = await api.get('/bookings/my');
      setBookings(res.data || []);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleCancel = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    try {
      await api.patch(`/bookings/${id}/cancel`);
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  if (loading) return <div className="animate-pulse space-y-3">{[1,2,3].map(i => <div key={i} className="h-24 bg-white rounded-xl"></div>)}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Bookings</h1>
      {bookings.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center text-gray-500">
          No bookings yet. <Link href="/packages" className="text-orange-600 font-semibold">Explore packages →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map(b => (
            <div key={b._id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img src={b.packageImage} alt={b.packageName} className="w-20 h-20 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{b.packageName}</h3>
                    <p className="text-sm text-gray-500">Event: {new Date(b.eventDate).toLocaleDateString()} • {b.guestCount} guests</p>
                    <p className="text-sm text-gray-500">Location: {b.eventLocation}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-bold text-orange-600">৳{b.totalAmount?.toLocaleString()}</p>
                    <div className="flex gap-2 mt-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${b.bookingStatus === 'Completed' ? 'bg-green-100 text-green-700' : b.bookingStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : b.bookingStatus === 'Rejected' || b.bookingStatus === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>{b.bookingStatus}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${b.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{b.paymentStatus}</span>
                    </div>
                  </div>
                  {b._id && (
                    <Link href={`/dashboard/customer/bookings/${b._id}`} className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-medium">Details</Link>
                  )}
                </div>
              </div>
              {b.bookingStatus === 'Pending' && (
                <button onClick={() => handleCancel(b._id)} className="mt-3 text-sm text-red-600 hover:underline">Cancel Request</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}