import React, { useState } from 'react';
import {
  calculateStandardLoan,
  calculateRetirement,
  formatCurrency,
  formatNumber,
} from '../../../utils/calculatorLogic';
import { CurrencySymbol } from '../../../types';
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  AreaChart,
  Area,
} from 'recharts';
import { Bookmark, CheckCircle2, DollarSign, Calendar, Percent, Layers, TrendingUp, AlertTriangle } from 'lucide-react';

interface UniversalFinanceCalculatorProps {
  slug: string;
  currency: CurrencySymbol;
  onSaveCalculation: (summary: string, inputs: any, results: any) => void;
}

export const UniversalFinanceCalculator: React.FC<UniversalFinanceCalculatorProps> = ({
  slug,
  currency,
  onSaveCalculation,
}) => {
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Common State variables across various tools
  const [loanAmount, setLoanAmount] = useState<number>(25000);
  const [interestRate, setInterestRate] = useState<number>(7.5);
  const [termYears, setTermYears] = useState<number>(5);
  const [vehiclePrice, setVehiclePrice] = useState<number>(35000);
  const [downPayment, setDownPayment] = useState<number>(5000);
  const [tradeInValue, setTradeInValue] = useState<number>(2000);
  const [salesTaxRate, setSalesTaxRate] = useState<number>(7.0);

  // Retirement state
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(65);
  const [currentSavings, setCurrentSavings] = useState<number>(50000);
  const [annualIncome, setAnnualIncome] = useState<number>(85000);
  const [savingsRatePercent, setSavingsRatePercent] = useState<number>(15);
  const [expectedReturn, setExpectedReturn] = useState<number>(7.0);

  // Credit card & Debt payoff
  const [ccBalance, setCcBalance] = useState<number>(6500);
  const [ccApr, setCcApr] = useState<number>(22.9);
  const [fixedMonthlyPayment, setFixedMonthlyPayment] = useState<number>(250);

  // Inflation state
  const [presentAmount, setPresentAmount] = useState<number>(1000);
  const [inflationRate, setInflationRate] = useState<number>(3.2);
  const [inflationYears, setInflationYears] = useState<number>(10);

  // ROI state
  const [initialInvestment, setInitialInvestment] = useState<number>(10000);
  const [finalValue, setFinalValue] = useState<number>(16500);
  const [investmentYears, setInvestmentYears] = useState<number>(3);

  const notifySave = (summary: string, inputs: any, results: any) => {
    onSaveCalculation(summary, inputs, results);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  // 1. AUTO LOAN
  if (slug === 'auto-loan-calculator') {
    const netVehiclePrice = Math.max(0, vehiclePrice - tradeInValue);
    const taxAmount = (netVehiclePrice * salesTaxRate) / 100;
    const totalFinanced = Math.max(0, netVehiclePrice + taxAmount - downPayment);
    const termMonths = termYears * 12;
    const loanCalc = calculateStandardLoan(totalFinanced, interestRate, termMonths);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Car Purchase & Financing</h4>
            <div>
              <label htmlFor="vehicle-price" className="block text-xs font-semibold mb-1">Vehicle Price</label>
              <input
                id="vehicle-price"
                type="number"
                value={vehiclePrice}
                onChange={(e) => setVehiclePrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="auto-down-payment" className="block text-xs font-semibold mb-1">Down Payment ({currency})</label>
                <input
                  id="auto-down-payment"
                  type="number"
                  value={downPayment}
                  onChange={(e) => setDownPayment(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="auto-trade-in" className="block text-xs font-semibold mb-1">Trade-in Allowance</label>
                <input
                  id="auto-trade-in"
                  type="number"
                  value={tradeInValue}
                  onChange={(e) => setTradeInValue(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="auto-interest-rate" className="block text-xs font-semibold mb-1">Interest Rate (%)</label>
                <input
                  id="auto-interest-rate"
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="auto-loan-term" className="block text-xs font-semibold mb-1">Loan Term</label>
                <select
                  id="auto-loan-term"
                  value={termYears}
                  onChange={(e) => setTermYears(parseInt(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  <option value={3}>36 Months (3 Years)</option>
                  <option value={4}>48 Months (4 Years)</option>
                  <option value={5}>60 Months (5 Years)</option>
                  <option value={6}>72 Months (6 Years)</option>
                  <option value={7}>84 Months (7 Years)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">Monthly Car Payment</div>
              <div className="text-3xl sm:text-4xl font-extrabold mt-1">
                {formatCurrency(loanCalc.monthlyPayment, currency)}
                <span className="text-sm font-normal text-emerald-200"> / mo</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10 text-xs">
                <div>
                  <div className="text-emerald-200">Total Amount Financed</div>
                  <div className="font-bold text-sm">{formatCurrency(totalFinanced, currency)}</div>
                </div>
                <div>
                  <div className="text-emerald-200">Total Loan Interest</div>
                  <div className="font-bold text-sm">{formatCurrency(loanCalc.totalInterest, currency)}</div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <button
                onClick={() =>
                  notifySave(
                    `${formatCurrency(loanCalc.monthlyPayment, currency)}/mo for ${formatCurrency(vehiclePrice, currency)} car`,
                    { vehiclePrice, downPayment, termYears },
                    loanCalc
                  )
                }
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
              >
                {savedFeedback ? <CheckCircle2 className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                {savedFeedback ? 'Saved to History!' : 'Save Auto Loan Scenario'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. RETIREMENT CALCULATOR
  if (slug === 'retirement-calculator') {
    const retResult = calculateRetirement({
      currentAge,
      retirementAge,
      currentSavings,
      annualIncome,
      savingsRatePercent,
      expectedReturnPercent: expectedReturn,
      desiredRetirementIncomePercent: 80,
    });

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Retirement Timeline & Income</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ret-current-age" className="block text-xs font-semibold mb-1">Current Age</label>
                <input
                  id="ret-current-age"
                  type="number"
                  value={currentAge}
                  onChange={(e) => setCurrentAge(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="ret-retire-age" className="block text-xs font-semibold mb-1">Retirement Age</label>
                <input
                  id="ret-retire-age"
                  type="number"
                  value={retirementAge}
                  onChange={(e) => setRetirementAge(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ret-current-savings" className="block text-xs font-semibold mb-1">Current Retirement Savings ({currency})</label>
              <input
                id="ret-current-savings"
                type="number"
                value={currentSavings}
                onChange={(e) => setCurrentSavings(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>

            <div>
              <label htmlFor="ret-annual-income" className="block text-xs font-semibold mb-1">Annual Household Income ({currency})</label>
              <input
                id="ret-annual-income"
                type="number"
                value={annualIncome}
                onChange={(e) => setAnnualIncome(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ret-savings-rate" className="block text-xs font-semibold mb-1">Annual Savings Rate (%)</label>
                <input
                  id="ret-savings-rate"
                  type="number"
                  value={savingsRatePercent}
                  onChange={(e) => setSavingsRatePercent(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="ret-exp-return" className="block text-xs font-semibold mb-1">Expected Return (%)</label>
                <input
                  id="ret-exp-return"
                  type="number"
                  value={expectedReturn}
                  onChange={(e) => setExpectedReturn(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                Projected Nest Egg at Age {retirementAge}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold mt-1">
                {formatCurrency(retResult.projectedNestEgg, currency)}
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10 text-xs">
                <div>
                  <div className="text-emerald-200">Safe Monthly Income (4% Rule)</div>
                  <div className="font-bold text-sm text-emerald-300">
                    {formatCurrency(retResult.monthlyRetirementIncome, currency)}/mo
                  </div>
                </div>
                <div>
                  <div className="text-emerald-200">Target Nest Egg Needed</div>
                  <div className="font-bold text-sm">{formatCurrency(retResult.targetNestEggNeeded, currency)}</div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4">
              <h5 className="text-xs font-bold uppercase text-slate-400 mb-2">Portfolio Accumulation by Age</h5>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={retResult.schedule}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="age" tickFormatter={(a) => `Age ${a}`} stroke="#888" fontSize={10} />
                    <YAxis tickFormatter={(val) => `$${val / 1000}k`} stroke="#888" fontSize={10} />
                    <RechartsTooltip formatter={(val: number) => formatCurrency(val, currency)} />
                    <Area type="monotone" dataKey="balance" stroke="#059669" fill="#059669" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. CREDIT CARD PAYOFF CALCULATOR
  if (slug === 'credit-card-calculator' || slug === 'debt-payoff-calculator') {
    const monthlyInterestRate = ccApr / 100 / 12;
    let balance = ccBalance;
    let totalInterest = 0;
    let months = 0;

    const minMonthlyInterest = ccBalance * monthlyInterestRate;
    const isPaymentValid = fixedMonthlyPayment > minMonthlyInterest;

    if (isPaymentValid) {
      while (balance > 0 && months < 360) {
        const interest = balance * monthlyInterestRate;
        totalInterest += interest;
        const principal = fixedMonthlyPayment - interest;
        balance = Math.max(0, balance - principal);
        months++;
      }
    }

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Card Balance & Payment Plan</h4>
            <div>
              <label htmlFor="cc-balance" className="block text-xs font-semibold mb-1">Current Card Balance ({currency})</label>
              <input
                id="cc-balance"
                type="number"
                value={ccBalance}
                onChange={(e) => setCcBalance(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cc-apr" className="block text-xs font-semibold mb-1">Annual APR (%)</label>
                <input
                  id="cc-apr"
                  type="number"
                  step="0.1"
                  value={ccApr}
                  onChange={(e) => setCcApr(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="cc-monthly-pay" className="block text-xs font-semibold mb-1">Fixed Monthly Payment ({currency})</label>
                <input
                  id="cc-monthly-pay"
                  type="number"
                  value={fixedMonthlyPayment}
                  onChange={(e) => setFixedMonthlyPayment(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>
            {!isPaymentValid && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                Monthly payment must exceed monthly interest charge ({formatCurrency(minMonthlyInterest, currency)}) to pay down debt!
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">Time to Become Debt-Free</div>
              <div className="text-3xl sm:text-4xl font-extrabold mt-1">
                {isPaymentValid ? `${months} Months` : 'Infinite (Increase Payment)'}
                {isPaymentValid && <span className="text-sm font-normal text-emerald-200"> ({(months / 12).toFixed(1)} yrs)</span>}
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10 text-xs">
                <div>
                  <div className="text-emerald-200">Total Interest Paid</div>
                  <div className="font-bold text-sm text-amber-300">{formatCurrency(totalInterest, currency)}</div>
                </div>
                <div>
                  <div className="text-emerald-200">Total Payments Made</div>
                  <div className="font-bold text-sm">{formatCurrency(ccBalance + totalInterest, currency)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. INFLATION CALCULATOR
  if (slug === 'inflation-calculator') {
    const futureCost = presentAmount * Math.pow(1 + inflationRate / 100, inflationYears);
    const purchasingPowerRemaining = (presentAmount / futureCost) * 100;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Inflation Simulation</h4>
            <div>
              <label htmlFor="inf-present-amt" className="block text-xs font-semibold mb-1">Present Amount ({currency})</label>
              <input
                id="inf-present-amt"
                type="number"
                value={presentAmount}
                onChange={(e) => setPresentAmount(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="inf-rate" className="block text-xs font-semibold mb-1">Annual Inflation Rate (%)</label>
                <input
                  id="inf-rate"
                  type="number"
                  step="0.1"
                  value={inflationRate}
                  onChange={(e) => setInflationRate(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="inf-years" className="block text-xs font-semibold mb-1">Years in Future</label>
                <input
                  id="inf-years"
                  type="number"
                  value={inflationYears}
                  onChange={(e) => setInflationYears(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                Future Equivalent Cost in {inflationYears} Years
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold mt-1">
                {formatCurrency(futureCost, currency)}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 text-xs text-emerald-200">
                Purchasing power retains <span className="font-bold text-white">{purchasingPowerRemaining.toFixed(1)}%</span> of original value.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. STANDARD LOAN / PERSONAL LOAN / AMORTIZATION / APR / ROI
  const defaultLoan = calculateStandardLoan(loanAmount, interestRate, termYears * 12);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Loan Details</h4>
          <div>
            <label htmlFor="univ-loan-amt" className="block text-xs font-semibold mb-1">Principal Loan Amount ({currency})</label>
            <input
              id="univ-loan-amt"
              type="number"
              value={loanAmount}
              onChange={(e) => setLoanAmount(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="univ-interest-rate" className="block text-xs font-semibold mb-1">Interest Rate (%)</label>
              <input
                id="univ-interest-rate"
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
            <div>
              <label htmlFor="univ-term-years" className="block text-xs font-semibold mb-1">Term (Years)</label>
              <input
                id="univ-term-years"
                type="number"
                value={termYears}
                onChange={(e) => setTermYears(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">Monthly Payment</div>
            <div className="text-3xl sm:text-4xl font-extrabold mt-1">
              {formatCurrency(defaultLoan.monthlyPayment, currency)}
              <span className="text-sm font-normal text-emerald-200"> / mo</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10 text-xs">
              <div>
                <div className="text-emerald-200">Total Interest</div>
                <div className="font-bold text-sm">{formatCurrency(defaultLoan.totalInterest, currency)}</div>
              </div>
              <div>
                <div className="text-emerald-200">Total Paid Over Term</div>
                <div className="font-bold text-sm">{formatCurrency(defaultLoan.totalPayment, currency)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
