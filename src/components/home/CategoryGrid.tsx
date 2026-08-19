import React from 'react';
import { TrendingUp, HeartPulse, Binary, ArrowRightLeft, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { CATEGORIES_META, getCalculatorsByCategory } from '../../data/calculatorsData';

interface CategoryGridProps {
  onNavigate: (path: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onNavigate }) => {
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'finance':
        return <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />;
      case 'health':
        return <HeartPulse className="w-6 h-6 text-rose-600 dark:text-rose-400" />;
      case 'math':
        return <Binary className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />;
      case 'conversion':
        return <ArrowRightLeft className="w-6 h-6 text-amber-600 dark:text-amber-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-slate-500" />;
    }
  };

  const getThemePill = (id: string) => {
    switch (id) {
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

  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Browse Calculators by Category
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
            Organized into dedicated computational hubs for finance, wellness, mathematics, and unit transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES_META.map((category) => {
            const calcs = getCalculatorsByCategory(category.id);
            return (
              <div
                key={category.id}
                className="bg-slate-50/70 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600 rounded-2xl p-6 transition-all duration-200 hover:shadow-lg flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-700 shadow-xs border border-slate-200/60 dark:border-slate-600">
                      {getCategoryIcon(category.id)}
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${getThemePill(category.id)}`}>
                      {category.count} Calculators
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {category.name}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {category.desc}
                  </p>

                  <div className="space-y-1.5 border-t border-slate-200/60 dark:border-slate-700/60 pt-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Popular Tools:
                    </div>
                    {calcs.slice(0, 4).map((c) => (
                      <button
                        key={c.id}
                        onClick={() => onNavigate(`/${category.slug}/${c.slug}`)}
                        className="w-full text-left text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 py-1 px-1 rounded flex items-center justify-between group/link"
                      >
                        <span className="truncate">{c.name}</span>
                        <span className="text-[10px] text-slate-400 group-hover/link:translate-x-0.5 transition-transform">
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-200/60 dark:border-slate-700/60">
                  <button
                    onClick={() => onNavigate(`/${category.slug}`)}
                    className="w-full py-2 px-3 bg-white dark:bg-slate-700 hover:bg-slate-900 hover:text-white dark:hover:bg-emerald-600 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-2xs border border-slate-200 dark:border-slate-600"
                  >
                    View All {category.name} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
