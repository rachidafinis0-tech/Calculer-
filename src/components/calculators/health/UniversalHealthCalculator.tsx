import React, { useState } from 'react';
import {
  calculateBodyFatNavy,
  calculateCalories,
  calculateIdealWeight,
  calculatePregnancy,
  formatNumber,
} from '../../../utils/calculatorLogic';
import { UnitSystem } from '../../../types';
import { Bookmark, CheckCircle2, Flame, Droplets, Heart, Sparkles, PieChart, Activity, Baby } from 'lucide-react';

interface UniversalHealthCalculatorProps {
  slug: string;
  unitSystem: UnitSystem;
  onSaveCalculation: (summary: string, inputs: any, results: any) => void;
}

export const UniversalHealthCalculator: React.FC<UniversalHealthCalculatorProps> = ({
  slug,
  unitSystem,
  onSaveCalculation,
}) => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(28);
  const [weightKg, setWeightKg] = useState<number>(75);
  const [heightCm, setHeightCm] = useState<number>(178);
  const [activity, setActivity] = useState<number>(1.375); // Light exercise
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Body fat circumferences
  const [waistCm, setWaistCm] = useState<number>(85);
  const [neckCm, setNeckCm] = useState<number>(38);
  const [hipCm, setHipCm] = useState<number>(95);

  // Pregnancy / Due date
  const [lmpDate, setLmpDate] = useState<string>('2026-06-01');
  const [cycleLength, setCycleLength] = useState<number>(28);

  // Heart rate
  const [restingHr, setRestingHr] = useState<number>(65);

  const notifySave = (summary: string, inputs: any, results: any) => {
    onSaveCalculation(summary, inputs, results);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  // 1. CALORIE & BMR CALCULATOR
  if (slug === 'calorie-calculator' || slug === 'bmr-calculator') {
    const calcs = calculateCalories({
      gender,
      age,
      weightKg,
      heightCm,
      activityMultiplier: activity,
    });

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Personal Attributes</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Biological Gender</label>
                <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
                  <button
                    onClick={() => setGender('male')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold ${gender === 'male' ? 'bg-white dark:bg-slate-800 shadow-2xs' : 'text-slate-500'}`}
                  >
                    Male
                  </button>
                  <button
                    onClick={() => setGender('female')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold ${gender === 'female' ? 'bg-white dark:bg-slate-800 shadow-2xs' : 'text-slate-500'}`}
                  >
                    Female
                  </button>
                </div>
              </div>
              <div>
                <label htmlFor="cal-age" className="block text-xs font-semibold mb-1">Age</label>
                <input
                  id="cal-age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cal-height" className="block text-xs font-semibold mb-1">Height (cm)</label>
                <input
                  id="cal-height"
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="cal-weight" className="block text-xs font-semibold mb-1">Weight (kg)</label>
                <input
                  id="cal-weight"
                  type="number"
                  value={weightKg}
                  onChange={(e) => setWeightKg(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <label htmlFor="cal-activity" className="block text-xs font-semibold mb-1">Activity Level</label>
              <select
                id="cal-activity"
                value={activity}
                onChange={(e) => setActivity(parseFloat(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
              >
                <option value={1.2}>Sedentary (Little or no exercise)</option>
                <option value={1.375}>Lightly active (1-3 days/week exercise)</option>
                <option value={1.55}>Moderately active (3-5 days/week exercise)</option>
                <option value={1.725}>Very active (6-7 days/week hard exercise)</option>
                <option value={1.9}>Extra active (Physical job + 2x daily training)</option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="bg-gradient-to-br from-rose-600 via-pink-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-200">
                Daily Maintenance Calories (TDEE)
              </div>
              <div className="text-4xl font-extrabold mt-1">
                {calcs.tdee.toLocaleString()} <span className="text-sm font-normal text-rose-200">kcal / day</span>
              </div>
              <div className="text-xs text-rose-200 mt-2">
                Basal Metabolic Rate (BMR): <span className="font-bold text-white">{calcs.bmr} kcal/day</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="text-slate-400 font-semibold">Mild Weight Loss</div>
                <div className="text-base font-bold text-emerald-600 mt-0.5">{calcs.mildLoss} kcal</div>
                <div className="text-[10px] text-slate-400">-0.5 lb / week</div>
              </div>
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="text-slate-400 font-semibold">Weight Loss</div>
                <div className="text-base font-bold text-amber-600 mt-0.5">{calcs.weightLoss} kcal</div>
                <div className="text-[10px] text-slate-400">-1.0 lb / week</div>
              </div>
              <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="text-slate-400 font-semibold">Muscle Building</div>
                <div className="text-base font-bold text-indigo-600 mt-0.5">{calcs.weightGain} kcal</div>
                <div className="text-[10px] text-slate-400">+1.0 lb / week</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. BODY FAT CALCULATOR (NAVY METHOD)
  if (slug === 'body-fat-calculator') {
    const bfResult = calculateBodyFatNavy({
      gender,
      waistCm,
      neckCm,
      hipCm: gender === 'female' ? hipCm : undefined,
      heightCm,
      weightKg,
    });

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">US Navy Body Measurements</h4>
            <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
              <button
                onClick={() => setGender('male')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold ${gender === 'male' ? 'bg-white dark:bg-slate-800 shadow-2xs' : 'text-slate-500'}`}
              >
                Male
              </button>
              <button
                onClick={() => setGender('female')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold ${gender === 'female' ? 'bg-white dark:bg-slate-800 shadow-2xs' : 'text-slate-500'}`}
              >
                Female
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="bf-waist" className="block text-xs font-semibold mb-1">Waist Circumference (cm)</label>
                <input
                  id="bf-waist"
                  type="number"
                  value={waistCm}
                  onChange={(e) => setWaistCm(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="bf-neck" className="block text-xs font-semibold mb-1">Neck Circumference (cm)</label>
                <input
                  id="bf-neck"
                  type="number"
                  value={neckCm}
                  onChange={(e) => setNeckCm(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            </div>

            {gender === 'female' && (
              <div>
                <label htmlFor="bf-hip" className="block text-xs font-semibold mb-1">Hip Circumference (cm)</label>
                <input
                  id="bf-hip"
                  type="number"
                  value={hipCm}
                  onChange={(e) => setHipCm(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-gradient-to-br from-rose-600 via-pink-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-200">
                Estimated Body Fat Percentage
              </div>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-4xl sm:text-5xl font-extrabold">{bfResult.bodyFat}%</span>
                <span className="text-sm font-semibold px-3 py-1 bg-white/20 rounded-full">{bfResult.category}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-white/10 text-xs">
                <div>
                  <div className="text-rose-200">Lean Body Mass</div>
                  <div className="font-bold text-sm mt-0.5">{bfResult.leanMassKg} kg</div>
                </div>
                <div>
                  <div className="text-rose-200">Fat Mass</div>
                  <div className="font-bold text-sm mt-0.5">{bfResult.fatMassKg} kg</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. PREGNANCY & DUE DATE CALCULATOR
  if (slug === 'pregnancy-calculator' || slug === 'due-date-calculator' || slug === 'ovulation-calculator') {
    const preg = calculatePregnancy(lmpDate, cycleLength);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Cycle Information</h4>
            <div>
              <label htmlFor="preg-lmp" className="block text-xs font-semibold mb-1">First Day of Last Menstrual Period (LMP)</label>
              <input
                id="preg-lmp"
                type="date"
                value={lmpDate}
                onChange={(e) => setLmpDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
            <div>
              <label htmlFor="preg-cycle-len" className="block text-xs font-semibold mb-1">Average Menstrual Cycle Length (Days)</label>
              <input
                id="preg-cycle-len"
                type="number"
                value={cycleLength}
                onChange={(e) => setCycleLength(parseInt(e.target.value) || 28)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {preg && (
              <div className="bg-gradient-to-br from-rose-600 via-pink-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
                <div className="text-xs font-bold uppercase tracking-wider text-rose-200">
                  Estimated Due Date (EDD)
                </div>
                <div className="text-3xl font-extrabold mt-1">{preg.dueDate}</div>

                <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <div className="text-rose-200">Gestational Age</div>
                    <div className="font-bold text-sm mt-0.5">{preg.currentWeek}w {preg.currentDay}d</div>
                  </div>
                  <div>
                    <div className="text-rose-200">Trimester</div>
                    <div className="font-bold text-sm mt-0.5">{preg.trimester}</div>
                  </div>
                  <div>
                    <div className="text-rose-200">Days Remaining</div>
                    <div className="font-bold text-sm mt-0.5">{preg.daysRemaining} days</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 4. WATER INTAKE CALCULATOR
  if (slug === 'water-intake-calculator') {
    const baseOunces = (weightKg * 2.20462) * 0.65;
    const baseLiters = baseOunces * 0.0295735;
    const glasses = Math.round(baseOunces / 8);

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Hydration Parameters</h4>
            <div>
              <label htmlFor="water-weight" className="block text-xs font-semibold mb-1">Body Weight (kg)</label>
              <input
                id="water-weight"
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-gradient-to-br from-blue-600 via-cyan-700 to-slate-900 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                Recommended Daily Water Intake
              </div>
              <div className="text-4xl font-extrabold mt-1">
                {baseLiters.toFixed(1)} <span className="text-sm font-normal text-blue-200">Liters ({Math.round(baseOunces)} fl oz)</span>
              </div>
              <div className="text-xs text-blue-200 mt-2 font-medium">
                Equivalent to approximately <span className="font-bold text-white">{glasses} glasses</span> (8 oz each) per day.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. HEART RATE ZONE CALCULATOR
  const maxHr = 220 - age;
  const hrr = maxHr - restingHr;
  const zones = [
    { name: 'Zone 1: Active Recovery (50-60%)', min: Math.round(restingHr + hrr * 0.5), max: Math.round(restingHr + hrr * 0.6) },
    { name: 'Zone 2: Aerobic Endurance (60-70%)', min: Math.round(restingHr + hrr * 0.6), max: Math.round(restingHr + hrr * 0.7) },
    { name: 'Zone 3: Tempo / Aerobic (70-80%)', min: Math.round(restingHr + hrr * 0.7), max: Math.round(restingHr + hrr * 0.8) },
    { name: 'Zone 4: Anaerobic Threshold (80-90%)', min: Math.round(restingHr + hrr * 0.8), max: Math.round(restingHr + hrr * 0.9) },
    { name: 'Zone 5: Maximum VO2 (90-100%)', min: Math.round(restingHr + hrr * 0.9), max: maxHr },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Heart Rate Baseline</h4>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="hr-age" className="block text-xs font-semibold mb-1">Age</label>
              <input
                id="hr-age"
                type="number"
                value={age}
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
            <div>
              <label htmlFor="hr-resting" className="block text-xs font-semibold mb-1">Resting Heart Rate (bpm)</label>
              <input
                id="hr-resting"
                type="number"
                value={restingHr}
                onChange={(e) => setRestingHr(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 text-white flex justify-between items-center">
            <span className="text-xs font-semibold text-slate-300">Estimated Max Heart Rate</span>
            <span className="text-xl font-bold text-rose-400">{maxHr} BPM</span>
          </div>

          <div className="space-y-2">
            {zones.map((z, idx) => (
              <div key={idx} className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{z.name}</span>
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{z.min} - {z.max} BPM</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
