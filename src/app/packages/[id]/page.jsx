'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { Users, Utensils, Calendar, MapPin, ArrowLeft } from 'lucide-react';

export default function PackageDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({
    eventDate: '', eventLocation: '', eventType: 'Wedding', guestCount: '', specialInstructions: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get(`/packages/${id}`)
      .then(res => setPkg(res.data))
      .catch(() => toast.error('Package not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to book');
      router.push('/login');
      return;
    }
    if (user.role !== 'customer') {
      toast.error('Only customers can book packages');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/bookings', { ...booking, packageId: id });
      toast.success('Booking request submitted!');
      router.push('/dashboard/customer/bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  if (!pkg) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-xl text-gray-600 mb-4">Package not found</p>
        <Link href="/packages" className="text-orange-600 font-semibold">← Back to Packages</Link>
      </div>
    );
  }

  const total = pkg.pricePerPerson * (Number(booking.guestCount) || 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/packages" className="inline-flex items-center gap-1 text-orange-600 font-medium mb-6 hover:underline">
          <ArrowLeft size={18} /> Back to Packages
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
              <img src={pkg.image} alt={pkg.name} className="w-full h-80 object-cover" />
              <div className="p-6">
                <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full">{pkg.category}</span>
                <h1 className="text-3xl font-bold text-gray-900 mt-3">{pkg.name}</h1>
                <p className="text-gray-600 mt-2">{pkg.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-orange-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Price / Person</p>
                    <p className="text-2xl font-bold text-orange-600">৳{pkg.pricePerPerson}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Min Guests</p>
                    <p className="text-2xl font-bold text-gray-900">{pkg.minGuests}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Menu Items</p>
                    <p className="text-2xl font-bold text-gray-900">{pkg.menuItems?.length || 0}</p>
                  </div>
                </div>

                {pkg.additionalInfo && (
                  <div className="mt-6">
                    <h3 className="font-semibold text-gray-900 mb-2">Additional Information</h3>
                    <p className="text-gray-600 text-sm">{pkg.additionalInfo}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Menu Items */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Utensils size={22} className="text-orange-600" /> Included Menu Items
              </h2>
              {pkg.menuItems?.length === 0 ? (
                <p className="text-gray-500">No menu items listed</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pkg.menuItems?.map((item, i) => (
                    <div key={i} className="flex gap-3 border border-gray-100 rounded-lg p-3">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                      ) : (
                        <div className="w-20 h-20 rounded-lg bg-orange-50 flex items-center justify-center text-2xl">🍲</div>
                      )}
                      <div>
                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">{item.foodCategory}</span>
                        <h4 className="font-semibold text-gray-900 mt-1">{item.name}</h4>
                        <p className="text-sm text-gray-500">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Manager Info */}
            {pkg.manager && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Catering Business</h2>
                <div className="flex items-center gap-4">
                  {pkg.manager.businessImage ? (
                    <img src={pkg.manager.businessImage} alt={pkg.manager.businessName} className="w-16 h-16 rounded-full object-cover" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-2xl font-bold text-orange-600">
                      {pkg.manager.businessName?.charAt(0) || 'C'}
                    </div>
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-900">{pkg.manager.businessName || pkg.manager.name}</h3>
                    <p className="text-sm text-gray-500">{pkg.manager.email}</p>
                    {pkg.manager.phone && <p className="text-sm text-gray-500">{pkg.manager.phone}</p>}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Book This Package</h2>
              <form onSubmit={handleBook} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
                  <select value={booking.eventType} onChange={e => setBooking({ ...booking, eventType: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900">
                    <option>Wedding</option><option>Corporate</option><option>Birthday</option>
                    <option>Outdoor</option><option>Family Gathering</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Event Date</label>
                  <input type="date" required value={booking.eventDate}
                    onChange={e => setBooking({ ...booking, eventDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Event Location</label>
                  <input type="text" required placeholder="Dhaka, Bangladesh" value={booking.eventLocation}
                    onChange={e => setBooking({ ...booking, eventLocation: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Number of Guests</label>
                  <input type="number" required min={pkg.minGuests} value={booking.guestCount}
                    onChange={e => setBooking({ ...booking, guestCount: e.target.value })}
                    placeholder={`Minimum ${pkg.minGuests}`}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
                  <textarea rows={3} value={booking.specialInstructions}
                    onChange={e => setBooking({ ...booking, specialInstructions: e.target.value })}
                    placeholder="Any special requirements..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
                </div>

                {booking.guestCount && (
                  <div className="bg-orange-50 rounded-lg p-3">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>৳{pkg.pricePerPerson} × {booking.guestCount} guests</span>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="font-semibold text-gray-900">Total</span>
                      <span className="text-2xl font-bold text-orange-600">৳{total.toLocaleString()}</span>
                    </div>
                  </div>
                )}

                <button type="submit" disabled={submitting}
                  className="w-full py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition disabled:opacity-60">
                  {submitting ? 'Submitting...' : 'Submit Booking Request'}
                </button>
                <p className="text-xs text-gray-500 text-center">Pay after service completion. No advance payment required.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}