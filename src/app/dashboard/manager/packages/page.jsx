import { Suspense } from 'react';
import PackagesClient from './PackagesClient';

export const instant = false;

export default function ManagerPackagesPage() {
  return (
    <Suspense fallback={
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map(i => <div key={i} className="h-80 bg-white rounded-xl animate-pulse"></div>)}
      </div>
    }>
      <PackagesClient />
    </Suspense>
  );
}