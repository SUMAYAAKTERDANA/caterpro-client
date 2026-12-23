'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState, Suspense } from 'react';
import { LayoutDashboard, Package, Calendar, CreditCard, User, Menu, X, ClipboardList } from 'lucide-react';

function SidebarNav({ links, onLinkClick }) {
  const pathname = usePathname();
  return (
    <nav className="space-y-1">
      {links.map(link => (
        <Link key={link.href} href={link.href} onClick={onLinkClick}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition text-sm ${pathname === link.href ? 'bg-orange-600 text-white' : 'text-gray-700 hover:bg-orange-50'}`}>
          {link.icon} {link.label}
        </Link>
      ))}
    </nav>
  );
}

function ManagerLayoutContent({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && (!user || (user.role !== 'manager' && user.role !== 'admin'))) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div></div>;
  if (!user || (user.role !== 'manager' && user.role !== 'admin')) return null;

  const links = [
    { href: '/dashboard/manager', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { href: '/dashboard/manager/packages', label: 'My Packages', icon: <Package size={20} /> },
    { href: '/dashboard/manager/bookings', label: 'Booking Requests', icon: <ClipboardList size={20} /> },
    { href: '/dashboard/manager/events', label: 'Confirmed Events', icon: <Calendar size={20} /> },
    { href: '/dashboard/manager/payments', label: 'Payments', icon: <CreditCard size={20} /> },
    { href: '/dashboard/manager/profile', label: 'Business Profile', icon: <User size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-100 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform`}>
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <span className="text-2xl">🍽️</span>
            <span className="text-xl font-bold text-orange-600">CaterPro</span>
          </Link>
          <Suspense fallback={<div className="h-12 bg-gray-100 rounded-lg animate-pulse" />}>
            <SidebarNav links={links} onLinkClick={() => setSidebarOpen(false)} />
          </Suspense>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}></div>}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between sticky top-0 z-20">
          <button className="lg:hidden p-2" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="hidden lg:block"></div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{user.businessName || user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">
              {(user.businessName || user.name)?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

export default function ManagerDashboardLayout({ children }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ManagerLayoutContent>{children}</ManagerLayoutContent>
    </Suspense>
  );
}