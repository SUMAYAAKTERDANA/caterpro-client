import { Suspense } from 'react';
import DashboardClient from './DashboardClient';

export const instant = false;

export default function CustomerDashboardPage() {
  return (
    <Suspense fallback={
      <div className="animate-pulse space-y-4">
        <div className="h-32 bg-white rounded-xl"></div>
        <div className="h-64 bg-white rounded-xl"></div>
      </div>
    }>
      <DashboardClient />
    </Suspense>
  );
}