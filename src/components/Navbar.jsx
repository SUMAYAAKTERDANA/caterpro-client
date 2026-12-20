'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { Menu, X, LogOut, LayoutDashboard, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
    router.push('/');
  };

  const dashboardLink = user?.role === 'admin'
    ? '/dashboard/admin'
    : user?.role === 'manager'
    ? '/dashboard/manager'
    : '/dashboard/customer';

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-orange-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🍽️</span>
          <span className="text-xl font-bold text-orange-600">CaterPro</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-orange-600 font-medium transition">Home</Link>
          <Link href="/packages" className="text-gray-700 hover:text-orange-600 font-medium transition">Catering Services</Link>
          <Link href="/about" className="text-gray-700 hover:text-orange-600 font-medium transition">About Us</Link>
          <Link href="/contact" className="text-gray-700 hover:text-orange-600 font-medium transition">Contact</Link>
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <>
              <Link href="/login" className="px-4 py-2 text-orange-600 font-medium hover:bg-orange-50 rounded-lg transition">Login</Link>
              <Link href="/register" className="px-4 py-2 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition">Register</Link>
            </>
          ) : (
            <div className="relative">
              <button onClick={() => setDropdown(!dropdown)} className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-gray-100">
                <div className="w-9 h-9 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="font-medium text-gray-700">{user.name}</span>
              </button>
              {dropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                  <Link href={dashboardLink} onClick={() => setDropdown(false)} className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-50">
                    <LayoutDashboard size={18} /> Dashboard
                  </Link>
                  <Link href={`/dashboard/${user.role}/profile`} onClick={() => setDropdown(false)} className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-orange-50">
                    <User size={18} /> Profile
                  </Link>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 text-left">
                    <LogOut size={18} /> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          <Link href="/" className="block text-gray-700 font-medium" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/packages" className="block text-gray-700 font-medium" onClick={() => setOpen(false)}>Catering Services</Link>
          <Link href="/about" className="block text-gray-700 font-medium" onClick={() => setOpen(false)}>About Us</Link>
          <Link href="/contact" className="block text-gray-700 font-medium" onClick={() => setOpen(false)}>Contact</Link>
          {!user ? (
            <div className="pt-3 border-t space-y-2">
              <Link href="/login" className="block text-center px-4 py-2 text-orange-600 font-medium border border-orange-600 rounded-lg" onClick={() => setOpen(false)}>Login</Link>
              <Link href="/register" className="block text-center px-4 py-2 bg-orange-600 text-white rounded-lg" onClick={() => setOpen(false)}>Register</Link>
            </div>
          ) : (
            <div className="pt-3 border-t space-y-2">
              <Link href={dashboardLink} className="block px-4 py-2 text-gray-700" onClick={() => setOpen(false)}>Dashboard</Link>
              <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-red-600">Logout</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}