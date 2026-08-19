import React, { useState } from 'react';
import { calculateCompoundInterest, formatCurrency } from '../../../utils/calculatorLogic';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { TrendingUp, Bookmark, Printer, CheckCircle2, Sparkles } from 'lucide-react';
import { CurrencySymbol } from '../../../types';

interface CompoundInterestCalculatorProps {
  currency: CurrencySymbol;
  onSaveCalculation: (summary: string, inputs: any, results: any) => void;
}

export const CompoundInterestCalculator: React.FC<CompoundInterestCalculatorProps> = ({
  currency,
  onSaveCalculation,
}) => {
  const [initialPrincipal, setInitialPrincipal] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [annualInterestRate, setAnnualInterestRate] = useState<number>(8.0);
  const [years, setYears] = useState<number>(20);
  const [compoundFreq, setCompoundFreq] = useState<number>(12);
  const [savedFeedback, setSavedFeedback] = useState<boolean>(false);

  const result = calculateCompoundInterest(
    initialPrincipal,
    monthlyContribution,
    annualInterestRate,
    years,
    compoundFreq
  );

  const handleSave = () => {
    onSaveCalculation(
      `${formatCurrency(result.futureValue, currency)} in ${years} yrs (${annualInterestRate}% return)`,
      { initialPrincipal, monthlyContribution, annualInterestRate, years },
      result
    );
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Exponential Wealth Compounding Engine
          </span>
        </div>
        <button
          onClick={handleSave}
          className="px-3 py-1.5 bg-white dark:bg-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5 shadow-2xs"
        >
          {savedFeedback ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Bookmark className="w-3.5 h-3.5 text-emerald-500" />}
          {savedFeedback ? 'Saved!' : 'Save Scenario'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Inputs */}
        <div className="lg:col-span-5 space-y-4 bg-white dark:bg-slate-800/90 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
            Investment Parameters
          </h3>

          <div>
            <label htmlFor="init-principal" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Initial Principal Deposit
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400 text-xs font-mono">{currency}</span>
              <input
                id="init-principal"
                type="number"
                value={initialPrincipal}
                onChange={(e) => setInitialPrincipal(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="monthly-contrib" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Monthly Contribution
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400 text-xs font-mono">{currency}</span>
              <input
                id="monthly-contrib"
                type="number"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="comp-annual-rate" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Estimated Annual Return (%)
              </label>
              <div className="relative">
                <input
                  id="comp-annual-rate"
                  type="number"
                  step="0.5"
                  value={annualInterestRate}
                  onChange={(e) => setAnnualInterestRate(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden focus:border-emerald-500"
                />
                <span className="absolute right-3 top-2.5 text-slate-400 text-xs">%</span>
              </div>
            </div>

            <div>
              <label htmlFor="comp-years" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Investment Horizon
              </label>
              <select
                id="comp-years"
                value={years}
                onChange={(e) => setYears(parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden"
              >
                <option value={5}>5 Years</option>
                <option value={10}>10 Years</option>
                <option value={15}>15 Years</option>
                <option value={20}>20 Years</option>
                <option value={25}>25 Years</option>
                <option value={30}>30 Years</option>
                <option value={40}>40 Years</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="comp-freq" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Compounding Frequency
            </label>
            <select
              id="comp-freq"
              value={compoundFreq}
              onChange={(e) => setCompoundFreq(parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden"
            >
              <option value={12}>Monthly (Most Common)</option>
              <option value={4}>Quarterly</option>
              <option value={1}>Annually</option>
              <option value={365}>Daily</option>
            </select>
          </div>
        </div>

        {/* Results & Growth Visualization */}
        <div className="lg:col-span-7 space-y-5">
          {/* Main Hero Card */}
          <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              Future Investment Balance (Year {years})
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold mt-1 tracking-tight">
              {formatCurrency(result.futureValue, currency)}
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10 text-xs">
              <div>
                <div className="text-emerald-200">Total Out-of-Pocket Deposits</div>
                <div className="font-bold text-sm sm:text-base mt-0.5">
                  {formatCurrency(result.totalDeposited, currency)}
                </div>
              </div>
              <div>
                <div className="text-emerald-200">Total Compound Interest Earned</div>
                <div className="font-bold text-sm sm:text-base text-emerald-300 mt-0.5">
                  +{formatCurrency(result.totalInterestEarned, currency)}
                </div>
              </div>
            </div>
          </div>

          {/* Growth Area Chart */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Principal vs. Interest Growth Curve
            </h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={result.growthSchedule}>
                  <defs>
                    <linearGradient id="balanceGrowth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="depositGrowth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="year" tickFormatter={(yr) => `Yr ${yr}`} stroke="#888" fontSize={11} />
                  <YAxis tickFormatter={(val) => `$${val / 1000}k`} stroke="#888" fontSize={11} />
                  <RechartsTooltip formatter={(val: number) => formatCurrency(val, currency)} />
                  <Area type="monotone" dataKey="balance" name="Total Balance" stroke="#059669" fillOpacity={1} fill="url(#balanceGrowth)" />
                  <Area type="monotone" dataKey="totalDeposits" name="Total Deposits" stroke="#3b82f6" fillOpacity={1} fill="url(#depositGrowth)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
