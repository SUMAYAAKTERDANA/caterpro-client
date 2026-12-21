import PublicLayout from '@/components/PublicLayout';
import { Utensils, Users, Shield, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">About CaterPro</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">Connecting customers with professional catering businesses for every occasion.</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">CaterPro makes booking catering services simple, transparent, and reliable. Whether it&apos;s a wedding, corporate event, or family gathering — we connect you with trusted catering partners who deliver exceptional food and service.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: <Utensils size={28} />, title: 'Curated Packages', desc: 'Handpicked catering options' },
              { icon: <Users size={28} />, title: 'Trusted Partners', desc: 'Verified catering businesses' },
              { icon: <Shield size={28} />, title: 'Secure Payments', desc: 'Pay after service completion' },
              { icon: <Heart size={28} />, title: 'Made with Care', desc: 'Focus on your experience' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-5 text-center shadow-sm">
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Work</h2>
            <ol className="space-y-3 text-gray-600">
              <li><strong>1.</strong> Explore catering packages by category and price range.</li>
              <li><strong>2.</strong> Submit your booking request with event details and guest count.</li>
              <li><strong>3.</strong> The catering manager reviews and confirms your request.</li>
              <li><strong>4.</strong> Enjoy the event — pay only after the service is completed.</li>
            </ol>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}