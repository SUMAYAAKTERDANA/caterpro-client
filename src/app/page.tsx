'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { motion } from 'framer-motion';
import PublicLayout from '@/components/PublicLayout';
import { Search, CheckCircle, CreditCard, Calendar, ArrowRight, Utensils, Shield, Clock } from 'lucide-react';

const categories = [
  { name: 'Wedding Catering', icon: '💍', desc: 'Elegant catering for your special day' },
  { name: 'Corporate Catering', icon: '💼', desc: 'Professional meals for business events' },
  { name: 'Birthday Catering', icon: '🎂', desc: 'Fun and festive birthday feasts' },
  { name: 'Outdoor Catering', icon: '🌿', desc: 'Perfect for outdoor gatherings' },
  { name: 'Family Gathering', icon: '👨‍👩‍👧', desc: 'Warm meals for family occasions' },
];

export default function Home() {
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/packages?featured=true&limit=6')
      .then(res => setPackages(res.data.packages || []))
      .catch(() => setPackages([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PublicLayout>
      <div>
        <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-4">
                🎉 Trusted by 500+ Events
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
                Book Professional <span className="text-orange-600">Catering Services</span> for Every Occasion
              </h1>
              <p className="text-gray-600 text-lg mb-6">
                Explore curated catering packages, compare menus, and manage your event bookings — all in one place.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/packages" className="px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition flex items-center gap-2">
                  Explore Catering Services <ArrowRight size={18} />
                </Link>
                <Link href="/register" className="px-6 py-3 bg-white text-orange-600 font-semibold rounded-lg border-2 border-orange-600 hover:bg-orange-50 transition">
                  Become a Catering Partner
                </Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative">
              <img src="https://images.unsplash.com/photo-1555244162-803834f70033?w=800&auto=format&fit=crop"
                alt="Catering" className="rounded-2xl shadow-2xl w-full h-96 object-cover" />
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">How CaterPro Works</h2>
              <p className="text-gray-600">Simple steps to book your perfect catering</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { icon: <Search size={28} />, title: 'Explore Packages', desc: 'Browse catering packages by category' },
                { icon: <Calendar size={28} />, title: 'Submit Requirements', desc: 'Share event date, location & guest count' },
                { icon: <CheckCircle size={28} />, title: 'Confirm Quotation', desc: 'Manager accepts your request' },
                { icon: <Utensils size={28} />, title: 'Enjoy Your Event', desc: 'Pay after service completion' },
              ].map((step, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">{step.icon}</div>
                  <div className="text-sm text-orange-600 font-bold mb-1">STEP {i + 1}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Catering Packages</h2>
                <p className="text-gray-600">Handpicked packages for your special events</p>
              </div>
              <Link href="/packages" className="text-orange-600 font-semibold hover:underline">View All Packages →</Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-white rounded-xl h-80 animate-pulse border border-gray-100"></div>
                ))}
              </div>
            ) : packages.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
                <p className="text-gray-500 text-lg mb-2">No featured packages yet</p>
                <p className="text-sm text-gray-400">Check back soon or explore all packages</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {packages.map((pkg: any, i) => (
                  <motion.div key={pkg._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                    <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover" />
                    <div className="p-5">
                      <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full">{pkg.category}</span>
                      <h3 className="font-semibold text-lg text-gray-900 mt-2">{pkg.name}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mt-1">{pkg.description}</p>
                      <div className="flex items-center justify-between mt-4">
                        <div>
                          <span className="text-xl font-bold text-orange-600">৳{pkg.pricePerPerson}</span>
                          <span className="text-sm text-gray-500">/person</span>
                        </div>
                        <span className="text-xs text-gray-400">Min {pkg.minGuests} guests</span>
                      </div>
                      <Link href={`/packages/${pkg._id}`} className="block mt-4 text-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition text-sm font-medium">
                        View Details
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular Catering Categories</h2>
              <p className="text-gray-600">Find the perfect match for your event</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              {categories.map((cat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition text-center">
                  <div className="text-4xl mb-3">{cat.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-1">{cat.name}</h3>
                  <p className="text-xs text-gray-500">{cat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Why Choose CaterPro?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { icon: <Shield size={28} />, title: 'Verified Partners' },
                { icon: <Utensils size={28} />, title: 'Flexible Packages' },
                { icon: <CreditCard size={28} />, title: 'Transparent Pricing' },
                { icon: <Calendar size={28} />, title: 'Easy Booking' },
                { icon: <Clock size={28} />, title: 'Pay After Service' },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-xl text-center shadow-sm">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">{item.icon}</div>
                  <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Are You a Catering Business?</h2>
            <p className="text-gray-300 mb-8">Join CaterPro and reach more customers. Manage packages, bookings, and payments with ease.</p>
            <Link href="/register" className="inline-block px-8 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition">
              Become a Catering Partner
            </Link>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}