import React, { useState } from 'react';
import { Calculator, ShieldCheck, Mail, ArrowRight, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { CATEGORIES_META, CALCULATORS_DATA } from '../../data/calculatorsData';

interface FooterProps {
  onNavigate: (path: string) => void;
  adFreeMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, adFreeMode }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const topCalculators = CALCULATORS_DATA.filter((c) => c.popular).slice(0, 16);

  return (
    <footer className="w-full bg-slate-900 text-slate-400 border-t border-slate-800 transition-colors pt-12 pb-8">
      {/* Footer Monetization Banner */}
      {!adFreeMode && (
        <div className="max-w-7xl mx-auto px-4 mb-10">
          <aside aria-label="Sponsored Advertisement" className="w-full p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">
                ★
              </div>
              <div>
                <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">Partner Spotlight</span>
                <p className="text-xs sm:text-sm font-semibold text-slate-200">
                  Refinancing your auto or home loan? Compare real pre-qualified rates from top lenders.
                </p>
              </div>
            </div>
            <button
              onClick={() => {}}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-lg transition-colors shrink-0"
            >
              Check Rates
            </button>
          </aside>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2.5 cursor-pointer select-none"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold shadow-md">
                <Calculator className="w-5 h-5 text-emerald-100" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Calc<span className="text-emerald-400">Pulse</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              CalcPulse is an open, high-precision calculation hub offering over 47+ verified math, financial, health, and unit conversion algorithms. Engineered for speed, accuracy, and intuitive decision making.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Strict Formula Accuracy Verification Standard</span>
            </div>

            {/* Newsletter Signup */}
            <div className="pt-2">
              <div className="text-xs font-bold text-slate-200 mb-2">Subscribe to Weekly Calculation & Finance Tips</div>
              {subscribed ? (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 shrink-0" /> Thank you for subscribing!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email..."
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors shrink-0 flex items-center gap-1"
                  >
                    Join <ArrowRight className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
              Categories
            </h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES_META.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate(`/${cat.slug}`)}
                    className="hover:text-emerald-400 transition-colors flex items-center justify-between w-full"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-slate-600 bg-slate-800 px-1.5 py-0.5 rounded">
                      {cat.count}
                    </span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate('/construction-calculators')}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-slate-500"
                >
                  <span>Construction & Tech</span>
                  <span className="text-[9px] bg-slate-800 text-amber-400 px-1 rounded font-bold">SOON</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Calculators */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
              Popular Tools
            </h4>
            <ul className="space-y-2 text-xs">
              {topCalculators.slice(0, 7).map((calc) => (
                <li key={calc.id}>
                  <button
                    onClick={() => onNavigate(`/${calc.categorySlug}/${calc.slug}`)}
                    className="hover:text-emerald-400 transition-colors truncate text-left w-full"
                  >
                    {calc.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Resources & Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">
              Resources & Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('/blog')} className="hover:text-emerald-400 transition-colors">
                  Educational Blog & Guides
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/about')} className="hover:text-emerald-400 transition-colors">
                  About CalcPulse
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/contact')} className="hover:text-emerald-400 transition-colors">
                  Contact & Feedback
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/sitemap')} className="hover:text-emerald-400 transition-colors">
                  Full XML & HTML Sitemap
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/privacy-policy')} className="hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/terms-of-service')} className="hover:text-emerald-400 transition-colors">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} CalcPulse Inc. All rights reserved. Calculations are for informational and educational purposes.
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('/about')} className="hover:text-slate-300">Accuracy Policy</button>
            <span>•</span>
            <button onClick={() => onNavigate('/privacy-policy')} className="hover:text-slate-300">Cookies</button>
            <span>•</span>
            <button onClick={() => onNavigate('/contact')} className="hover:text-slate-300">Report an Issue</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
