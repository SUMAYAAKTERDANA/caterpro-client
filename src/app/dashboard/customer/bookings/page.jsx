'use client';
import { useEffect, useState, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { ArrowLeft } from 'lucide-react';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

function CheckoutForm({ bookingId, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });
    if (error) {
      toast.error(error.message || 'Payment failed');
      setProcessing(false);
    } else if (paymentIntent?.status === 'succeeded') {
      try {
        await api.post('/payments/confirm', { bookingId, paymentIntentId: paymentIntent.id });
        toast.success('Payment successful!');
        onSuccess();
      } catch {
        toast.error('Payment verification failed');
      }
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />
      <button type="submit" disabled={!stripe || processing}
        className="w-full py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 disabled:opacity-60">
        {processing ? 'Processing...' : 'Pay Now'}
      </button>
    </form>
  );
}

function BookingDetailsContent() {
  const { id } = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [clientSecret, setClientSecret] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const fetchBooking = () => {
    api.get(`/bookings/${id}`)
      .then(res => setBooking(res.data))
      .catch(() => toast.error('Booking not found'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchBooking(); }, [id]);

  const handlePay = async () => {
    setPaymentLoading(true);
    try {
      const res = await api.post(`/payments/create-intent/${id}`);
      setClientSecret(res.data.clientSecret);
      setShowPayment(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to start payment');
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!confirm('Cancel this booking?')) return;
    try {
      await api.patch(`/bookings/${id}/cancel`);
      toast.success('Cancelled');
      router.push('/dashboard/customer/bookings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
  if (!booking) return <div className="text-center py-20 text-gray-500">Booking not found</div>;

  const statusSteps = ['Pending', 'Confirmed', 'Preparation', 'In Progress', 'Completed'];
  const currentIndex = statusSteps.indexOf(booking.bookingStatus);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/customer/bookings" className="inline-flex items-center gap-1 text-orange-600 font-medium mb-2 hover:underline">
          <ArrowLeft size={18} /> Back
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Booking Details</h1>
        <p className="text-gray-500 text-sm">Order ID: {booking._id}</p>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row gap-6">
          <img src={booking.packageImage} alt={booking.packageName} className="w-full md:w-64 h-48 rounded-lg object-cover" />
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">{booking.packageName}</h2>
            <p className="text-sm text-gray-500 mt-1">{booking.package?.description}</p>
            <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
              <div><span className="text-gray-500">Event Type:</span> <span className="font-medium text-gray-900">{booking.eventType}</span></div>
              <div><span className="text-gray-500">Date:</span> <span className="font-medium text-gray-900">{new Date(booking.eventDate).toLocaleDateString()}</span></div>
              <div><span className="text-gray-500">Location:</span> <span className="font-medium text-gray-900">{booking.eventLocation}</span></div>
              <div><span className="text-gray-500">Guests:</span> <span className="font-medium text-gray-900">{booking.guestCount}</span></div>
            </div>
            {booking.specialInstructions && (
              <div className="mt-4 text-sm">
                <span className="text-gray-500">Special Instructions:</span>
                <p className="text-gray-900 mt-1">{booking.specialInstructions}</p>
              </div>
            )}
          </div>
        </div>

        <div className="border-t mt-6 pt-6 flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="text-sm text-gray-500">Total Amount ({booking.guestCount} × ৳{booking.pricePerPerson})</p>
            <p className="text-3xl font-bold text-orange-600">৳{booking.totalAmount?.toLocaleString()}</p>
          </div>
          <div className="flex flex-col gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium text-center ${booking.bookingStatus === 'Completed' ? 'bg-green-100 text-green-700' : booking.bookingStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' : booking.bookingStatus === 'Cancelled' || booking.bookingStatus === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
              {booking.bookingStatus}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium text-center ${booking.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {booking.paymentStatus}
            </span>
          </div>
        </div>
      </div>

      {booking.bookingStatus !== 'Cancelled' && booking.bookingStatus !== 'Rejected' && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-6">Event Progress</h3>
          <div className="flex items-center justify-between">
            {statusSteps.map((step, i) => (
              <div key={step} className="flex flex-col items-center flex-1 relative">
                {i > 0 && <div className={`absolute top-4 right-1/2 w-full h-0.5 ${i <= currentIndex ? 'bg-orange-600' : 'bg-gray-200'}`}></div>}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 ${i <= currentIndex ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  {i + 1}
                </div>
                <span className={`text-xs mt-2 text-center ${i <= currentIndex ? 'text-orange-600 font-medium' : 'text-gray-400'}`}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {booking.package?.menuItems?.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Included Menu Items</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {booking.package.menuItems.map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                <span className="text-lg">🍲</span>
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.foodCategory} • {item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        {booking.bookingStatus === 'Pending' && (
          <button onClick={handleCancel} className="px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
            Cancel Booking Request
          </button>
        )}

        {booking.bookingStatus === 'Completed' && booking.paymentStatus !== 'Paid' && (
          <>
            {!showPayment ? (
              <>
                <p className="text-sm text-gray-600 mb-3">The event is completed! You can now pay the full amount.</p>
                <button onClick={handlePay} disabled={paymentLoading}
                  className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-semibold disabled:opacity-60">
                  {paymentLoading ? 'Loading payment...' : `Pay ৳${booking.totalAmount?.toLocaleString()}`}
                </button>
              </>
            ) : (
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Complete Payment</h3>
                {clientSecret && (
                  <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <CheckoutForm bookingId={booking._id} onSuccess={() => { setShowPayment(false); fetchBooking(); }} />
                  </Elements>
                )}
              </div>
            )}
          </>
        )}

        {booking.paymentStatus === 'Paid' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-700 font-semibold">✅ Payment Completed</p>
            <p className="text-sm text-green-600 mt-1">Transaction ID: {booking.transactionId}</p>
            <p className="text-sm text-green-600">Paid on: {booking.paidAt ? new Date(booking.paidAt).toLocaleString() : '—'}</p>
          </div>
        )}

        {booking.bookingStatus !== 'Pending' && booking.bookingStatus !== 'Completed' && booking.paymentStatus !== 'Paid' && (
          <p className="text-sm text-gray-500">No actions available right now.</p>
        )}
      </div>
    </div>
  );
}

export default function BookingDetailsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <BookingDetailsContent />
    </Suspense>
  );
}