import React, { useState } from 'react';
import {
  convertLength,
  convertWeight,
  convertTemperature,
  convertArea,
  convertVolume,
  convertSpeed,
  convertTime,
  convertDataStorage,
  CURRENCY_RATES,
  formatNumber,
} from '../../../utils/calculatorLogic';
import { ArrowRightLeft, Copy, Check, Sparkles, Zap, ArrowRight } from 'lucide-react';

interface UniversalConversionCalculatorProps {
  slug: string;
  onSaveCalculation: (summary: string, inputs: any, results: any) => void;
}

export const UniversalConversionCalculator: React.FC<UniversalConversionCalculatorProps> = ({
  slug,
  onSaveCalculation,
}) => {
  const [copied, setCopied] = useState(false);

  // Common conversion states
  const [inputValue, setInputValue] = useState<number>(100);

  // Currency
  const [currAmount, setCurrAmount] = useState<number>(100);
  const [fromCurr, setFromCurr] = useState<string>('USD');
  const [toCurr, setToCurr] = useState<string>('EUR');

  // Length
  const [fromLength, setFromLength] = useState<string>('mi');
  const [toLength, setToLength] = useState<string>('km');

  // Weight
  const [fromWeight, setFromWeight] = useState<string>('lb');
  const [toWeight, setToWeight] = useState<string>('kg');

  // Temp
  const [fromTemp, setFromTemp] = useState<'C' | 'F' | 'K'>('F');
  const [toTemp, setToTemp] = useState<'C' | 'F' | 'K'>('C');

  // Area
  const [fromArea, setFromArea] = useState<string>('sq_ft');
  const [toArea, setToArea] = useState<string>('sq_m');

  // Volume
  const [fromVol, setFromVol] = useState<string>('gal');
  const [toVol, setToVol] = useState<string>('l');

  // Speed
  const [fromSpeed, setFromSpeed] = useState<string>('mph');
  const [toSpeed, setToSpeed] = useState<string>('kmh');

  // Time
  const [fromTime, setFromTime] = useState<string>('hrs');
  const [toTime, setToTime] = useState<string>('mins');

  // Data
  const [fromData, setFromData] = useState<string>('gb');
  const [toData, setToData] = useState<string>('mb');

  const copyResult = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 1. CURRENCY CONVERTER
  if (slug === 'currency-converter') {
    const fromRate = CURRENCY_RATES[fromCurr] || 1;
    const toRate = CURRENCY_RATES[toCurr] || 1;
    const inUsd = currAmount / fromRate;
    const convertedCurr = inUsd * toRate;
    const singleRate = (1 / fromRate) * toRate;

    const currencies = [
      { code: 'USD', name: 'US Dollar', symbol: '$' },
      { code: 'EUR', name: 'Euro', symbol: '€' },
      { code: 'GBP', name: 'British Pound', symbol: '£' },
      { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$' },
      { code: 'AUD', name: 'Australian Dollar', symbol: 'AU$' },
      { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
      { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
      { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
      { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
      { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
    ];

    const swapCurrencies = () => {
      const temp = fromCurr;
      setFromCurr(toCurr);
      setToCurr(temp);
    };

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Currency Conversion Engine</h4>

            <div>
              <label className="block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-300">Amount</label>
              <input
                type="number"
                value={currAmount}
                onChange={(e) => setCurrAmount(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-lg font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-9 gap-2 items-center">
              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold mb-1 text-slate-500">From Currency</label>
                <select
                  value={fromCurr}
                  onChange={(e) => setFromCurr(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  {currencies.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} - {c.name} ({c.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-1 flex justify-center pt-5">
                <button
                  onClick={swapCurrencies}
                  className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-emerald-500 hover:text-white text-slate-600 dark:text-slate-300 transition-colors shadow-2xs"
                  title="Swap currencies"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold mb-1 text-slate-500">To Currency</label>
                <select
                  value={toCurr}
                  onChange={(e) => setToCurr(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  {currencies.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} - {c.name} ({c.symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg relative">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-200">Converted Amount</div>
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 flex items-baseline gap-2">
                <span>{formatNumber(convertedCurr, 2)}</span>
                <span className="text-xl font-semibold text-amber-200">{toCurr}</span>
              </div>
              <div className="mt-3 text-xs text-amber-100/90 font-medium">
                1 {fromCurr} = {singleRate.toFixed(4)} {toCurr}
              </div>

              <div className="pt-4 mt-4 border-t border-white/20 flex items-center justify-between text-xs">
                <span>Live reference conversion matrix</span>
                <button
                  onClick={() => copyResult(`${currAmount} ${fromCurr} = ${convertedCurr.toFixed(2)} ${toCurr}`)}
                  className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-white font-semibold flex items-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Quick conversion matrix table */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Popular Cross Rates for 100 {fromCurr}</span>
              <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                {['USD', 'EUR', 'GBP', 'CAD', 'JPY', 'INR'].filter((c) => c !== fromCurr).slice(0, 4).map((c) => {
                  const targetRate = CURRENCY_RATES[c] || 1;
                  const res = (100 / fromRate) * targetRate;
                  return (
                    <div key={c} className="p-2 bg-slate-50 dark:bg-slate-900 rounded-lg flex justify-between">
                      <span className="text-slate-500">{c}:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{formatNumber(res, 2)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. LENGTH CONVERTER
  if (slug === 'length-converter') {
    const lengthUnits = [
      { id: 'km', name: 'Kilometers (km)' },
      { id: 'm', name: 'Meters (m)' },
      { id: 'cm', name: 'Centimeters (cm)' },
      { id: 'mm', name: 'Millimeters (mm)' },
      { id: 'mi', name: 'Miles (mi)' },
      { id: 'yd', name: 'Yards (yd)' },
      { id: 'ft', name: 'Feet (ft)' },
      { id: 'in', name: 'Inches (in)' },
      { id: 'nmi', name: 'Nautical Miles' },
    ];

    const result = convertLength(inputValue, fromLength, toLength);

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Length & Distance Parameters</h4>
            <div>
              <label className="block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-300">Value to Convert</label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-lg font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500">From Unit</label>
                <select
                  value={fromLength}
                  onChange={(e) => setFromLength(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  {lengthUnits.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500">To Unit</label>
                <select
                  value={toLength}
                  onChange={(e) => setToLength(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  {lengthUnits.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-200">Converted Distance</div>
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 flex items-baseline gap-2">
                <span>{formatNumber(result, 6)}</span>
                <span className="text-lg font-semibold text-amber-200">{toLength}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20 flex justify-between items-center text-xs">
                <span>{inputValue} {fromLength} = {formatNumber(result, 4)} {toLength}</span>
                <button
                  onClick={() => copyResult(`${inputValue} ${fromLength} = ${result} ${toLength}`)}
                  className="px-2.5 py-1 bg-white/20 hover:bg-white/30 rounded text-white font-semibold"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. WEIGHT CONVERTER
  if (slug === 'weight-converter') {
    const weightUnits = [
      { id: 'kg', name: 'Kilograms (kg)' },
      { id: 'g', name: 'Grams (g)' },
      { id: 'mg', name: 'Milligrams (mg)' },
      { id: 'lb', name: 'Pounds (lbs)' },
      { id: 'oz', name: 'Ounces (oz)' },
      { id: 'st', name: 'Stone (st)' },
      { id: 'ton', name: 'Metric Ton (t)' },
    ];

    const result = convertWeight(inputValue, fromWeight, toWeight);

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Weight & Mass Parameters</h4>
            <div>
              <label className="block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-300">Weight Value</label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-lg font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500">From Unit</label>
                <select
                  value={fromWeight}
                  onChange={(e) => setFromWeight(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  {weightUnits.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500">To Unit</label>
                <select
                  value={toWeight}
                  onChange={(e) => setToWeight(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  {weightUnits.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-200">Converted Weight</div>
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 flex items-baseline gap-2">
                <span>{formatNumber(result, 4)}</span>
                <span className="text-lg font-semibold text-amber-200">{toWeight}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. TEMPERATURE CONVERTER
  if (slug === 'temperature-converter') {
    const result = convertTemperature(inputValue, fromTemp, toTemp);

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Temperature Parameters</h4>
            <div>
              <label className="block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-300">Temperature Degree</label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-lg font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500">From Scale</label>
                <select
                  value={fromTemp}
                  onChange={(e) => setFromTemp(e.target.value as any)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  <option value="F">Fahrenheit (°F)</option>
                  <option value="C">Celsius (°C)</option>
                  <option value="K">Kelvin (K)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1 text-slate-500">To Scale</label>
                <select
                  value={toTemp}
                  onChange={(e) => setToTemp(e.target.value as any)}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                >
                  <option value="C">Celsius (°C)</option>
                  <option value="F">Fahrenheit (°F)</option>
                  <option value="K">Kelvin (K)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-200">Resulting Temperature</div>
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 flex items-baseline gap-2">
                <span>{result.toFixed(2)}</span>
                <span className="text-lg font-semibold text-amber-200">°{toTemp}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. AREA / VOLUME / SPEED / TIME / DATA DEFAULT
  let generalResult = 0;
  let fromLabel = '';
  let toLabel = '';

  if (slug === 'area-converter') {
    generalResult = convertArea(inputValue, fromArea, toArea);
    fromLabel = fromArea;
    toLabel = toArea;
  } else if (slug === 'volume-converter') {
    generalResult = convertVolume(inputValue, fromVol, toVol);
    fromLabel = fromVol;
    toLabel = toVol;
  } else if (slug === 'speed-converter') {
    generalResult = convertSpeed(inputValue, fromSpeed, toSpeed);
    fromLabel = fromSpeed;
    toLabel = toSpeed;
  } else if (slug === 'time-converter') {
    generalResult = convertTime(inputValue, fromTime, toTime);
    fromLabel = fromTime;
    toLabel = toTime;
  } else {
    generalResult = convertDataStorage(inputValue, fromData, toData);
    fromLabel = fromData;
    toLabel = toData;
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Unit Transformer</h4>
          <div>
            <label className="block text-xs font-semibold mb-1 text-slate-600 dark:text-slate-300">Quantity</label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-lg font-bold"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-200">Conversion Output</div>
            <div className="text-3xl font-extrabold tracking-tight mt-2 flex items-baseline gap-2">
              <span>{formatNumber(generalResult, 4)}</span>
              <span className="text-lg font-semibold text-amber-200">{toLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
