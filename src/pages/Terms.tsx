import SeoHead from '../components/SeoHead';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Terms() {
  return (
    <div className="min-h-screen bg-earth-cream pt-20 sm:pt-36 pb-16 sm:pb-32">
      <SeoHead title="Terms of Service" description="OutreachOS terms of service." path="/terms" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-fern hover:text-fern-dark transition-colors mb-10">
          <ArrowLeft size={16} /> Back to home
        </Link>
        <h1 className="text-4xl font-extrabold text-walnut-dark mb-6">Terms of Service</h1>
        <p className="text-walnut/60 text-sm font-medium mb-8">Last updated: May 2026</p>
        <div className="space-y-6 text-walnut/70 text-sm leading-relaxed">
          <h2 className="text-lg font-bold text-walnut-dark">Service Description</h2>
          <p>OutreachOS provides a managed AI outbound sales service. We handle prospect research, outreach, and meeting booking on behalf of our clients.</p>
          <h2 className="text-lg font-bold text-walnut-dark">Payment & Cancellation</h2>
          <p>Month-to-month billing. Cancel anytime. If our service doesn't meet expectations during the first 30 days, we'll work with you to make it right or refund your payment.</p>
          <h2 className="text-lg font-bold text-walnut-dark">Limitations</h2>
          <p>We guarantee our effort and process, not specific results. Outbound sales outcomes depend on factors including your ICP fit, market conditions, and your team's closing ability.</p>
          <h2 className="text-lg font-bold text-walnut-dark">Contact</h2>
          <p>Questions? <span className="text-fern font-medium">legal@outreachos.com</span></p>
        </div>
      </div>
    </div>
  );
}
