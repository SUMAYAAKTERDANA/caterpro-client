'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';

export default function CustomerPackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/packages?limit=12')
      .then(res => setPackages(res.data.packages || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{[1,2,3,4,5,6].map(i => <div key={i} className="h-80 bg-white rounded-xl animate-pulse"></div>)}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Explore Catering Packages</h1>
      {packages.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center text-gray-500">No packages available yet</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map(pkg => (
            <div key={pkg._id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition border border-gray-100">
              <img src={pkg.image} alt={pkg.name} className="w-full h-44 object-cover" />
              <div className="p-5">
                <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full">{pkg.category}</span>
                <h3 className="font-semibold text-gray-900 mt-2">{pkg.name}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mt-1">{pkg.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold text-orange-600">৳{pkg.pricePerPerson}/person</span>
                  <span className="text-xs text-gray-400">Min {pkg.minGuests}</span>
                </div>
                <Link href={`/packages/${pkg._id}`} className="block mt-4 text-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-medium">
                  View & Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

