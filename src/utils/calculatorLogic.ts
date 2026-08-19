// Universal Math and Financial Computation Engines

export function formatCurrency(amount: number, symbol: string = '$'): string {
  if (isNaN(amount) || !isFinite(amount)) return `${symbol}0.00`;
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatNumber(val: number, decimals: number = 2): string {
  if (isNaN(val) || !isFinite(val)) return '0';
  return val.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: decimals });
}

// ----------------------------------------------------
// 1. FINANCIAL ENGINES
// ----------------------------------------------------

export interface MortgageResult {
  monthlyPrincipalInterest: number;
  monthlyPropertyTax: number;
  monthlyHomeInsurance: number;
  monthlyPMI: number;
  monthlyHOA: number;
  totalMonthlyPayment: number;
  totalLoanAmount: number;
  totalInterestPaid: number;
  totalPaymentOverTerm: number;
  payoffDate: string;
  yearlySchedule: {
    year: number;
    balance: number;
    interestPaid: number;
    principalPaid: number;
    totalInterestPaidSoFar: number;
  }[];
}

export function calculateMortgage(params: {
  homePrice: number;
  downPayment: number; // in dollars
  loanTermYears: number;
  annualInterestRate: number; // e.g. 6.5 for 6.5%
  annualPropertyTaxRate: number; // e.g. 1.2%
  annualHomeInsurance: number; // in dollars
  monthlyHOA: number;
  annualPMIRate?: number; // e.g. 0.8% if down < 20%
}): MortgageResult {
  const {
    homePrice,
    downPayment,
    loanTermYears,
    annualInterestRate,
    annualPropertyTaxRate,
    annualHomeInsurance,
    monthlyHOA,
    annualPMIRate = 0.75,
  } = params;

  const loanAmount = Math.max(0, homePrice - downPayment);
  const monthlyRate = annualInterestRate / 100 / 12;
  const totalMonths = loanTermYears * 12;

  let monthlyPI = 0;
  if (monthlyRate === 0) {
    monthlyPI = totalMonths > 0 ? loanAmount / totalMonths : 0;
  } else {
    monthlyPI =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1);
  }

  const monthlyPropertyTax = (homePrice * (annualPropertyTaxRate / 100)) / 12;
  const monthlyHomeInsurance = annualHomeInsurance / 12;

  const ltv = homePrice > 0 ? (loanAmount / homePrice) * 100 : 0;
  const monthlyPMI = ltv > 80 ? (loanAmount * (annualPMIRate / 100)) / 12 : 0;

  const totalMonthlyPayment = monthlyPI + monthlyPropertyTax + monthlyHomeInsurance + monthlyPMI + monthlyHOA;
  const totalInterestPaid = monthlyPI * totalMonths - loanAmount;
  const totalPaymentOverTerm = totalMonthlyPayment * totalMonths;

  // Generate amortization table
  let currentBalance = loanAmount;
  let cumInterest = 0;
  const yearlySchedule: MortgageResult['yearlySchedule'] = [];

  for (let y = 1; y <= loanTermYears; y++) {
    let yearInterest = 0;
    let yearPrincipal = 0;

    for (let m = 1; m <= 12; m++) {
      if (currentBalance <= 0) break;
      const interestPayment = currentBalance * monthlyRate;
      const principalPayment = Math.min(currentBalance, monthlyPI - interestPayment);
      yearInterest += interestPayment;
      yearPrincipal += principalPayment;
      currentBalance = Math.max(0, currentBalance - principalPayment);
    }

    cumInterest += yearInterest;
    yearlySchedule.push({
      year: y,
      balance: Math.round(currentBalance),
      interestPaid: Math.round(yearInterest),
      principalPaid: Math.round(yearPrincipal),
      totalInterestPaidSoFar: Math.round(cumInterest),
    });
  }

  const currentYear = new Date().getFullYear();
  const payoffYear = currentYear + loanTermYears;
  const payoffDate = `December ${payoffYear}`;

  return {
    monthlyPrincipalInterest: monthlyPI,
    monthlyPropertyTax,
    monthlyHomeInsurance,
    monthlyPMI,
    monthlyHOA,
    totalMonthlyPayment,
    totalLoanAmount: loanAmount,
    totalInterestPaid,
    totalPaymentOverTerm,
    payoffDate,
    yearlySchedule,
  };
}

export function calculateStandardLoan(loanAmount: number, annualRate: number, termMonths: number) {
  const monthlyRate = annualRate / 100 / 12;
  let monthlyPayment = 0;
  if (monthlyRate === 0) {
    monthlyPayment = termMonths > 0 ? loanAmount / termMonths : 0;
  } else {
    monthlyPayment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
      (Math.pow(1 + monthlyRate, termMonths) - 1);
  }
  const totalPayment = monthlyPayment * termMonths;
  const totalInterest = totalPayment - loanAmount;

  return {
    monthlyPayment,
    totalPayment,
    totalInterest,
    loanAmount,
  };
}

export function calculateCompoundInterest(
  principal: number,
  monthlyDeposit: number,
  annualRate: number,
  years: number,
  compoundFrequency: number = 12 // 12 = monthly, 1 = annually, 4 = quarterly
) {
  const r = annualRate / 100;
  const n = compoundFrequency;
  const growthSchedule: {
    year: number;
    balance: number;
    totalDeposits: number;
    totalInterest: number;
  }[] = [];

  let currentTotal = principal;
  let totalDeposited = principal;

  for (let year = 1; year <= years; year++) {
    for (let month = 1; month <= 12; month++) {
      currentTotal += monthlyDeposit;
      totalDeposited += monthlyDeposit;
      // Monthly interest compounding approximation
      currentTotal += currentTotal * (r / 12);
    }

    growthSchedule.push({
      year,
      balance: Math.round(currentTotal),
      totalDeposits: Math.round(totalDeposited),
      totalInterest: Math.round(currentTotal - totalDeposited),
    });
  }

  return {
    futureValue: currentTotal,
    totalDeposited,
    totalInterestEarned: currentTotal - totalDeposited,
    growthSchedule,
  };
}

export function calculateRetirement(params: {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  annualIncome: number;
  savingsRatePercent: number; // e.g. 15%
  expectedReturnPercent: number; // e.g. 7%
  desiredRetirementIncomePercent: number; // e.g. 80%
}) {
  const {
    currentAge,
    retirementAge,
    currentSavings,
    annualIncome,
    savingsRatePercent,
    expectedReturnPercent,
    desiredRetirementIncomePercent,
  } = params;

  const yearsToRetire = Math.max(1, retirementAge - currentAge);
  const annualSavings = annualIncome * (savingsRatePercent / 100);
  const r = expectedReturnPercent / 100;

  let projectedNestEgg = currentSavings;
  const schedule: { age: number; balance: number; annualContribution: number }[] = [];

  for (let yr = 1; yr <= yearsToRetire; yr++) {
    projectedNestEgg = (projectedNestEgg + annualSavings) * (1 + r);
    schedule.push({
      age: currentAge + yr,
      balance: Math.round(projectedNestEgg),
      annualContribution: Math.round(annualSavings),
    });
  }

  const desiredAnnualIncome = annualIncome * (desiredRetirementIncomePercent / 100);
  // Safe withdrawal rate (4% rule)
  const safeAnnualWithdrawal = projectedNestEgg * 0.04;
  const monthlyRetirementIncome = safeAnnualWithdrawal / 12;
  const targetNestEggNeeded = desiredAnnualIncome * 25;
  const onTrack = safeAnnualWithdrawal >= desiredAnnualIncome;

  return {
    projectedNestEgg,
    safeAnnualWithdrawal,
    monthlyRetirementIncome,
    targetNestEggNeeded,
    desiredAnnualIncome,
    onTrack,
    schedule,
  };
}

// ----------------------------------------------------
// 2. HEALTH & FITNESS ENGINES
// ----------------------------------------------------

export function calculateBMI(weightKg: number, heightCm: number) {
  if (heightCm <= 0 || weightKg <= 0) {
    return { bmi: 0, category: 'Unknown', healthyRange: '18.5 - 24.9', prime: 0, color: 'text-slate-500' };
  }
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const prime = bmi / 25;

  let category = 'Normal weight';
  let color = 'text-emerald-500';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'text-amber-500';
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'Normal weight';
    color = 'text-emerald-500';
  } else if (bmi >= 25 && bmi < 30) {
    category = 'Overweight';
    color = 'text-amber-500';
  } else if (bmi >= 30 && bmi < 35) {
    category = 'Obese Class I (Moderate)';
    color = 'text-orange-500';
  } else if (bmi >= 35 && bmi < 40) {
    category = 'Obese Class II (Severe)';
    color = 'text-rose-500';
  } else {
    category = 'Obese Class III (Very Severe)';
    color = 'text-red-600';
  }

  const minHealthyWeight = 18.5 * (heightM * heightM);
  const maxHealthyWeight = 24.9 * (heightM * heightM);

  return {
    bmi: Number(bmi.toFixed(1)),
    category,
    color,
    prime: Number(prime.toFixed(2)),
    minHealthyWeight: Number(minHealthyWeight.toFixed(1)),
    maxHealthyWeight: Number(maxHealthyWeight.toFixed(1)),
  };
}

export function calculateBodyFatNavy(params: {
  gender: 'male' | 'female';
  waistCm: number;
  neckCm: number;
  hipCm?: number; // required for females
  heightCm: number;
  weightKg: number;
}) {
  const { gender, waistCm, neckCm, hipCm = 90, heightCm, weightKg } = params;
  let bodyFat = 0;

  if (gender === 'male') {
    bodyFat =
      495 /
        (1.0324 - 0.19077 * Math.log10(Math.max(1, waistCm - neckCm)) + 0.15456 * Math.log10(heightCm)) -
      450;
  } else {
    bodyFat =
      495 /
        (1.29579 -
          0.35004 * Math.log10(Math.max(1, waistCm + hipCm - neckCm)) +
          0.221 * Math.log10(heightCm)) -
      450;
  }

  bodyFat = Math.max(2, Math.min(60, bodyFat));
  const fatMassKg = (weightKg * bodyFat) / 100;
  const leanMassKg = weightKg - fatMassKg;

  let category = 'Fitness';
  if (gender === 'male') {
    if (bodyFat < 6) category = 'Essential Fat';
    else if (bodyFat <= 13) category = 'Athletes';
    else if (bodyFat <= 17) category = 'Fitness';
    else if (bodyFat <= 24) category = 'Acceptable';
    else category = 'Obese';
  } else {
    if (bodyFat < 14) category = 'Essential Fat';
    else if (bodyFat <= 20) category = 'Athletes';
    else if (bodyFat <= 24) category = 'Fitness';
    else if (bodyFat <= 31) category = 'Acceptable';
    else category = 'Obese';
  }

  return {
    bodyFat: Number(bodyFat.toFixed(1)),
    fatMassKg: Number(fatMassKg.toFixed(1)),
    leanMassKg: Number(leanMassKg.toFixed(1)),
    category,
  };
}

export function calculateCalories(params: {
  gender: 'male' | 'female';
  age: number;
  weightKg: number;
  heightCm: number;
  activityMultiplier: number; // 1.2 (sedentary) to 1.9 (extremely active)
}) {
  const { gender, age, weightKg, heightCm, activityMultiplier } = params;

  // Mifflin-St Jeor Equation
  let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
  if (gender === 'male') {
    bmr += 5;
  } else {
    bmr -= 161;
  }

  const tdee = bmr * activityMultiplier;

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    mildLoss: Math.round(tdee - 250), // 0.5 lb / wk
    weightLoss: Math.round(tdee - 500), // 1 lb / wk
    extremeLoss: Math.round(tdee - 1000), // 2 lb / wk
    mildGain: Math.round(tdee + 250),
    weightGain: Math.round(tdee + 500),
  };
}

export function calculateIdealWeight(heightCm: number, gender: 'male' | 'female') {
  const heightInches = heightCm / 2.54;
  const inchesOver5Ft = Math.max(0, heightInches - 60);

  // Devine formula
  const devine = gender === 'male' ? 50 + 2.3 * inchesOver5Ft : 45.5 + 2.3 * inchesOver5Ft;
  // Robinson formula
  const robinson = gender === 'male' ? 52 + 1.9 * inchesOver5Ft : 49 + 1.7 * inchesOver5Ft;
  // Miller formula
  const miller = gender === 'male' ? 56.2 + 1.41 * inchesOver5Ft : 53.1 + 1.36 * inchesOver5Ft;
  // Hamwi formula
  const hamwi = gender === 'male' ? 48 + 2.7 * inchesOver5Ft : 45.5 + 2.2 * inchesOver5Ft;

  const averageKg = (devine + robinson + miller + hamwi) / 4;

  return {
    devine: Number(devine.toFixed(1)),
    robinson: Number(robinson.toFixed(1)),
    miller: Number(miller.toFixed(1)),
    hamwi: Number(hamwi.toFixed(1)),
    averageKg: Number(averageKg.toFixed(1)),
    averageLbs: Number((averageKg * 2.20462).toFixed(1)),
  };
}

export function calculatePregnancy(lastPeriodDate: string, cycleLengthDays: number = 28) {
  const lmp = new Date(lastPeriodDate);
  if (isNaN(lmp.getTime())) {
    return null;
  }

  // Due date = LMP + 280 days + (cycleLength - 28)
  const diffCycle = cycleLengthDays - 28;
  const edd = new Date(lmp.getTime() + (280 + diffCycle) * 24 * 60 * 60 * 1000);

  const now = new Date();
  const diffDays = Math.floor((now.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24));
  const weeks = Math.max(0, Math.floor(diffDays / 7));
  const days = Math.max(0, diffDays % 7);

  let trimester = 'First Trimester';
  if (weeks >= 28) {
    trimester = 'Third Trimester';
  } else if (weeks >= 14) {
    trimester = 'Second Trimester';
  }

  const daysRemaining = Math.max(0, Math.floor((edd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
  const progressPercent = Math.min(100, Math.max(0, Math.round((diffDays / 280) * 100)));

  return {
    dueDate: edd.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    currentWeek: weeks,
    currentDay: days,
    trimester,
    daysRemaining,
    progressPercent,
  };
}

// ----------------------------------------------------
// 3. MATH ENGINES
// ----------------------------------------------------

export function calculatePercentage(percent: number, total: number): number {
  return (percent / 100) * total;
}

export function calculatePercentageChange(oldValue: number, newValue: number) {
  if (oldValue === 0) {
    return {
      percentChange: 0,
      difference: newValue - oldValue,
      isIncrease: newValue > 0,
    };
  }
  const diff = newValue - oldValue;
  const percentChange = (diff / Math.abs(oldValue)) * 100;
  return {
    percentChange,
    difference: diff,
    isIncrease: diff > 0,
  };
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

export function calculateFractions(
  n1: number,
  d1: number,
  n2: number,
  d2: number,
  op: '+' | '-' | '*' | '/'
) {
  const safeD1 = d1 === 0 ? 1 : d1;
  const safeD2 = d2 === 0 ? 1 : d2;

  let resNumerator = 0;
  let resDenominator = 1;

  if (op === '+') {
    resNumerator = n1 * safeD2 + n2 * safeD1;
    resDenominator = safeD1 * safeD2;
  } else if (op === '-') {
    resNumerator = n1 * safeD2 - n2 * safeD1;
    resDenominator = safeD1 * safeD2;
  } else if (op === '*') {
    resNumerator = n1 * n2;
    resDenominator = safeD1 * safeD2;
  } else if (op === '/') {
    if (n2 === 0) {
      return { num: 0, den: 1, decimal: 0, mixed: '0' };
    }
    resNumerator = n1 * safeD2;
    resDenominator = safeD1 * n2;
  }

  if (resDenominator < 0) {
    resNumerator = -resNumerator;
    resDenominator = -resDenominator;
  }

  const common = gcd(resNumerator, resDenominator);
  const simNum = resNumerator / common;
  const simDen = resDenominator / common;

  const whole = Math.trunc(simNum / simDen);
  const remainder = Math.abs(simNum % simDen);

  let mixedStr = `${simNum}/${simDen}`;
  if (whole !== 0 && remainder !== 0) {
    mixedStr = `${whole} ${remainder}/${Math.abs(simDen)}`;
  } else if (remainder === 0) {
    mixedStr = `${whole}`;
  }

  return {
    num: simNum,
    den: simDen,
    decimal: simNum / simDen,
    mixed: mixedStr,
    simplified: `${simNum}/${simDen}`,
  };
}

export function calculateStatistics(numbers: number[]) {
  if (!numbers || numbers.length === 0) return null;
  const n = numbers.length;
  const sorted = [...numbers].sort((a, b) => a - b);
  const sum = numbers.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;

  // Median
  let median = 0;
  const mid = Math.floor(n / 2);
  if (n % 2 !== 0) {
    median = sorted[mid];
  } else {
    median = (sorted[mid - 1] + sorted[mid]) / 2;
  }

  // Mode
  const frequency: Record<number, number> = {};
  let maxFreq = 0;
  sorted.forEach((num) => {
    frequency[num] = (frequency[num] || 0) + 1;
    if (frequency[num] > maxFreq) maxFreq = frequency[num];
  });
  const modes = Object.keys(frequency)
    .filter((k) => frequency[Number(k)] === maxFreq && maxFreq > 1)
    .map(Number);

  // Variance & Standard Deviation
  const varianceSample = n > 1 ? numbers.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (n - 1) : 0;
  const stdDevSample = Math.sqrt(varianceSample);
  const variancePop = numbers.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / n;
  const stdDevPop = Math.sqrt(variancePop);

  const min = sorted[0];
  const max = sorted[n - 1];
  const range = max - min;

  return {
    count: n,
    sum,
    mean: Number(mean.toFixed(4)),
    median: Number(median.toFixed(4)),
    modes: modes.length ? modes : 'No unique mode',
    min,
    max,
    range,
    stdDevSample: Number(stdDevSample.toFixed(4)),
    varianceSample: Number(varianceSample.toFixed(4)),
    stdDevPop: Number(stdDevPop.toFixed(4)),
    variancePop: Number(variancePop.toFixed(4)),
  };
}

// ----------------------------------------------------
// 4. CONVERSION ENGINES
// ----------------------------------------------------

export const CURRENCY_RATES: Record<string, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.36,
  AUD: 1.52,
  JPY: 153.25,
  INR: 83.45,
  CHF: 0.90,
  CNY: 7.24,
  BRL: 5.15,
};

export const LENGTH_CONVERSIONS: Record<string, number> = {
  m: 1,
  km: 1000,
  cm: 0.01,
  mm: 0.001,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mi: 1609.344,
  nmi: 1852,
};

export function convertLength(value: number, fromUnit: string, toUnit: string): number {
  const meters = value * (LENGTH_CONVERSIONS[fromUnit] || 1);
  return meters / (LENGTH_CONVERSIONS[toUnit] || 1);
}

export const WEIGHT_CONVERSIONS: Record<string, number> = {
  kg: 1,
  g: 0.001,
  mg: 0.000001,
  lb: 0.45359237,
  oz: 0.0283495,
  st: 6.35029,
  ton: 1000,
  carat: 0.0002,
};

export function convertWeight(value: number, fromUnit: string, toUnit: string): number {
  const kg = value * (WEIGHT_CONVERSIONS[fromUnit] || 1);
  return kg / (WEIGHT_CONVERSIONS[toUnit] || 1);
}

export function convertTemperature(value: number, from: 'C' | 'F' | 'K' | 'R', to: 'C' | 'F' | 'K' | 'R'): number {
  let celsius = value;
  if (from === 'F') celsius = (value - 32) * (5 / 9);
  else if (from === 'K') celsius = value - 273.15;
  else if (from === 'R') celsius = (value - 491.67) * (5 / 9);

  if (to === 'C') return celsius;
  if (to === 'F') return celsius * (9 / 5) + 32;
  if (to === 'K') return celsius + 273.15;
  if (to === 'R') return (celsius + 273.15) * 1.8;
  return celsius;
}

export const AREA_CONVERSIONS: Record<string, number> = {
  sq_m: 1,
  sq_km: 1000000,
  sq_cm: 0.0001,
  sq_mm: 0.000001,
  sq_ft: 0.092903,
  sq_yd: 0.836127,
  sq_mi: 2589988.11,
  acre: 4046.86,
  hectare: 10000,
};

export function convertArea(value: number, from: string, to: string): number {
  const sqMeters = value * (AREA_CONVERSIONS[from] || 1);
  return sqMeters / (AREA_CONVERSIONS[to] || 1);
}

export const VOLUME_CONVERSIONS: Record<string, number> = {
  l: 1,
  ml: 0.001,
  cu_m: 1000,
  gal: 3.78541,
  qt: 0.946353,
  pt: 0.473176,
  cup: 0.236588,
  fl_oz: 0.0295735,
  cu_ft: 28.3168,
  cu_in: 0.0163871,
};

export function convertVolume(value: number, from: string, to: string): number {
  const liters = value * (VOLUME_CONVERSIONS[from] || 1);
  return liters / (VOLUME_CONVERSIONS[to] || 1);
}

export const SPEED_CONVERSIONS: Record<string, number> = {
  mps: 1,
  kmh: 0.277778,
  mph: 0.44704,
  knot: 0.514444,
  fps: 0.3048,
};

export function convertSpeed(value: number, from: string, to: string): number {
  const mps = value * (SPEED_CONVERSIONS[from] || 1);
  return mps / (SPEED_CONVERSIONS[to] || 1);
}

export const TIME_CONVERSIONS: Record<string, number> = {
  secs: 1,
  mins: 60,
  hrs: 3600,
  days: 86400,
  weeks: 604800,
  months: 2629746,
  years: 31556952,
};

export function convertTime(value: number, from: string, to: string): number {
  const seconds = value * (TIME_CONVERSIONS[from] || 1);
  return seconds / (TIME_CONVERSIONS[to] || 1);
}

export const DATA_CONVERSIONS: Record<string, number> = {
  b: 1,
  kb: 1024,
  mb: 1048576,
  gb: 1073741824,
  tb: 1099511627776,
  pb: 1125899906842624,
};

export function convertDataStorage(value: number, from: string, to: string): number {
  const bytes = value * (DATA_CONVERSIONS[from] || 1);
  return bytes / (DATA_CONVERSIONS[to] || 1);
}
