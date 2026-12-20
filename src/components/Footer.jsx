import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🍽️</span>
            <span className="text-xl font-bold text-orange-500">CaterPro</span>
          </div>
          <p className="text-sm text-gray-400">Your trusted platform for booking professional catering services for every occasion.</p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-orange-400">Home</Link></li>
            <li><Link href="/packages" className="hover:text-orange-400">Catering Services</Link></li>
            <li><Link href="/about" className="hover:text-orange-400">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-orange-400">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>📍 Dhaka, Bangladesh</li>
            <li>📧 info@caterpro.com</li>
            <li>📞 +880 1234-567890</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-3">Subscribe for updates</p>
          <div className="flex">
            <input type="email" placeholder="Your email" className="w-full px-3 py-2 rounded-l-lg text-gray-900 text-sm" />
            <button className="px-4 py-2 bg-orange-600 text-white rounded-r-lg text-sm hover:bg-orange-700">Join</button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © 2026 CaterPro. All rights reserved.
      </div>
    </footer>
  );
}