import React, { useState } from 'react';
import { Search, TrendingUp, HeartPulse, Binary, ArrowRightLeft, Sparkles, ArrowRight, Check, Zap } from 'lucide-react';
import { CATEGORIES_META } from '../../data/calculatorsData';
import { convertLength, convertTemperature, convertWeight } from '../../utils/calculatorLogic';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenSearch }) => {
  // Mini Quick Convert Widget in Hero
  const [quickValue, setQuickValue] = useState<number>(100);
  const [quickType, setQuickType] = useState<'length' | 'weight' | 'temp'>('length');
  const [quickFrom, setQuickFrom] = useState<string>('mi');
  const [quickTo, setQuickTo] = useState<string>('km');

  const calculateQuickConvert = () => {
    if (quickType === 'length') {
      return convertLength(quickValue, quickFrom, quickTo).toFixed(2);
    } else if (quickType === 'weight') {
      return convertWeight(quickValue, quickFrom, quickTo).toFixed(2);
    } else {
      return convertTemperature(quickValue, quickFrom as any, quickTo as any).toFixed(1);
    }
  };

  const getQuickUnits = () => {
    if (quickType === 'length') {
      return [
        { val: 'mi', label: 'Miles' },
        { val: 'km', label: 'Kilometers' },
        { val: 'ft', label: 'Feet' },
        { val: 'm', label: 'Meters' },
        { val: 'in', label: 'Inches' },
        { val: 'cm', label: 'Centimeters' },
      ];
    } else if (quickType === 'weight') {
      return [
        { val: 'lb', label: 'Pounds (lbs)' },
        { val: 'kg', label: 'Kilograms (kg)' },
        { val: 'oz', label: 'Ounces (oz)' },
        { val: 'g', label: 'Grams (g)' },
      ];
    } else {
      return [
        { val: 'F', label: 'Fahrenheit (°F)' },
        { val: 'C', label: 'Celsius (°C)' },
        { val: 'K', label: 'Kelvin (K)' },
      ];
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 pt-10 pb-16 border-b border-slate-200/80 dark:border-slate-800">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-emerald-500/10 via-teal-500/5 to-indigo-500/10 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Main Hero Copy & Search */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>47+ Comprehensive Calculation Engines</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Free Online Calculators for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 dark:from-emerald-400 dark:via-teal-300 dark:to-indigo-400">
                Finance, Health, Math, Conversions & More
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Accurate, real-time calculation tools designed for everyday decision making. Explore complete amortization schedules, health metrics, scientific math, and instant unit conversions.
            </p>

            {/* Hero Big Search Bar */}
            <div className="max-w-xl mx-auto lg:mx-0">
              <div
                onClick={onOpenSearch}
                className="flex items-center p-2 sm:p-2.5 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 rounded-2xl shadow-lg shadow-slate-200/50 dark:shadow-none cursor-pointer transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  <Search className="w-5 h-5" />
                </div>
                <div className="flex-1 px-3 text-left">
                  <div className="text-sm font-medium text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                    Search calculators (Mortgage, BMI, Percentage, Length)...
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 bg-slate-900 dark:bg-slate-700 text-white rounded-xl text-xs font-semibold shadow-xs">
                  <span>Search</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Popular Shortcut Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs">
              <span className="text-slate-400 font-medium">Trending:</span>
              {[
                { name: 'Mortgage', slug: 'financial-calculators/mortgage-calculator' },
                { name: 'BMI Calculator', slug: 'health-calculators/bmi-calculator' },
                { name: 'Compound Interest', slug: 'financial-calculators/compound-interest-calculator' },
                { name: 'Percentage', slug: 'math-calculators/percentage-calculator' },
                { name: 'Scientific', slug: 'math-calculators/scientific-calculator' },
                { name: 'Currency', slug: 'conversion-calculators/currency-converter' },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => onNavigate(`/${item.slug}`)}
                  className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-400 rounded-lg text-slate-700 dark:text-slate-300 font-medium transition-colors shadow-2xs"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Hero Right Widget: Live Fast Unit Converter Box */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-700/60">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Instant Quick Converter
                    </h3>
                    <p className="text-[11px] text-slate-400">Live dual-direction converter</p>
                  </div>
                </div>

                <div className="flex bg-slate-100 dark:bg-slate-700 p-0.5 rounded-lg text-xs">
                  <button
                    onClick={() => {
                      setQuickType('length');
                      setQuickFrom('mi');
                      setQuickTo('km');
                    }}
                    className={`px-2 py-1 rounded-md font-medium text-[11px] transition-colors ${quickType === 'length' ? 'bg-white dark:bg-slate-800 shadow-2xs text-slate-900 dark:text-white' : 'text-slate-500'}`}
                  >
                    Dist
                  </button>
                  <button
                    onClick={() => {
                      setQuickType('weight');
                      setQuickFrom('lb');
                      setQuickTo('kg');
                    }}
                    className={`px-2 py-1 rounded-md font-medium text-[11px] transition-colors ${quickType === 'weight' ? 'bg-white dark:bg-slate-800 shadow-2xs text-slate-900 dark:text-white' : 'text-slate-500'}`}
                  >
                    Mass
                  </button>
                  <button
                    onClick={() => {
                      setQuickType('temp');
                      setQuickFrom('F');
                      setQuickTo('C');
                    }}
                    className={`px-2 py-1 rounded-md font-medium text-[11px] transition-colors ${quickType === 'temp' ? 'bg-white dark:bg-slate-800 shadow-2xs text-slate-900 dark:text-white' : 'text-slate-500'}`}
                  >
                    Temp
                  </button>
                </div>
              </div>

              {/* Conversion Form */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Value to Convert
                  </label>
                  <input
                    type="number"
                    value={quickValue}
                    onChange={(e) => setQuickValue(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">From</label>
                    <select
                      value={quickFrom}
                      onChange={(e) => setQuickFrom(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-hidden"
                    >
                      {getQuickUnits().map((u) => (
                        <option key={u.val} value={u.val}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">To</label>
                    <select
                      value={quickTo}
                      onChange={(e) => setQuickTo(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-hidden"
                    >
                      {getQuickUnits().map((u) => (
                        <option key={u.val} value={u.val}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Instant Live Output Box */}
                <div className="p-3 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 dark:from-emerald-950/40 dark:to-teal-950/30 border border-emerald-500/20 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase font-bold tracking-wider text-emerald-700 dark:text-emerald-400">
                      Converted Result
                    </div>
                    <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {calculateQuickConvert()} <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{quickTo}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate('/conversion-calculators')}
                    className="px-3 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                  >
                    All Converters <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
