import React, { useState } from 'react';
import {
  ShieldCheck,
  Calculator,
  Mail,
  CheckCircle2,
  Lock,
  FileText,
  MapPin,
  Send,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  HeartPulse,
  Binary,
  ArrowRightLeft,
} from 'lucide-react';
import { CATEGORIES_META, CALCULATORS_DATA } from '../../data/calculatorsData';

interface StaticPageProps {
  pageType: 'about' | 'contact' | 'privacy-policy' | 'terms-of-service' | 'sitemap';
  onNavigate: (path: string) => void;
}

export const StaticPages: React.FC<StaticPageProps> = ({ pageType, onNavigate }) => {
  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Feedback');
  const [contactMsg, setContactMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactEmail && contactMsg) {
      setSubmitted(true);
    }
  };

  // ABOUT PAGE
  if (pageType === 'about') {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-xs space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  About CalcPulse
                </h1>
                <p className="text-xs sm:text-sm text-slate-500">
                  Precision Mathematical, Financial, & Biometric Computation Engine
                </p>
              </div>
            </div>

            <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base space-y-4 leading-relaxed">
              <p>
                <strong>CalcPulse</strong> was built with a singular mission: to provide the modern web with an ultrafast, beautifully designed, and mathematically rigorous calculator hub that respects user privacy and eliminates frustrating clunky interfaces.
              </p>
              <p>
                Inspired by the comprehensive utility of legacy calculator sites like Calculator.net, CalcPulse modernizes the entire experience with instantaneous real-time recalculations, dynamic interactive SVG and canvas charts, printable amortizations, multi-currency support, and dual metric/imperial unit engines.
              </p>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-4">
                Our Four Core Commitments
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose pt-2">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1">
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    1. Mathematical Verification
                  </div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">ISO & NIST Precision</div>
                  <p className="text-xs text-slate-500">Every equation is cross-checked against standard scientific and financial benchmarks.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1">
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    2. Instant Latency
                  </div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">Zero Server Roundtrips</div>
                  <p className="text-xs text-slate-500">All numbers compute natively in your browser thread for sub-millisecond feedback.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1">
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    3. Local Privacy First
                  </div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">No Tracking of Sensitive Data</div>
                  <p className="text-xs text-slate-500">Your loans, salaries, weight, and financial numbers are never uploaded to remote servers.</p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1">
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                    4. Accessible Everywhere
                  </div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">100% Mobile Optimized</div>
                  <p className="text-xs text-slate-500">Touch-friendly controls, dark mode contrast compliance, and full keyboard navigation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CONTACT & FEEDBACK
  if (pageType === 'contact') {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-xs space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Contact & Feedback
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Have a formula suggestion, bug report, or calculator request? Send us a note.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                <h3 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-emerald-700 dark:text-emerald-300">
                  Thank you for helping improve CalcPulse. Our engineering team reviews all algorithm feedback.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitContact} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-hidden focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-hidden focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Topic
                  </label>
                  <select
                    value={contactTopic}
                    onChange={(e) => setContactTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium"
                  >
                    <option value="Feedback">General Feedback & Suggestion</option>
                    <option value="Bug">Report Calculation Bug / Discrepancy</option>
                    <option value="NewCalculator">Request a New Calculator</option>
                    <option value="Business">Partnership / Advertising</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Describe your suggestion or calculation question in detail..."
                    className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-hidden focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // PRIVACY POLICY
  if (pageType === 'privacy-policy') {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-xs space-y-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Privacy Policy
            </h1>
            <div className="text-xs text-slate-400">Last updated: March 2025</div>

            <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm space-y-4 leading-relaxed">
              <p>
                At CalcPulse, we believe that your numerical inputs, financial health, body measurements, and mathematical queries should remain strictly confidential.
              </p>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                1. Client-Side Execution
              </h2>
              <p>
                All mathematical calculations, amortization simulations, and unit transformations execute directly inside your device's web browser using JavaScript. Numerical inputs are not logged or stored on our servers.
              </p>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                2. Local Storage Persistence
              </h2>
              <p>
                When you click "Save Calculation" or bookmark a worksheet, data is saved strictly inside your browser's private `localStorage` space. You can clear this anytime using the "Clear All History" button in the Saved drawer.
              </p>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                3. Advertising and Cookies
              </h2>
              <p>
                We provide an Ad-Free Mode toggle in the top announcement bar. Non-personalized analytics cookies may be utilized to measure site performance and popular calculator volume.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TERMS OF SERVICE
  if (pageType === 'terms-of-service') {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-xs space-y-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Terms of Service & Disclaimer
            </h1>
            <div className="text-xs text-slate-400">Last updated: March 2025</div>

            <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm space-y-4 leading-relaxed">
              <p>
                By using CalcPulse, you accept and agree to the following terms and computational disclaimers.
              </p>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                1. Informational and Educational Purpose Only
              </h2>
              <p>
                All calculations, charts, schedules, and estimations provided across financial, health, fitness, conversion, and mathematical tools are generated for educational and general informational purposes.
              </p>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                2. No Professional Financial or Medical Advice
              </h2>
              <p>
                CalcPulse is not a registered investment advisor, lender, bank, or medical healthcare provider. Do not make real estate purchase commitments, loan contracts, or medical treatment decisions solely based on website outputs without consulting certified professionals.
              </p>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                3. Limitation of Liability
              </h2>
              <p>
                CalcPulse provides these algorithms "as-is" without express warranty of any kind. Under no circumstances shall CalcPulse be liable for direct or indirect losses resulting from computation interpretations.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SITEMAP PAGE
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Complete Website Directory & Sitemap
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Explore all 47+ interactive calculation tools organized by category.
          </p>
        </div>

        <div className="space-y-8">
          {CATEGORIES_META.map((category) => {
            const calcs = CALCULATORS_DATA.filter((c) => c.category === category.id);
            return (
              <div
                key={category.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs"
              >
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {category.name}
                    </h2>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                      {calcs.length} Tools
                    </span>
                  </div>
                  <button
                    onClick={() => onNavigate(`/${category.slug}`)}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    View Category Page <ChevronRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {calcs.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => onNavigate(`/${category.slug}/${c.slug}`)}
                      className="p-3 text-left rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60 transition-colors group"
                    >
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                        {c.name}
                      </div>
                      <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                        {c.shortDesc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
