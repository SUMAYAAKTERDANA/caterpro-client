'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';

const STATUS_FLOW = ['Confirmed', 'Preparation', 'In Progress', 'Completed'];

export default function ManagerEventsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings/manager');
      setBookings((res.data || []).filter(b => ['Confirmed', 'Preparation', 'In Progress', 'Completed'].includes(b.bookingStatus)));
    } catch { setBookings([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      toast.success(`Status updated to ${status}`);
      fetchEvents();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const nextStatus = (current) => {
    const idx = STATUS_FLOW.indexOf(current);
    return idx >= 0 && idx < STATUS_FLOW.length - 1 ? STATUS_FLOW[idx + 1] : null;
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Confirmed Events</h1>

      {loading ? <div className="animate-pulse space-y-3">{[1,2,3].map(i => <div key={i} className="h-32 bg-white rounded-xl"></div>)}</div>
      : bookings.length === 0 ? <div className="bg-white rounded-xl p-12 text-center text-gray-500">No confirmed events yet</div>
      : (
        <div className="space-y-4">
          {bookings.map(b => {
            const next = nextStatus(b.bookingStatus);
            return (
              <div key={b._id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{b.packageName}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${b.bookingStatus === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{b.bookingStatus}</span>
                      {b.bookingStatus === 'Completed' && b.paymentStatus === 'Pending' && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">Awaiting Payment</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">Customer: <span className="font-medium">{b.customer?.name}</span></p>
                    <p className="text-sm text-gray-600">Event: {b.eventType} • {new Date(b.eventDate).toLocaleDateString()} • {b.eventLocation}</p>
                    <p className="text-sm text-gray-600">Guests: {b.guestCount} • Total: <span className="font-semibold text-orange-600">৳{b.totalAmount?.toLocaleString()}</span></p>
                  </div>
                  <div className="flex flex-col gap-2 min-w-[160px]">
                    {next && (
                      <button onClick={() => updateStatus(b._id, next)} className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700">
                        Mark as {next}
                      </button>
                    )}
                    {b.bookingStatus === 'Completed' && (
                      <span className="text-center text-xs text-gray-500 bg-gray-100 rounded-lg py-2">Event Completed ✓</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

