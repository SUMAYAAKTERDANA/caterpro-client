'use client';
import { useEffect, useState, Suspense } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

function ManagerBookingDetailContent() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    api.get(`/bookings/${id}`)
      .then(r => setBooking(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
  if (!booking) return <div className="text-center py-20 text-gray-500">Booking not found</div>;

  return (
    <div className="space-y-6">
      <Link href="/dashboard/manager/bookings" className="inline-flex items-center gap-1 text-orange-600 font-medium hover:underline">
        <ArrowLeft size={18} /> Back
      </Link>
      <h1 className="text-2xl font-bold text-gray-900">Booking Details</h1>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Customer & Event</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div><span className="text-gray-500">Customer:</span> <span className="font-medium text-gray-900">{booking.customer?.name}</span></div>
          <div><span className="text-gray-500">Email:</span> <span className="font-medium text-gray-900">{booking.customer?.email}</span></div>
          <div><span className="text-gray-500">Event Type:</span> <span className="font-medium text-gray-900">{booking.eventType}</span></div>
          <div><span className="text-gray-500">Event Date:</span> <span className="font-medium text-gray-900">{new Date(booking.eventDate).toLocaleDateString()}</span></div>
          <div><span className="text-gray-500">Location:</span> <span className="font-medium text-gray-900">{booking.eventLocation}</span></div>
          <div><span className="text-gray-500">Guests:</span> <span className="font-medium text-gray-900">{booking.guestCount}</span></div>
        </div>
        {booking.specialInstructions && (
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
            <p className="text-sm text-gray-700"><strong>Special:</strong> {booking.specialInstructions}</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Package & Pricing</h2>
        <p className="text-gray-900 font-medium">{booking.packageName}</p>
        <p className="text-sm text-gray-500 mt-1">
          ৳{booking.pricePerPerson} × {booking.guestCount} = <span className="font-bold text-orange-600">৳{booking.totalAmount?.toLocaleString()}</span>
        </p>
        <div className="flex gap-2 mt-4">
          <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">{booking.bookingStatus}</span>
          <span className={`px-3 py-1 rounded-full text-sm ${booking.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
            {booking.paymentStatus}
          </span>
        </div>
      </div>

      {booking.package?.menuItems?.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Included Menu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {booking.package.menuItems.map((m, i) => (
              <div key={i} className="flex gap-3 bg-gray-50 rounded-lg p-3">
                <span className="text-xl">🍲</span>
                <div>
                  <p className="font-medium text-gray-900">{m.name}</p>
                  <p className="text-xs text-gray-500">{m.foodCategory}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ManagerBookingDetail() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ManagerBookingDetailContent />
    </Suspense>
  );
}