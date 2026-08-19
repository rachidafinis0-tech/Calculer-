import React, { useState } from 'react';
import { Sparkles, TrendingUp, HeartPulse, Binary, ArrowRightLeft, ArrowRight, Zap, Award } from 'lucide-react';
import { CALCULATORS_DATA } from '../../data/calculatorsData';
import { CalculatorMeta } from '../../types';

interface FeaturedCalculatorsProps {
  onNavigate: (path: string) => void;
}

export const FeaturedCalculators: React.FC<FeaturedCalculatorsProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'popular' | 'featured' | 'recent'>('popular');

  const getFilteredList = (): CalculatorMeta[] => {
    if (activeTab === 'popular') {
      return CALCULATORS_DATA.filter((c) => c.popular);
    } else if (activeTab === 'featured') {
      return CALCULATORS_DATA.filter((c) => c.featured);
    } else {
      // Recent / newest additions
      return CALCULATORS_DATA.slice(0, 12);
    }
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'finance':
        return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20';
      case 'health':
        return 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20';
      case 'math':
        return 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20';
      case 'conversion':
        return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const currentList = getFilteredList();

  return (
    <section className="py-16 bg-slate-50/60 dark:bg-slate-900/60 border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
              <Zap className="w-4 h-4" /> Top Calculation Tools
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Calculators & Estimation Models
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs self-start md:self-auto">
            <button
              onClick={() => setActiveTab('popular')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'popular'
                  ? 'bg-slate-900 text-white dark:bg-emerald-600 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              🔥 Most Popular
            </button>
            <button
              onClick={() => setActiveTab('featured')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'featured'
                  ? 'bg-slate-900 text-white dark:bg-emerald-600 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              ★ Featured Tools
            </button>
            <button
              onClick={() => setActiveTab('recent')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                activeTab === 'recent'
                  ? 'bg-slate-900 text-white dark:bg-emerald-600 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              ✨ Full Library
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {currentList.map((calc) => (
            <div
              key={calc.id}
              onClick={() => onNavigate(`/${calc.categorySlug}/${calc.slug}`)}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-5 shadow-xs hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border capitalize ${getCategoryBadge(calc.category)}`}>
                    {calc.category}
                  </span>
                  {calc.popular && (
                    <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      High Traffic
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {calc.name}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                  {calc.shortDesc}
                </p>

                {calc.formulaSummary && (
                  <div className="mt-3 p-2 bg-slate-50 dark:bg-slate-900/60 rounded-lg text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate border border-slate-100 dark:border-slate-800">
                    <span className="text-slate-400 select-none">Formula: </span>
                    {calc.formulaSummary}
                  </div>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-600 dark:text-emerald-400 group-hover:underline">
                  Launch Calculator
                </span>
                <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
