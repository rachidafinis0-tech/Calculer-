import React, { useState } from 'react';
import { calculateBMI, formatNumber } from '../../../utils/calculatorLogic';
import { UnitSystem } from '../../../types';
import { Bookmark, CheckCircle2, HeartPulse, Info, Scale, Activity } from 'lucide-react';

interface BmiCalculatorProps {
  unitSystem: UnitSystem;
  onSaveCalculation: (summary: string, inputs: any, results: any) => void;
}

export const BmiCalculator: React.FC<BmiCalculatorProps> = ({
  unitSystem,
  onSaveCalculation,
}) => {
  const [activeUnit, setActiveUnit] = useState<UnitSystem>(unitSystem);
  const [feet, setFeet] = useState<number>(5);
  const [inches, setInches] = useState<number>(9);
  const [heightCm, setHeightCm] = useState<number>(175);
  const [weightLbs, setWeightLbs] = useState<number>(160);
  const [weightKg, setWeightKg] = useState<number>(72.5);
  const [savedFeedback, setSavedFeedback] = useState<boolean>(false);

  // Compute standard cm and kg
  const effectiveHeightCm = activeUnit === 'imperial' ? (feet * 12 + inches) * 2.54 : heightCm;
  const effectiveWeightKg = activeUnit === 'imperial' ? weightLbs * 0.453592 : weightKg;

  const result = calculateBMI(effectiveWeightKg, effectiveHeightCm);

  // Calculate pointer position on BMI gauge (scale from 15 to 40)
  const gaugePercent = Math.min(100, Math.max(0, ((result.bmi - 15) / (40 - 15)) * 100));

  const handleSave = () => {
    onSaveCalculation(
      `BMI ${result.bmi} (${result.category}) for ${activeUnit === 'imperial' ? `${feet}'${inches}" / ${weightLbs} lbs` : `${heightCm} cm / ${weightKg} kg`}`,
      { height: effectiveHeightCm, weight: effectiveWeightKg, unit: activeUnit },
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
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            WHO & CDC Standard Body Mass Index Engine
          </span>
        </div>
        <div className="flex items-center gap-2">
          {/* Unit Toggle */}
          <div className="flex bg-slate-200 dark:bg-slate-700 p-0.5 rounded-lg text-xs">
            <button
              onClick={() => setActiveUnit('imperial')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                activeUnit === 'imperial' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500'
              }`}
            >
              US / Imperial (ft, lbs)
            </button>
            <button
              onClick={() => setActiveUnit('metric')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                activeUnit === 'metric' ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500'
              }`}
            >
              Metric (cm, kg)
            </button>
          </div>

          <button
            onClick={handleSave}
            className="px-3 py-1.5 bg-white dark:bg-slate-700 hover:bg-rose-50 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            {savedFeedback ? <CheckCircle2 className="w-3.5 h-3.5 text-rose-500" /> : <Bookmark className="w-3.5 h-3.5 text-rose-500" />}
            {savedFeedback ? 'Saved!' : 'Save Result'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Inputs */}
        <div className="lg:col-span-5 space-y-4 bg-white dark:bg-slate-800/90 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-xs">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
            Body Measurements
          </h3>

          {/* Height Input */}
          {activeUnit === 'imperial' ? (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Height (Feet & Inches)
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="8"
                    value={feet}
                    onChange={(e) => setFeet(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden focus:border-rose-500"
                  />
                  <span className="absolute right-3 top-2.5 text-slate-400 text-xs">ft</span>
                </div>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max="11"
                    value={inches}
                    onChange={(e) => setInches(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden focus:border-rose-500"
                  />
                  <span className="absolute right-3 top-2.5 text-slate-400 text-xs">in</span>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <label htmlFor="height-cm" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Height (Centimeters)
              </label>
              <div className="relative">
                <input
                  id="height-cm"
                  type="number"
                  min="50"
                  max="250"
                  value={heightCm}
                  onChange={(e) => setHeightCm(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden focus:border-rose-500"
                />
                <span className="absolute right-3 top-2.5 text-slate-400 text-xs">cm</span>
              </div>
            </div>
          )}

          {/* Weight Input */}
          {activeUnit === 'imperial' ? (
            <div>
              <label htmlFor="weight-lbs" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Weight (Pounds)
              </label>
              <div className="relative">
                <input
                  id="weight-lbs"
                  type="number"
                  min="30"
                  max="700"
                  value={weightLbs}
                  onChange={(e) => setWeightLbs(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden focus:border-rose-500"
                />
                <span className="absolute right-3 top-2.5 text-slate-400 text-xs">lbs</span>
              </div>
              <input
                type="range"
                min="80"
                max="350"
                value={weightLbs}
                onChange={(e) => setWeightLbs(parseFloat(e.target.value))}
                className="w-full mt-2 accent-rose-600"
              />
            </div>
          ) : (
            <div>
              <label htmlFor="weight-kg" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Weight (Kilograms)
              </label>
              <div className="relative">
                <input
                  id="weight-kg"
                  type="number"
                  min="20"
                  max="300"
                  value={weightKg}
                  onChange={(e) => setWeightKg(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold focus:outline-hidden focus:border-rose-500"
                />
                <span className="absolute right-3 top-2.5 text-slate-400 text-xs">kg</span>
              </div>
              <input
                type="range"
                min="35"
                max="160"
                value={weightKg}
                onChange={(e) => setWeightKg(parseFloat(e.target.value))}
                className="w-full mt-2 accent-rose-600"
              />
            </div>
          )}
        </div>

        {/* Results & Visual Gauge Card */}
        <div className="lg:col-span-7 space-y-5">
          {/* Main Hero Card */}
          <div className="bg-gradient-to-br from-rose-600 via-pink-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-200">
              Your Body Mass Index (BMI)
            </div>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                {result.bmi}
              </span>
              <span className="text-base font-semibold px-3 py-1 bg-white/20 backdrop-blur-xs rounded-full">
                {result.category}
              </span>
            </div>

            {/* Visual Gauge Bar */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="flex justify-between text-[10px] text-rose-200 font-bold mb-1.5">
                <span>18.5 (Under)</span>
                <span>25.0 (Normal)</span>
                <span>30.0 (Over)</span>
                <span>35.0 (Obese)</span>
              </div>
              <div className="relative h-4 rounded-full bg-gradient-to-r from-blue-400 via-emerald-400 via-amber-400 to-rose-500 overflow-hidden shadow-inner">
                {/* Pointer indicator */}
                <div
                  className="absolute top-0 bottom-0 w-2.5 bg-white border-2 border-slate-900 rounded-full shadow-md -translate-x-1/2 transition-all duration-300"
                  style={{ left: `${gaugePercent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-white/10 text-xs">
              <div>
                <div className="text-rose-200">Healthy Weight Range</div>
                <div className="font-bold text-sm mt-0.5">
                  {activeUnit === 'imperial'
                    ? `${(result.minHealthyWeight * 2.20462).toFixed(1)} - ${(result.maxHealthyWeight * 2.20462).toFixed(1)} lbs`
                    : `${result.minHealthyWeight} - ${result.maxHealthyWeight} kg`}
                </div>
              </div>
              <div>
                <div className="text-rose-200">BMI Prime Ratio</div>
                <div className="font-bold text-sm mt-0.5">
                  {result.prime} <span className="font-normal text-rose-200">(&lt; 1.0 is healthy)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reference Classifications Table */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-5 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              WHO BMI Classification Guide
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
                <div className="font-bold text-blue-700 dark:text-blue-300">Underweight</div>
                <div className="text-[11px] text-slate-500">&lt; 18.5</div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                <div className="font-bold text-emerald-700 dark:text-emerald-300">Normal Weight</div>
                <div className="text-[11px] text-slate-500">18.5 – 24.9</div>
              </div>
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900">
                <div className="font-bold text-amber-700 dark:text-amber-300">Overweight</div>
                <div className="text-[11px] text-slate-500">25.0 – 29.9</div>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
                <div className="font-bold text-rose-700 dark:text-rose-300">Obese (Class I-III)</div>
                <div className="text-[11px] text-slate-500">&ge; 30.0</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
