import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundAnimation from '@/components/layout/BackgroundAnimation';
import SubmitForm from '@/components/problem/SubmitForm';
import { Rocket } from 'lucide-react';

export default function SubmitPage() {
  return (
    <div className="relative min-h-screen" style={{ background: '#090b14' }}>
      <BackgroundAnimation />
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
          {/* Header */}
          <div className="text-center mb-10">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{
                background: 'linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)',
                boxShadow: '0 0 30px rgba(139,92,246,0.4)',
              }}
            >
              <Rocket className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold mb-3" style={{ color: '#FFFFFF' }}>
              Share Your Problem
            </h1>
            <p className="text-sm" style={{ color: '#6B7280' }}>
              No sign-up needed. Your problem goes live instantly and builders can discover it.
            </p>
          </div>

          {/* Tips */}
          <div
            className="glass-card p-4 mb-8 text-sm"
            style={{ borderColor: 'rgba(96, 165, 250, 1)', background: 'rgba(59,130,246,0.15)', }}
          >
            <p className="font-semibold mb-1" style={{ color: '#60A5FA' }}>
              💡 Tips for a great problem post
            </p>
            <ul className="space-y-1 text-xs" style={{ color: '#9CA3AF' }}>
              <li>• Be specific — describe <em>when</em> and <em>how often</em> it happens</li>
              <li>• Explain the real impact on your life or business</li>
              <li>• Keep the title short and searchable</li>
            </ul>
          </div>

          {/* Form card */}
          <div className="glass-card p-6 sm:p-8">
            <SubmitForm />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
