'use client';
import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import PublicLayout from '@/components/PublicLayout';
import { Search, Filter, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('');

  const fetchPackages = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (category) params.set('category', category);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      if (sort) params.set('sort', sort);
      params.set('page', page);
      params.set('limit', 9);

      const res = await api.get(`/packages?${params.toString()}`);
      setPackages(res.data.packages || []);
      setTotal(res.data.total || 0);
      setTotalPages(res.data.totalPages || 1);
    } catch {
      setPackages([]);
    } finally {
      setLoading(false);
    }
  }, [search, category, minPrice, maxPrice, sort, page]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const clearFilters = () => {
    setSearch(''); setCategory(''); setMinPrice(''); setMaxPrice(''); setSort(''); setPage(1);
  };

  const hasFilters = search || category || minPrice || maxPrice || sort;

  return (
    <PublicLayout>
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">All Catering Packages</h1>
            <p className="text-gray-600">Browse {total} available packages</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <div className="relative md:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input type="text" placeholder="Search packages..." value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
              </div>
              <select value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900">
                <option value="">All Categories</option>
                <option value="Wedding Catering">Wedding Catering</option>
                <option value="Corporate Catering">Corporate Catering</option>
                <option value="Birthday Catering">Birthday Catering</option>
                <option value="Outdoor Catering">Outdoor Catering</option>
                <option value="Family Gathering">Family Gathering</option>
              </select>
              <input type="number" placeholder="Min Price" value={minPrice}
                onChange={e => { setMinPrice(e.target.value); setPage(1); }}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
              <input type="number" placeholder="Max Price" value={maxPrice}
                onChange={e => { setMaxPrice(e.target.value); setPage(1); }}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900" />
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none text-gray-900">
                <option value="">Sort By</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
              {hasFilters && (
                <button onClick={clearFilters}
                  className="flex items-center gap-1 px-3 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 text-sm font-medium">
                  <X size={16} /> Clear Filters
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-white rounded-xl h-96 animate-pulse border border-gray-100"></div>
              ))}
            </div>
          ) : packages.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
              <Filter size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg mb-2">No packages found</p>
              <p className="text-sm text-gray-400">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div key={pkg._id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col">
                  <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover" />
                  <div className="p-5 flex-1 flex flex-col">
                    <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full self-start">{pkg.category}</span>
                    <h3 className="font-semibold text-lg text-gray-900 mt-2">{pkg.name}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mt-1 flex-1">{pkg.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <div>
                        <span className="text-xl font-bold text-orange-600">৳{pkg.pricePerPerson}</span>
                        <span className="text-sm text-gray-500">/person</span>
                      </div>
                      <span className="text-xs text-gray-400">Min {pkg.minGuests} guests</span>
                    </div>
                    <Link href={`/packages/${pkg._id}`}
                      className="block mt-4 text-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition text-sm font-medium">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="p-2 rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50">
                <ChevronLeft size={18} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-10 h-10 rounded-lg font-medium ${page === p ? 'bg-orange-600 text-white' : 'border border-gray-200 hover:bg-gray-50 text-gray-700'}`}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="p-2 rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50">
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}

