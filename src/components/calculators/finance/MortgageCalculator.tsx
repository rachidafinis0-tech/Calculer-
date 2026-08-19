import React, { useState } from 'react';
import {
  calculateMortgage,
  formatCurrency,
} from '../../../utils/calculatorLogic';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import {
  DollarSign,
  Percent,
  Calendar,
  ShieldAlert,
  Info,
  Printer,
  Bookmark,
  Share2,
  CheckCircle2,
  Table as TableIcon,
  PieChart as PieIcon,
  TrendingUp,
} from 'lucide-react';
import { CurrencySymbol } from '../../../types';

interface MortgageCalculatorProps {
  currency: CurrencySymbol;
  onSaveCalculation: (summary: string, inputs: any, results: any) => void;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  currency,
  onSaveCalculation,
}) => {
  // Inputs
  const [homePrice, setHomePrice] = useState<number>(400000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [propertyTaxRate, setPropertyTaxRate] = useState<number>(1.2);
  const [homeInsurance, setHomeInsurance] = useState<number>(1400);
  const [monthlyHOA, setMonthlyHOA] = useState<number>(0);
  const [showAmortization, setShowAmortization] = useState<boolean>(false);
  const [savedFeedback, setSavedFeedback] = useState<boolean>(false);

  const downPaymentDollars = (homePrice * downPaymentPercent) / 100;

  const result = calculateMortgage({
    homePrice,
    downPayment: downPaymentDollars,
    loanTermYears,
    annualInterestRate: interestRate,
    annualPropertyTaxRate: propertyTaxRate,
    annualHomeInsurance: homeInsurance,
    monthlyHOA,
  });

  const pieData = [
    { name: 'Principal & Interest', value: Math.round(result.monthlyPrincipalInterest), color: '#059669' },
    { name: 'Property Taxes', value: Math.round(result.monthlyPropertyTax), color: '#3b82f6' },
    { name: 'Home Insurance', value: Math.round(result.monthlyHomeInsurance), color: '#f59e0b' },
    ...(result.monthlyPMI > 0 ? [{ name: 'PMI', value: Math.round(result.monthlyPMI), color: '#ef4444' }] : []),
    ...(monthlyHOA > 0 ? [{ name: 'HOA Fees', value: Math.round(monthlyHOA), color: '#8b5cf6' }] : []),
  ];

  const handleSave = () => {
    onSaveCalculation(
      `${formatCurrency(result.totalMonthlyPayment, currency)}/mo for ${formatCurrency(homePrice, currency)} Home`,
      { homePrice, downPaymentPercent, loanTermYears, interestRate },
      result
    );
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Real-time Fixed Rate Amortization Engine
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className="px-3 py-1.5 bg-white dark:bg-slate-700 hover:bg-emerald-50 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            {savedFeedback ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Bookmark className="w-3.5 h-3.5 text-emerald-500" />}
            {savedFeedback ? 'Saved!' : 'Save Scenario'}
          </button>
          <button
            onClick={handlePrint}
            className="px-3 py-1.5 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" /> Print Schedule
          </button>
        </div>
      </div>

      {/* Main Grid: Inputs vs Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs Column */}
        <div className="lg:col-span-6 space-y-5 bg-white dark:bg-slate-800/90 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
            Loan Parameters
          </h3>

          {/* Home Price */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              <label htmlFor="home-price">Home Purchase Price</label>
              <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                {formatCurrency(homePrice, currency)}
              </span>
            </div>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400 text-xs font-mono">{currency}</span>
              <input
                id="home-price"
                type="number"
                value={homePrice}
                onChange={(e) => setHomePrice(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:border-emerald-500"
              />
            </div>
            <input
              type="range"
              min="50000"
              max="2000000"
              step="5000"
              value={homePrice}
              onChange={(e) => setHomePrice(parseFloat(e.target.value))}
              className="w-full mt-2 accent-emerald-600"
            />
          </div>

          {/* Down Payment */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="down-payment-pct" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Down Payment (%)
              </label>
              <div className="relative">
                <input
                  id="down-payment-pct"
                  type="number"
                  min="0"
                  max="100"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:border-emerald-500"
                />
                <span className="absolute right-3 top-2.5 text-slate-400 text-xs">%</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Down Payment Amount
              </label>
              <div className="px-3 py-2 bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono font-semibold text-slate-800 dark:text-slate-200">
                {formatCurrency(downPaymentDollars, currency)}
              </div>
            </div>
          </div>

          {/* Interest Rate & Term */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="interest-rate" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Interest Rate (APR)
              </label>
              <div className="relative">
                <input
                  id="interest-rate"
                  type="number"
                  step="0.05"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:border-emerald-500"
                />
                <span className="absolute right-3 top-2.5 text-slate-400 text-xs">%</span>
              </div>
            </div>

            <div>
              <label htmlFor="loan-term" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Loan Term
              </label>
              <select
                id="loan-term"
                value={loanTermYears}
                onChange={(e) => setLoanTermYears(parseInt(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:border-emerald-500"
              >
                <option value={30}>30 Years (Fixed)</option>
                <option value={20}>20 Years (Fixed)</option>
                <option value={15}>15 Years (Fixed)</option>
                <option value={10}>10 Years (Fixed)</option>
              </select>
            </div>
          </div>

          {/* Taxes, Insurance, HOA */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Taxes, Insurance & Escrow
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="prop-tax" className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Property Tax / yr (%)
                </label>
                <input
                  id="prop-tax"
                  type="number"
                  step="0.1"
                  value={propertyTaxRate}
                  onChange={(e) => setPropertyTaxRate(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold"
                />
              </div>
              <div>
                <label htmlFor="home-ins" className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Home Insurance / yr
                </label>
                <input
                  id="home-ins"
                  type="number"
                  value={homeInsurance}
                  onChange={(e) => setHomeInsurance(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold"
                />
              </div>
              <div>
                <label htmlFor="monthly-hoa" className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Monthly HOA Fee
                </label>
                <input
                  id="monthly-hoa"
                  type="number"
                  value={monthlyHOA}
                  onChange={(e) => setMonthlyHOA(Math.max(0, parseFloat(e.target.value) || 0))}
                  className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Results Column */}
        <div className="lg:col-span-6 space-y-5">
          {/* Main Hero Payment Card */}
          <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              Total Monthly Payment (PITI)
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold mt-1 tracking-tight">
              {formatCurrency(result.totalMonthlyPayment, currency)}
              <span className="text-sm font-normal text-emerald-200"> / month</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/10 text-xs">
              <div>
                <div className="text-emerald-200">Loan Amount</div>
                <div className="font-bold text-sm mt-0.5">{formatCurrency(result.totalLoanAmount, currency)}</div>
              </div>
              <div>
                <div className="text-emerald-200">Total Interest</div>
                <div className="font-bold text-sm mt-0.5">{formatCurrency(result.totalInterestPaid, currency)}</div>
              </div>
              <div>
                <div className="text-emerald-200">Est. Payoff Date</div>
                <div className="font-bold text-sm mt-0.5">{result.payoffDate}</div>
              </div>
            </div>
          </div>

          {/* Monthly Breakdown & Pie Chart */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
              <PieIcon className="w-4 h-4" /> Monthly Payment Breakdown
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* Pie Chart */}
              <div className="sm:col-span-5 h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={42}
                      outerRadius={65}
                      paddingAngle={3}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip formatter={(val: number) => formatCurrency(val, currency)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend & Breakdown List */}
              <div className="sm:col-span-7 space-y-2 text-xs">
                <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900">
                  <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> Principal & Interest
                  </span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {formatCurrency(result.monthlyPrincipalInterest, currency)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900">
                  <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Property Taxes
                  </span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {formatCurrency(result.monthlyPropertyTax, currency)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900">
                  <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Home Insurance
                  </span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {formatCurrency(result.monthlyHomeInsurance, currency)}
                  </span>
                </div>

                {result.monthlyPMI > 0 && (
                  <div className="flex items-center justify-between p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/30">
                    <span className="flex items-center gap-2 text-rose-700 dark:text-rose-300">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> PMI (Private Mortgage Ins.)
                    </span>
                    <span className="font-mono font-bold text-rose-700 dark:text-rose-300">
                      {formatCurrency(result.monthlyPMI, currency)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Amortization Schedule Table Toggle */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TableIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Annual Loan Balance & Amortization Schedule
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Year-by-year reduction in loan principal vs cumulative interest paid
            </p>
          </div>
          <button
            onClick={() => setShowAmortization(!showAmortization)}
            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors"
          >
            {showAmortization ? 'Collapse Table' : 'Expand Full Table'}
          </button>
        </div>

        {/* Balance Over Time Chart */}
        <div className="h-60 w-full mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={result.yearlySchedule}>
              <defs>
                <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="interestGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="year" tickFormatter={(yr) => `Yr ${yr}`} stroke="#888" fontSize={11} />
              <YAxis tickFormatter={(val) => `$${val / 1000}k`} stroke="#888" fontSize={11} />
              <RechartsTooltip formatter={(val: number) => formatCurrency(val, currency)} />
              <Area type="monotone" dataKey="balance" name="Remaining Principal" stroke="#059669" fillOpacity={1} fill="url(#balanceGrad)" />
              <Area type="monotone" dataKey="totalInterestPaidSoFar" name="Cumulative Interest" stroke="#f59e0b" fillOpacity={1} fill="url(#interestGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {showAmortization && (
          <div className="overflow-x-auto max-h-96 border border-slate-200 dark:border-slate-700 rounded-xl">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold sticky top-0">
                <tr>
                  <th className="p-3">Year</th>
                  <th className="p-3">Principal Paid</th>
                  <th className="p-3">Interest Paid</th>
                  <th className="p-3">Total Interest Paid</th>
                  <th className="p-3 text-right">Ending Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {result.yearlySchedule.map((row) => (
                  <tr key={row.year} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 font-mono">
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">Year {row.year}</td>
                    <td className="p-3 text-emerald-600 dark:text-emerald-400">{formatCurrency(row.principalPaid, currency)}</td>
                    <td className="p-3 text-amber-600 dark:text-amber-400">{formatCurrency(row.interestPaid, currency)}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-400">{formatCurrency(row.totalInterestPaidSoFar, currency)}</td>
                    <td className="p-3 text-right font-bold text-slate-900 dark:text-white">{formatCurrency(row.balance, currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
