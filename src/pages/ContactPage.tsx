import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Reveal } from '../components/Reveal';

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
      setReferenceId(data.referenceId || 'VYL-CONFIRMED');
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not reach server. Please email support@veylocrm.com directly.'
      );
    }
  };

  return (
    <div className="w-full">
      <SEOHead
        title="Contact & Founder Support | Veylo CRM"
        description="Get direct founder support, multi-year licensing assistance, or migration guidance from Alan Ricky Martin and Veylo CRM. Direct email: support@veylocrm.com."
        canonicalPath="/contact"
      />

      {/* Header Banner */}
      <section className="pt-16 pb-16 veylo-hero-mesh border-b border-[#E4E4E7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="veylo-aura-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#FFFFFF] text-[#6D28D9] border border-[#DDD6FE]">
            <Mail className="w-4 h-4 text-[#2563EB]" />
            <span>Direct Founder & Builder Support</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#09090B]">
            We’re Here to Help You Close Deals.
          </h1>

          <p className="text-base sm:text-lg text-[#3F3F46] max-w-2xl mx-auto leading-relaxed">
            Questions about our multi-year passes, Google Drive AppFolder permissions, or CSV data migration? Drop a note below or email directly.
          </p>
        </div>
      </section>

      {/* Main Content Split */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Founder Note & Channels */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="p-7 sm:p-8 veylo-navy-surface text-white rounded-2xl space-y-4 shadow-md">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#93C5FD]">
                  Why We Built Veylo CRM
                </span>
                <h2 className="text-2xl font-bold text-white">Direct Founder Support</h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  "I built Veylo CRM because I couldn't find a single tool that didn't limit everyday features or lock essential tools behind monthly per-seat paywalls. Thank you for testing and using Veylo."
                </p>
                <div className="pt-2 text-xs text-[#93C5FD] font-mono">
                  — Alan Ricky Martin · Founder
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#09090B]">Direct Communication Channels</h3>
                <div className="p-5 bg-[#FFFFFF] border border-[#E4E4E7] rounded-2xl space-y-4 text-sm">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0 border border-[#A7F3D0]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#09090B]">Direct Support Email</p>
                      <a
                        href="mailto:support@veylocrm.com"
                        className="font-mono text-xs sm:text-sm text-[#2563EB] hover:underline"
                      >
                        support@veylocrm.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 pt-3 border-t border-[#FAFAFA]">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center shrink-0 border border-[#DDD6FE]">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#09090B]">Response Time</p>
                      <p className="text-xs sm:text-sm text-[#71717A]">Typically under 12 hours</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="p-5 bg-[#ECFDF5] border border-[#A7F3D0] rounded-2xl text-xs sm:text-sm space-y-1.5">
                <span className="font-bold text-[#10B981] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  14-Day Self-Serve Refund Guarantee
                </span>
                <p className="text-[#065F46] leading-relaxed">
                  Multi-year pass purchases can be refunded instantly from your billing portal with zero questions asked.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delayMs={90}>
              <div className="veylo-card rounded-2xl p-6 sm:p-9">
                {status === 'success' ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#10B981] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#09090B]">Message Received</h3>
                    <p className="text-sm sm:text-base text-[#3F3F46] max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{formData.name}</strong>. Your inquiry regarding{' '}
                      <strong>{formData.topic}</strong> has been logged under reference{' '}
                      <code className="font-mono font-bold text-[#6D28D9]">{referenceId}</code>.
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
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#6D28D9] bg-[#F5F3FF] hover:bg-[#DDD6FE] rounded-xl transition-colors"
                      >
                        <span>Send Another Inquiry</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-[#09090B]">Send Us a Message</h3>
                      <p className="text-sm text-[#71717A] mt-0.5">We respond personally to every inquiry.</p>
                    </div>

                    {status === 'error' && (
                      <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#09090B]">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Alex Morgan"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full p-3 text-sm bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl veylo-input text-[#09090B]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#09090B]">
                          Work Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full p-3 text-sm bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl veylo-input text-[#09090B]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#09090B]">Company / Organization</label>
                        <input
                          type="text"
                          placeholder="e.g. Horizon Labs"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full p-3 text-sm bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl veylo-input text-[#09090B]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#09090B]">Inquiry Topic</label>
                        <select
                          value={formData.topic}
                          onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                          className="w-full p-3 text-sm bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl veylo-input text-[#09090B] font-medium"
                        >
                          {topics.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#09090B]">
                        Your Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell us about your team size, current CRM, or setup questions..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-3 text-sm bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl veylo-input text-[#09090B]"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="veylo-aura-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-xl shadow-xs disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                        <span>{status === 'submitting' ? 'Submitting...' : 'Send Message'}</span>
                      </button>

                      <a
                        href="mailto:support@veylocrm.com"
                        className="text-xs sm:text-sm text-[#71717A] hover:text-[#6D28D9] transition-colors"
                      >
                        Or email support@veylocrm.com directly
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
};
