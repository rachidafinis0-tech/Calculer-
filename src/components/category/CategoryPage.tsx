import React, { useState } from 'react';
import { CategoryMeta } from '../../types';
import { getCalculatorsByCategory, CATEGORIES_META } from '../../data/calculatorsData';
import {
  Search,
  ArrowRight,
  TrendingUp,
  HeartPulse,
  Binary,
  ArrowRightLeft,
  Filter,
  CheckCircle2,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { AdBanner } from '../layout/AdBanner';

interface CategoryPageProps {
  category: CategoryMeta;
  adFreeMode: boolean;
  onNavigate: (path: string) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  category,
  adFreeMode,
  onNavigate,
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'popular'>('all');

  const calculators = getCalculatorsByCategory(category.id);

  const filteredCalculators = calculators.filter((calc) => {
    if (activeFilter === 'popular' && !calc.popular) return false;
    if (!filterQuery.trim()) return true;
    const q = filterQuery.toLowerCase();
    return (
      calc.name.toLowerCase().includes(q) ||
      calc.shortDesc.toLowerCase().includes(q) ||
      calc.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'finance':
        return <TrendingUp className="w-8 h-8 text-emerald-500" />;
      case 'health':
        return <HeartPulse className="w-8 h-8 text-rose-500" />;
      case 'math':
        return <Binary className="w-8 h-8 text-indigo-500" />;
      case 'conversion':
        return <ArrowRightLeft className="w-8 h-8 text-amber-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6">
          <button
            onClick={() => onNavigate('/')}
            className="hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-900 dark:text-white">
            {category.name}
          </span>
        </nav>

        {/* Category Hero Header */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-xs relative overflow-hidden mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>{category.count} Verified Tools</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {category.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {category.desc} All calculations are generated instantly with step-by-step mathematical explanations.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shrink-0 self-start md:self-auto">
              {getCategoryIcon(category.id)}
            </div>
          </div>

          {/* In-category Search & Filter Bar */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder={`Search within ${category.name}...`}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-hidden focus:border-emerald-500"
              />
            </div>

            <div className="flex gap-2 self-start sm:self-auto text-xs">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-2 rounded-xl font-semibold transition-colors ${
                  activeFilter === 'all'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                All Calculators ({calculators.length})
              </button>
              <button
                onClick={() => setActiveFilter('popular')}
                className={`px-3 py-2 rounded-xl font-semibold transition-colors flex items-center gap-1 ${
                  activeFilter === 'popular'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <Zap className="w-3 h-3 text-amber-500" /> Most Popular
              </button>
            </div>
          </div>
        </div>

        {/* Top Ad Unit */}
        <AdBanner position="top" adFreeMode={adFreeMode} />

        {/* Calculators Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {filteredCalculators.map((calc) => (
            <div
              key={calc.id}
              onClick={() => onNavigate(`/${category.slug}/${calc.slug}`)}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:shadow-lg hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {category.name.replace(' Calculators', '')}
                  </span>
                  {calc.popular && (
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {calc.name}
                </h2>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 mt-2 leading-relaxed">
                  {calc.shortDesc}
                </p>

                {calc.formulaSummary && (
                  <div className="mt-4 p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl font-mono text-[11px] text-slate-600 dark:text-slate-300 truncate border border-slate-100 dark:border-slate-800">
                    {calc.formulaSummary}
                  </div>
                )}
              </div>

              <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="text-emerald-600 dark:text-emerald-400 group-hover:underline">
                  Launch Interactive Calculator
                </span>
                <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Category Jump Grid */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
            Explore Other Categories
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CATEGORIES_META.filter((c) => c.id !== category.id).map((other) => (
              <button
                key={other.id}
                onClick={() => onNavigate(`/${other.slug}`)}
                className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-left transition-all flex items-center justify-between group shadow-2xs"
              >
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    {other.name}
                  </div>
                  <div className="text-xs text-slate-400">{other.count} Calculators</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
