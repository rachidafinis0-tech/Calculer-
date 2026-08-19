import React, { useState } from 'react';
import {
  calculatePercentage,
  calculatePercentageChange,
  calculateFractions,
  gcd,
  formatNumber,
} from '../../../utils/calculatorLogic';
import { Bookmark, CheckCircle2, Calculator as CalcIcon, Divide, Hash, Percent, Sliders, BarChart, Dices, Shapes, RotateCcw, Equal } from 'lucide-react';

interface UniversalMathCalculatorProps {
  slug: string;
  onSaveCalculation: (summary: string, inputs: any, results: any) => void;
}

export const UniversalMathCalculator: React.FC<UniversalMathCalculatorProps> = ({
  slug,
  onSaveCalculation,
}) => {
  const [savedFeedback, setSavedFeedback] = useState(false);

  // 1. Percentage state
  const [pctVal1, setPctVal1] = useState<number>(15);
  const [pctVal2, setPctVal2] = useState<number>(250);
  const [pctOld, setPctOld] = useState<number>(120);
  const [pctNew, setPctNew] = useState<number>(150);

  // 2. Fraction state
  const [num1, setNum1] = useState<number>(3);
  const [den1, setDen1] = useState<number>(4);
  const [num2, setNum2] = useState<number>(2);
  const [den2, setDen2] = useState<number>(5);
  const [fractionOp, setFractionOp] = useState<'+' | '-' | '*' | '/'>('+');

  // 3. Ratio state (A:B = C:D)
  const [ratioA, setRatioA] = useState<number>(4);
  const [ratioB, setRatioB] = useState<number>(5);
  const [ratioC, setRatioC] = useState<number>(20);

  // 4. Statistics & Average state
  const [dataInput, setDataInput] = useState<string>('12, 18, 25, 30, 30, 42, 55, 60');

  // 5. Exponent state
  const [expBase, setExpBase] = useState<number>(2);
  const [expPower, setExpPower] = useState<number>(10);

  // 6. Square root state
  const [sqrtInput, setSqrtInput] = useState<number>(144);

  // 7. Scientific Calculator State
  const [calcDisplay, setCalcDisplay] = useState<string>('0');
  const [calcMemory, setCalcMemory] = useState<number | null>(null);
  const [calcHistory, setCalcHistory] = useState<string[]>([]);
  const [isRad, setIsRad] = useState<boolean>(true);

  // 8. Geometry state
  const [shape, setShape] = useState<'circle' | 'rectangle' | 'triangle' | 'cylinder' | 'sphere'>('circle');
  const [geoRadius, setGeoRadius] = useState<number>(5);
  const [geoWidth, setGeoWidth] = useState<number>(10);
  const [geoHeight, setGeoHeight] = useState<number>(6);
  const [geoSideA, setGeoSideA] = useState<number>(3);
  const [geoSideB, setGeoSideB] = useState<number>(4);
  const [geoSideC, setGeoSideC] = useState<number>(5);

  const notifySave = (summary: string, inputs: any, results: any) => {
    onSaveCalculation(summary, inputs, results);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  // Scientific Calc Key Handler
  const handleCalcButton = (btn: string) => {
    if (btn === 'C') {
      setCalcDisplay('0');
    } else if (btn === 'DEL') {
      setCalcDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
    } else if (btn === '=') {
      try {
        // Safe evaluation
        const sanitized = calcDisplay
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/π/g, `${Math.PI}`)
          .replace(/e/g, `${Math.E}`);
        // eslint-disable-next-line no-eval
        const res = Function(`'use strict'; return (${sanitized})`)();
        const formattedRes = typeof res === 'number' && !isNaN(res) ? formatNumber(res, 8) : 'Error';
        setCalcHistory((prev) => [`${calcDisplay} = ${formattedRes}`, ...prev.slice(0, 5)]);
        setCalcDisplay(formattedRes);
      } catch (e) {
        setCalcDisplay('Error');
      }
    } else if (['sin', 'cos', 'tan', 'log', 'ln', 'sqrt'].includes(btn)) {
      try {
        const val = parseFloat(calcDisplay) || 0;
        let res = 0;
        const angle = isRad ? val : (val * Math.PI) / 180;
        if (btn === 'sin') res = Math.sin(angle);
        if (btn === 'cos') res = Math.cos(angle);
        if (btn === 'tan') res = Math.tan(angle);
        if (btn === 'log') res = Math.log10(val);
        if (btn === 'ln') res = Math.log(val);
        if (btn === 'sqrt') res = Math.sqrt(val);
        const formattedRes = formatNumber(res, 8);
        setCalcHistory((prev) => [`${btn}(${val}) = ${formattedRes}`, ...prev.slice(0, 5)]);
        setCalcDisplay(formattedRes);
      } catch (e) {
        setCalcDisplay('Error');
      }
    } else {
      setCalcDisplay((prev) => (prev === '0' || prev === 'Error' ? btn : prev + btn));
    }
  };

  // 1. PERCENTAGE CALCULATOR
  if (slug === 'percentage-calculator') {
    const isOfResult = calculatePercentage(pctVal1, pctVal2);
    const changeResult = calculatePercentageChange(pctOld, pctNew);

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: What is X% of Y? */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">1. Calculate Percentage of a Value</h4>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">What is</span>
              <div className="relative w-24">
                <input
                  type="number"
                  value={pctVal1}
                  onChange={(e) => setPctVal1(parseFloat(e.target.value) || 0)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold"
                />
                <span className="absolute right-2 top-2 text-xs text-slate-400">%</span>
              </div>
              <span className="text-sm font-semibold">of</span>
              <input
                type="number"
                value={pctVal2}
                onChange={(e) => setPctVal2(parseFloat(e.target.value) || 0)}
                className="w-28 px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold"
              />
              <span className="text-sm font-semibold">?</span>
            </div>

            <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium">Result</span>
                <div className="text-2xl font-extrabold text-indigo-950 dark:text-indigo-100">
                  {formatNumber(isOfResult, 4)}
                </div>
              </div>
              <button
                onClick={() => notifySave(`${pctVal1}% of ${pctVal2} = ${formatNumber(isOfResult, 2)}`, { pctVal1, pctVal2 }, isOfResult)}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
              >
                Save
              </button>
            </div>
          </div>

          {/* Card 2: Percentage Increase / Decrease */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">2. Percentage Increase / Decrease (% Change)</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-300">Initial (Old) Value</label>
                <input
                  type="number"
                  value={pctOld}
                  onChange={(e) => setPctOld(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-300">Final (New) Value</label>
                <input
                  type="number"
                  value={pctNew}
                  onChange={(e) => setPctNew(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                />
              </div>
            </div>

            <div className={`p-4 rounded-xl border flex items-center justify-between ${
              changeResult.percentChange >= 0
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800'
            }`}>
              <div>
                <span className={`text-xs font-semibold ${changeResult.percentChange >= 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
                  {changeResult.percentChange >= 0 ? 'Increase (+)' : 'Decrease (-)'}
                </span>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {changeResult.percentChange > 0 ? '+' : ''}{changeResult.percentChange.toFixed(2)}%
                </div>
              </div>
              <div className="text-right text-xs text-slate-500">
                Difference: <span className="font-bold">{changeResult.difference > 0 ? '+' : ''}{changeResult.difference}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. FRACTION CALCULATOR
  if (slug === 'fraction-calculator' || slug === 'decimal-calculator') {
    const fracRes = calculateFractions(num1, den1, num2, den2, fractionOp);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Fraction Operations</h4>

            <div className="flex items-center justify-center gap-4 py-4">
              {/* Fraction 1 */}
              <div className="flex flex-col items-center w-20">
                <input
                  type="number"
                  value={num1}
                  onChange={(e) => setNum1(parseInt(e.target.value) || 0)}
                  className="w-full text-center py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-base font-bold"
                />
                <div className="w-full h-0.5 bg-slate-400 dark:bg-slate-500 my-2" />
                <input
                  type="number"
                  value={den1}
                  onChange={(e) => setDen1(parseInt(e.target.value) || 1)}
                  className="w-full text-center py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-base font-bold"
                />
              </div>

              {/* Operator */}
              <div className="flex flex-col gap-1">
                {(['+', '-', '*', '/'] as const).map((op) => (
                  <button
                    key={op}
                    onClick={() => setFractionOp(op)}
                    className={`w-8 h-8 rounded-lg font-bold text-sm transition-colors ${
                      fractionOp === op
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {op === '*' ? '×' : op === '/' ? '÷' : op}
                  </button>
                ))}
              </div>

              {/* Fraction 2 */}
              <div className="flex flex-col items-center w-20">
                <input
                  type="number"
                  value={num2}
                  onChange={(e) => setNum2(parseInt(e.target.value) || 0)}
                  className="w-full text-center py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-base font-bold"
                />
                <div className="w-full h-0.5 bg-slate-400 dark:bg-slate-500 my-2" />
                <input
                  type="number"
                  value={den2}
                  onChange={(e) => setDen2(parseInt(e.target.value) || 1)}
                  className="w-full text-center py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-base font-bold"
                />
              </div>

              <span className="text-2xl font-bold text-slate-400">=</span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-200">Simplified Result</div>
              <div className="flex items-center gap-6 mt-4">
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-extrabold">{fracRes.num}</span>
                  <div className="w-16 h-1 bg-white/60 my-1.5" />
                  <span className="text-3xl font-extrabold">{fracRes.den}</span>
                </div>

                <div className="border-l border-white/20 pl-6 space-y-1 text-xs text-indigo-200">
                  <div>Mixed Number: <span className="font-bold text-white text-base">{fracRes.mixed}</span></div>
                  <div>Decimal Form: <span className="font-bold text-white text-base">{fracRes.decimal.toFixed(4)}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. SCIENTIFIC CALCULATOR
  if (slug === 'scientific-calculator') {
    const keypad = [
      ['sin', 'cos', 'tan', 'C', 'DEL'],
      ['log', 'ln', 'sqrt', '(', ')'],
      ['7', '8', '9', '÷', '^'],
      ['4', '5', '6', '×', 'π'],
      ['1', '2', '3', '-', 'e'],
      ['0', '.', '=', '+', 'RAD/DEG'],
    ];

    return (
      <div className="max-w-xl mx-auto space-y-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="flex items-center justify-between text-xs text-slate-400 px-2">
          <span>CalcPulse Precision Math Engine</span>
          <button
            onClick={() => setIsRad(!isRad)}
            className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
          >
            {isRad ? 'RAD' : 'DEG'}
          </button>
        </div>

        {/* Display screen */}
        <div className="p-4 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-right">
          <div className="text-xs text-slate-400 h-5 truncate font-mono">
            {calcHistory[0] || ''}
          </div>
          <div className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-slate-900 dark:text-white truncate">
            {calcDisplay}
          </div>
        </div>

        {/* Keypad Grid */}
        <div className="grid grid-cols-5 gap-2 pt-2">
          {keypad.flat().map((btn) => {
            const isOp = ['+', '-', '×', '÷', '=', '^'].includes(btn);
            const isFn = ['sin', 'cos', 'tan', 'log', 'ln', 'sqrt', 'C', 'DEL', 'RAD/DEG'].includes(btn);
            return (
              <button
                key={btn}
                onClick={() => {
                  if (btn === 'RAD/DEG') setIsRad(!isRad);
                  else handleCalcButton(btn);
                }}
                className={`py-3.5 rounded-xl font-bold text-sm transition-all active:scale-95 ${
                  btn === '='
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                    : isOp
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                    : isFn
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    : 'bg-white dark:bg-slate-800/80 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 shadow-2xs hover:bg-slate-50'
                }`}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 4. RATIO & PROPORTION CALCULATOR (A:B = C:D)
  if (slug === 'ratio-calculator') {
    const calculatedD = ratioA !== 0 ? (ratioB * ratioC) / ratioA : 0;
    const g = gcd(Math.abs(ratioA), Math.abs(ratioB));
    const simplifiedRatio = `${ratioA / g} : ${ratioB / g}`;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Proportion Solver (A : B = C : D)</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">A</label>
                <input
                  type="number"
                  value={ratioA}
                  onChange={(e) => setRatioA(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">B</label>
                <input
                  type="number"
                  value={ratioB}
                  onChange={(e) => setRatioB(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">C</label>
                <input
                  type="number"
                  value={ratioC}
                  onChange={(e) => setRatioC(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">D (Calculated)</label>
                <div className="px-3 py-2 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 rounded-xl text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  {formatNumber(calculatedD, 4)}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-200">Simplified Base Ratio</div>
              <div className="text-4xl font-extrabold mt-1">{simplifiedRatio}</div>
              <div className="mt-4 pt-4 border-t border-white/10 text-xs text-indigo-200">
                Formula: D = (B × C) / A = ({ratioB} × {ratioC}) / {ratioA} = <span className="font-bold text-white">{formatNumber(calculatedD, 2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. AVERAGE & STATISTICS CALCULATOR
  if (slug === 'average-calculator' || slug === 'statistics-calculator' || slug === 'probability-calculator') {
    const numbers = dataInput
      .split(/[\s,]+/)
      .map((n) => parseFloat(n.trim()))
      .filter((n) => !isNaN(n));

    const count = numbers.length;
    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    const mean = count > 0 ? sum / count : 0;
    const sorted = [...numbers].sort((a, b) => a - b);
    const median =
      count === 0
        ? 0
        : count % 2 === 0
        ? (sorted[count / 2 - 1] + sorted[count / 2]) / 2
        : sorted[Math.floor(count / 2)];
    const min = count > 0 ? sorted[0] : 0;
    const max = count > 0 ? sorted[count - 1] : 0;
    const range = max - min;

    // Variance & Std Dev
    const variance =
      count > 1
        ? numbers.reduce((acc, curr) => acc + Math.pow(curr - mean, 2), 0) / (count - 1)
        : 0;
    const stdDev = Math.sqrt(variance);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Dataset Input</h4>
            <div>
              <label className="block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-300">
                Enter numbers (comma or space separated)
              </label>
              <textarea
                rows={4}
                value={dataInput}
                onChange={(e) => setDataInput(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-mono focus:outline-hidden"
              />
            </div>
            <div className="text-xs text-slate-400">
              Total items detected: <span className="font-bold text-slate-700 dark:text-slate-200">{count}</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-400 font-semibold">Mean (Average)</span>
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">{mean.toFixed(2)}</div>
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-400 font-semibold">Median</span>
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{median.toFixed(2)}</div>
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-400 font-semibold">Range (Max - Min)</span>
              <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">{range}</div>
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-400 font-semibold">Sample Std Dev (s)</span>
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">{stdDev.toFixed(3)}</div>
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-400 font-semibold">Sample Variance (s²)</span>
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1">{variance.toFixed(2)}</div>
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-400 font-semibold">Sum of Dataset</span>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{sum}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 6. GEOMETRY CALCULATOR
  if (slug === 'geometry-calculator') {
    let area = 0;
    let perimeter = 0;
    let volume = 0;

    if (shape === 'circle') {
      area = Math.PI * Math.pow(geoRadius, 2);
      perimeter = 2 * Math.PI * geoRadius;
    } else if (shape === 'rectangle') {
      area = geoWidth * geoHeight;
      perimeter = 2 * (geoWidth + geoHeight);
    } else if (shape === 'cylinder') {
      volume = Math.PI * Math.pow(geoRadius, 2) * geoHeight;
      area = 2 * Math.PI * geoRadius * geoHeight + 2 * Math.PI * Math.pow(geoRadius, 2);
    } else if (shape === 'sphere') {
      volume = (4 / 3) * Math.PI * Math.pow(geoRadius, 3);
      area = 4 * Math.PI * Math.pow(geoRadius, 2);
    }

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Select Geometric Shape</h4>
            <div className="grid grid-cols-2 gap-2">
              {(['circle', 'rectangle', 'cylinder', 'sphere'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setShape(s)}
                  className={`py-2 rounded-xl text-xs font-bold capitalize transition-colors ${
                    shape === s ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              {(shape === 'circle' || shape === 'cylinder' || shape === 'sphere') && (
                <div>
                  <label className="block text-xs font-semibold mb-1">Radius (r)</label>
                  <input
                    type="number"
                    value={geoRadius}
                    onChange={(e) => setGeoRadius(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                  />
                </div>
              )}
              {(shape === 'rectangle' || shape === 'cylinder') && (
                <div>
                  <label className="block text-xs font-semibold mb-1">{shape === 'rectangle' ? 'Height / Length (h)' : 'Cylinder Height (h)'}</label>
                  <input
                    type="number"
                    value={geoHeight}
                    onChange={(e) => setGeoHeight(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                  />
                </div>
              )}
              {shape === 'rectangle' && (
                <div>
                  <label className="block text-xs font-semibold mb-1">Width (w)</label>
                  <input
                    type="number"
                    value={geoWidth}
                    onChange={(e) => setGeoWidth(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-200">
                {shape === 'cylinder' || shape === 'sphere' ? 'Volume & Surface Area' : 'Area & Perimeter'}
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {volume > 0 && (
                  <div>
                    <span className="text-xs text-indigo-200">Volume</span>
                    <div className="text-3xl font-extrabold mt-1">{volume.toFixed(2)}</div>
                  </div>
                )}
                <div>
                  <span className="text-xs text-indigo-200">{volume > 0 ? 'Surface Area' : 'Area'}</span>
                  <div className="text-3xl font-extrabold mt-1">{area.toFixed(2)}</div>
                </div>
                {perimeter > 0 && (
                  <div>
                    <span className="text-xs text-indigo-200">Perimeter / Circumference</span>
                    <div className="text-3xl font-extrabold mt-1">{perimeter.toFixed(2)}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 7. EXPONENT & SQUARE ROOT DEFAULT
  const powerResult = Math.pow(expBase, expPower);
  const sqrtResult = Math.sqrt(sqrtInput);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Exponent / Power Calculator (xʸ)</h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Base (x)</label>
              <input
                type="number"
                value={expBase}
                onChange={(e) => setExpBase(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Exponent (y)</label>
              <input
                type="number"
                value={expPower}
                onChange={(e) => setExpPower(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
              />
            </div>
          </div>
          <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl border border-indigo-200 dark:border-indigo-800 flex justify-between items-center">
            <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">{expBase}^{expPower} =</span>
            <span className="text-2xl font-extrabold text-indigo-950 dark:text-white">{formatNumber(powerResult, 4)}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Square Root Calculator (√x)</h4>
          <div>
            <label className="block text-xs font-semibold mb-1">Number</label>
            <input
              type="number"
              value={sqrtInput}
              onChange={(e) => setSqrtInput(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
            />
          </div>
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800 flex justify-between items-center">
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">√{sqrtInput} =</span>
            <span className="text-2xl font-extrabold text-emerald-950 dark:text-white">{formatNumber(sqrtResult, 6)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
