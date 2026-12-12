import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    topic: 'General Inquiry',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [referenceId, setReferenceId] = useState<string>('');

  const topics = [
    'General Inquiry',
    'Multi-Year Team Licensing',
    'BYOS / Cloud Storage Setup',
    'BYOK AI Configuration',
    'Migration & CSV Import',
    'Billing & 14-Day Refund',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setStatus('success');
      setReferenceId(data.referenceId || 'KES-CONFIRMED');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not reach server. Please email support@getkestrelcrm.com directly.'
      );
    }
  };

  return (
    <div className="w-full">
      <SEOHead
        title="Contact & Founder Support | Kestrel CRM"
        description="Get direct founder support, multi-year licensing assistance, or migration guidance from the Kestrel CRM team. Direct email: support@getkestrelcrm.com."
        canonicalPath="/contact"
      />

      {/* Header Banner */}
      <section className="pt-12 pb-14 bg-[#FAFAFA] border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F3FF] text-[#6D28D9] border border-[#DDD6FE]">
            <Mail className="w-3.5 h-3.5 text-[#6D28D9]" />
            <span>Direct Founder & Engineering Support</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#09090B]">
            We’re Here to Help You Close Deals.
          </h1>

          <p className="text-sm sm:text-base text-[#3F3F46] max-w-xl mx-auto">
            Questions about our multi-year passes, Google Drive AppFolder security, or CSV data migration? Drop us a note or email us directly.
          </p>
        </div>
      </section>

      {/* Main Content Split (Founder Mission + Contact Form) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Founder Mission & Ethics */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 sm:p-8 bg-[#180C2E] text-white rounded-2xl space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#DDD6FE]">
                The Founder’s Ethos
              </span>
              <h2 className="text-2xl font-bold text-white">Why We Built Kestrel CRM</h2>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                "We grew exhausted watching software vendors hijack customer data and charge $150 per rep every month for basic contact tables. We believe software should be an asset you own—not a landlord you fear."
              </p>
              <div className="pt-2 text-xs text-[#DDD6FE] font-mono">
                — The Kestrel Engineering Team
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-bold text-[#09090B]">Direct Communication Channels</h3>
              <div className="p-4 bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl space-y-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#09090B]">Direct Support Email</p>
                    <a
                      href="mailto:support@getkestrelcrm.com"
                      className="font-mono text-[#6D28D9] hover:underline"
                    >
                      support@getkestrelcrm.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[#FAFAFA]">
                  <div className="w-8 h-8 rounded-lg bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#09090B]">Guaranteed Response Time</p>
                    <p className="text-[#71717A]">Under 12 hours (including weekends)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl text-xs space-y-1">
              <span className="font-bold text-[#10B981] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                14-Day Self-Serve Refund Guarantee
              </span>
              <p className="text-[#065F46] leading-relaxed">
                Purchases can be refunded instantly from your customer portal with zero questions asked.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 shadow-xs">
            {status === 'success' ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#10B981] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#09090B]">Message Received</h3>
                <p className="text-xs sm:text-sm text-[#3F3F46] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your inquiry regarding{' '}
                  <strong>{formData.topic}</strong> has been logged under reference{' '}
                  <code className="font-mono font-bold text-[#6D28D9]">{referenceId}</code>. An engineer will reply to{' '}
                  <strong>{formData.email}</strong> shortly.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFormData({
                        name: '',
                        email: '',
                        company: '',
                        topic: 'General Inquiry',
                        message: '',
                      });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#6D28D9] bg-[#F5F3FF] hover:bg-[#DDD6FE] rounded-lg transition-colors"
                  >
                    <span>Send Another Inquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#09090B]">Send Us a Message</h3>
                  <p className="text-xs text-[#71717A]">We respond personally to every inquiry.</p>
                </div>

                {status === 'error' && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#09090B]">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-2.5 text-xs bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl kestrel-input text-[#09090B]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#09090B]">
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-2.5 text-xs bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl kestrel-input text-[#09090B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#09090B]">Company / Organization</label>
                    <input
                      type="text"
                      placeholder="e.g. Horizon Labs"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full p-2.5 text-xs bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl kestrel-input text-[#09090B]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#09090B]">Inquiry Topic</label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full p-2.5 text-xs bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl kestrel-input text-[#09090B] font-medium"
                    >
                      {topics.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#09090B]">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your team size, current CRM, or setup questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-2.5 text-xs bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl kestrel-input text-[#09090B]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl transition-all shadow-xs disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{status === 'submitting' ? 'Submitting...' : 'Send Message'}</span>
                  </button>

                  <a
                    href="mailto:support@getkestrelcrm.com"
                    className="text-xs text-[#71717A] hover:text-[#6D28D9] transition-colors"
                  >
                    Or email support@getkestrelcrm.com directly
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
