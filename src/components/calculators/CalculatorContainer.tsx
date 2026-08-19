import React, { useState } from 'react';
import { CalculatorMeta, CurrencySymbol, UnitSystem } from '../../types';
import { getCategoryMeta, getRelatedCalculators } from '../../data/calculatorsData';
import {
  ChevronRight,
  Bookmark,
  Share2,
  Printer,
  Sparkles,
  HelpCircle,
  TrendingUp,
  HeartPulse,
  Binary,
  ArrowRightLeft,
  Info,
  Check,
  Zap,
} from 'lucide-react';
import { MortgageCalculator } from './finance/MortgageCalculator';
import { CompoundInterestCalculator } from './finance/CompoundInterestCalculator';
import { UniversalFinanceCalculator } from './finance/UniversalFinanceCalculator';
import { BmiCalculator } from './health/BmiCalculator';
import { UniversalHealthCalculator } from './health/UniversalHealthCalculator';
import { UniversalMathCalculator } from './math/UniversalMathCalculator';
import { UniversalConversionCalculator } from './conversion/UniversalConversionCalculator';
import { AdBanner } from '../layout/AdBanner';

interface CalculatorContainerProps {
  calculator: CalculatorMeta;
  currency: CurrencySymbol;
  unitSystem: UnitSystem;
  adFreeMode: boolean;
  onNavigate: (path: string) => void;
  onSaveCalculation: (summary: string, inputs: any, results: any) => void;
}

export const CalculatorContainer: React.FC<CalculatorContainerProps> = ({
  calculator,
  currency,
  unitSystem,
  adFreeMode,
  onNavigate,
  onSaveCalculation,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categoryMeta = getCategoryMeta(calculator.category);
  const relatedCalculators = getRelatedCalculators(calculator.id, calculator.category);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const renderCalculatorEngine = () => {
    // Financial Calculators
    if (calculator.slug === 'mortgage-calculator') {
      return <MortgageCalculator currency={currency} onSaveCalculation={onSaveCalculation} />;
    }
    if (calculator.slug === 'compound-interest-calculator') {
      return <CompoundInterestCalculator currency={currency} onSaveCalculation={onSaveCalculation} />;
    }
    if (calculator.category === 'finance') {
      return <UniversalFinanceCalculator slug={calculator.slug} currency={currency} onSaveCalculation={onSaveCalculation} />;
    }

    // Health Calculators
    if (calculator.slug === 'bmi-calculator') {
      return <BmiCalculator unitSystem={unitSystem} onSaveCalculation={onSaveCalculation} />;
    }
    if (calculator.category === 'health') {
      return <UniversalHealthCalculator slug={calculator.slug} unitSystem={unitSystem} onSaveCalculation={onSaveCalculation} />;
    }

    // Math Calculators
    if (calculator.category === 'math') {
      return <UniversalMathCalculator slug={calculator.slug} onSaveCalculation={onSaveCalculation} />;
    }

    // Conversion Calculators
    if (calculator.category === 'conversion') {
      return <UniversalConversionCalculator slug={calculator.slug} onSaveCalculation={onSaveCalculation} />;
    }

    return null;
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'finance':
        return 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'health':
        return 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'math':
        return 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'conversion':
        return 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20';
      default:
        return 'text-slate-600 bg-slate-100 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-6 flex-wrap">
          <button
            onClick={() => onNavigate('/')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          {categoryMeta && (
            <>
              <button
                onClick={() => onNavigate(`/${categoryMeta.slug}`)}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {categoryMeta.name}
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </>
          )}
          <span className="font-semibold text-slate-900 dark:text-white truncate">
            {calculator.name}
          </span>
        </nav>

        {/* Top Header Information & Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border uppercase tracking-wider ${getCategoryColor(calculator.category)}`}>
                {calculator.categoryName}
              </span>
              {calculator.popular && (
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Zap className="w-3 h-3" /> Most Popular
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {calculator.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
              {calculator.shortDesc}
            </p>
          </div>

          {/* Quick Utility Actions */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={handleShare}
              className="px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-1.5 shadow-2xs"
              title="Copy share link"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl text-slate-600 dark:text-slate-300 transition-colors shadow-2xs"
              title="Print Calculation Worksheet"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Top Ad Unit (if enabled) */}
        <AdBanner position="top" adFreeMode={adFreeMode} />

        {/* Primary Interactive Calculator Engine */}
        <div className="mt-8">
          {renderCalculatorEngine()}
        </div>

        {/* In-Content Middle Ad Unit */}
        <AdBanner position="middle" adFreeMode={adFreeMode} />

        {/* Formula & Educational How-To Section */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            {/* Mathematical Formulas Section */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg">
                <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h2>Formula & Calculation Logic</h2>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-sm text-slate-800 dark:text-slate-200 overflow-x-auto">
                <div className="text-xs text-slate-400 mb-1">Standard Equation:</div>
                <div className="font-bold text-base text-emerald-600 dark:text-emerald-400">
                  {calculator.formulaSummary || 'Formula standard based on verified ISO/NIST algorithmic models.'}
                </div>
              </div>

              <div className="prose dark:prose-invert max-w-none text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
                <p>
                  This computational tool executes instant real-time calculations using validated financial, arithmetic, and biomechanical mathematical standards. Every parameter input updates immediately without requiring page refreshes.
                </p>
                <p>
                  When making substantial legal, medical, or financial choices, always supplement automated online calculation models with certified financial planners, tax advisors, or healthcare professionals.
                </p>
              </div>
            </div>

            {/* Interactive FAQs Accordion */}
            {calculator.faqs && calculator.faqs.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg mb-4">
                  <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h2>Frequently Asked Questions</h2>
                </div>

                <div className="space-y-3">
                  {calculator.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors"
                      >
                        <button
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full p-4 text-left flex items-center justify-between font-semibold text-sm text-slate-900 dark:text-white bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <span>{faq.q}</span>
                          <span className="text-slate-400 text-base">{isOpen ? '−' : '+'}</span>
                        </button>
                        {isOpen && (
                          <div className="p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Related Calculators & Category Links */}
          <div className="lg:col-span-4 space-y-6">
            {/* Related Tools Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Related {calculator.categoryName} Tools
              </h3>

              <div className="space-y-2.5">
                {relatedCalculators.map((rel) => (
                  <button
                    key={rel.id}
                    onClick={() => onNavigate(`/${rel.categorySlug}/${rel.slug}`)}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors flex items-center justify-between group border border-slate-100 dark:border-slate-700/60"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {rel.name}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {rel.shortDesc}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-400 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => onNavigate(`/${calculator.categorySlug}`)}
                  className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-900 hover:text-white text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl transition-colors text-center"
                >
                  Explore All {calculator.categoryName}
                </button>
              </div>
            </div>

            {/* Sidebar Ad Unit */}
            <AdBanner position="sidebar" adFreeMode={adFreeMode} />
          </div>
        </div>
      </div>
    </div>
  );
};
