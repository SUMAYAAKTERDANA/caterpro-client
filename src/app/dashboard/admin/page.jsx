import { Suspense } from 'react';
import AdminDashboardClient from './DashboardClient';

export const instant = false;

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={
      <div className="animate-pulse space-y-4">
        <div className="h-32 bg-white rounded-xl"></div>
        <div className="h-64 bg-white rounded-xl"></div>
      </div>
    }>
      <AdminDashboardClient />
    </Suspense>
  );
}