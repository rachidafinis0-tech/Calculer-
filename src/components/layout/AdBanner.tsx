import React from 'react';
import { ExternalLink, Sparkles, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface AdBannerProps {
  type: 'leaderboard' | 'sidebar' | 'in-content' | 'mobile-sticky' | 'affiliate';
  category?: string;
  adFreeMode?: boolean;
}

export const AdBanner: React.FC<AdBannerProps> = ({ type, category = 'finance', adFreeMode = false }) => {
  if (adFreeMode) return null;

  if (type === 'leaderboard') {
    return (
      <aside aria-label="Sponsored Advertisement" className="w-full my-4 flex flex-col items-center justify-center">
        <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 dark:text-slate-400 mb-1">
          Advertisement
        </div>
        <div className="w-full max-w-[728px] h-[90px] bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 dark:from-slate-800 dark:via-slate-800/80 dark:to-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 flex items-center justify-between shadow-xs overflow-hidden">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-lg">
              %
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Compare Top High-Yield Savings Rates (Up to 5.25% APY)
                </span>
                <span className="px-1.5 py-0.5 text-[9px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded font-medium">
                  FDIC Insured
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Lock in verified rates with zero maintenance fees. Real-time comparison table.
              </p>
            </div>
          </div>
          <a
            href="#rates-partner"
            onClick={(e) => e.preventDefault()}
            className="shrink-0 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white text-xs font-semibold rounded-md transition-colors flex items-center gap-1"
          >
            Compare Rates <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </aside>
    );
  }

  if (type === 'sidebar') {
    return (
      <aside aria-label="Sponsored Advertisement" className="w-full my-4">
        <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 dark:text-slate-400 mb-1 text-center">
          Sponsored Link
        </div>
        <div className="w-full bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-xl p-5 shadow-xs text-center flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
            <Sparkles className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-1">
            Looking for Home Loans?
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
            Get personalized rate quotes in under 2 minutes without affecting your credit score.
          </p>
          <a
            href="#lender-partner"
            onClick={(e) => e.preventDefault()}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1"
          >
            Check My Rates <ExternalLink className="w-3 h-3" />
          </a>
          <div className="mt-3 flex items-center justify-center gap-1 text-[10px] text-slate-400">
            <ShieldCheck className="w-3 h-3 text-emerald-500" /> NMLS Verified Partners
          </div>
        </div>
      </aside>
    );
  }

  if (type === 'in-content') {
    return (
      <aside aria-label="Sponsored Advertisement" className="w-full my-6 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[10px] uppercase font-semibold tracking-wider text-slate-400 dark:text-slate-400">
              Featured Partner
            </div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Refinance and Save Up to $3,200 Annually
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
              Compare 30+ vetted direct lenders. Discover if lower interest rates or term reduction can optimize your monthly cash flow.
            </p>
          </div>
          <button
            onClick={() => {}}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg shrink-0 transition-colors flex items-center gap-1.5 shadow-xs"
          >
            Explore Options <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    );
  }

  if (type === 'affiliate') {
    return (
      <div className="mt-6 border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/20 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              Editor’s Recommended Providers
            </span>
          </div>
          <span className="text-[10px] text-slate-400">Sponsored</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          <div className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">SoFi Financial</div>
              <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">Rates from 5.49% APR</div>
            </div>
            <button className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-slate-200 rounded font-medium transition-colors">
              Visit
            </button>
          </div>
          <div className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Marcus by Goldman Sachs</div>
              <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">High-Yield 4.90% APY</div>
            </div>
            <button className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-slate-200 rounded font-medium transition-colors">
              Visit
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
