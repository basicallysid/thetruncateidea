import SeoHead from '../components/SeoHead';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-earth-cream pt-24 sm:pt-36 pb-20 sm:pb-32">
      <SeoHead title="Privacy Policy" description="OutreachOS privacy policy." path="/privacy" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-fern hover:text-fern-dark transition-colors mb-10">
          <ArrowLeft size={16} /> Back to home
        </Link>
        <h1 className="text-4xl font-extrabold text-walnut-dark mb-6">Privacy Policy</h1>
        <p className="text-walnut/60 text-sm font-medium mb-8">Last updated: May 2026</p>
        <div className="space-y-6 text-walnut/70 text-sm leading-relaxed">
          <p>OutreachOS respects your privacy. This policy explains how we collect, use, and protect your information when you use our website and services.</p>
          <h2 className="text-lg font-bold text-walnut-dark">Information We Collect</h2>
          <p>We collect information you provide directly: name, email address, company name, and any details you share via our contact form or during discovery calls.</p>
          <h2 className="text-lg font-bold text-walnut-dark">How We Use It</h2>
          <p>To evaluate fit for our service, communicate with you about your account, and improve our offerings. We never sell your personal data.</p>
          <h2 className="text-lg font-bold text-walnut-dark">Data Security</h2>
          <p>We implement industry-standard security measures to protect your information. Contact us for details about our security practices.</p>
          <h2 className="text-lg font-bold text-walnut-dark">Contact</h2>
          <p>Questions? Reach us at <span className="text-fern font-medium">thetruncateidea@gmail.com</span>.</p>
        </div>
      </div>
    </div>
  );
}
