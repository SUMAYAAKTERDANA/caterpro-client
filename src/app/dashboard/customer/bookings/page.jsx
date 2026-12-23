import { Suspense } from 'react';
import BookingsClient from './BookingsClient';

export const instant = false;

export default function CustomerBookingsPage() {
  return (
    <Suspense fallback={
      <div className="animate-pulse space-y-3">
        {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white rounded-xl"></div>)}
      </div>
    }>
      <BookingsClient />
    </Suspense>
  );
}