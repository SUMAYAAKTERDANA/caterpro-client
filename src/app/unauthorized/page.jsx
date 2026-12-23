import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <ShieldAlert size={72} className="text-red-500 mb-4" />
      <h1 className="text-3xl font-bold text-gray-900">Access Denied</h1>
      <p className="text-gray-500 mt-2 text-center">You do not have permission to access this page.</p>
      <Link href="/" className="mt-6 px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700">
        Back to Home
      </Link>
    </div>
  );
}

