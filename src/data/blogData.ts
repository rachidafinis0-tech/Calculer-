import { BlogPost } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'how-mortgage-calculations-work',
    slug: 'how-mortgage-calculations-work',
    title: 'How Mortgage Calculations Work: The Math Behind Your Monthly House Payment',
    excerpt: 'Demystifying the standard amortization formula, understanding PITI (Principal, Interest, Taxes, Insurance), and how an extra payment each year saves tens of thousands.',
    category: 'Finance',
    categorySlug: 'financial-calculators',
    readTime: '6 min read',
    date: 'August 14, 2026',
    author: {
      name: 'Julian Vance, CFA',
      role: 'Senior Financial Modeler',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    featuredImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=80',
    relatedCalculators: ['mortgage-calculator', 'amortization-calculator', 'loan-calculator'],
    tags: ['Mortgage', 'Amortization', 'Real Estate', 'Home Buying'],
    content: `
### Understanding the Fixed-Rate Mortgage Formula

When taking out a fixed-rate mortgage, the monthly payment consists of two primary components from the bank: **Principal** (the money borrowed) and **Interest** (the fee paid to the lender for borrowing that money).

The standard annuity formula used worldwide to determine your monthly principal & interest (P&I) payment is:

$$\\text{M} = \\text{P} \\times \\frac{i(1 + i)^n}{(1 + i)^n - 1}$$

Where:
* **M** = Total monthly principal & interest payment
* **P** = Total loan principal (Purchase price minus down payment)
* **i** = Monthly interest rate (Annual percentage rate / 12 months)
* **n** = Total number of monthly payments (Loan term in years × 12)

### What is PITI?

While the core loan covers principal and interest, your actual out-of-pocket housing payment almost always includes:
1. **Property Taxes:** Assessed by your county or municipality, typically 0.8% - 2.5% of home value annually.
2. **Homeowners Insurance:** Required by lenders to protect against fire, storm, and liability losses.
3. **PMI (Private Mortgage Insurance):** Charged if your down payment is below 20% of the purchase price.
4. **HOA Dues:** If living in a condominium or master-planned development.

### How Front-Loaded Interest Works

In the early years of a 30-year mortgage, the vast majority of your monthly payment goes toward interest rather than paying down the loan balance. As the principal balance gradually decreases, the interest charged each month shrinks, causing a larger portion of your fixed payment to pay down the remaining balance.

### Strategy: Making One Extra Payment Per Year
By paying 1/12th extra each month (amounting to 13 full payments every 12 months), a homeowner with a $350,000 mortgage at 6.5% interest will cut over **4.5 years** off their 30-year loan and save more than **$72,000 in interest charges**.
    `,
  },
  {
    id: 'how-to-calculate-bmi-healthy-weight',
    slug: 'how-to-calculate-bmi-healthy-weight',
    title: 'How to Calculate BMI & Understand Healthy Weight Metrics',
    excerpt: 'Learn the difference between Body Mass Index (BMI), Body Fat Percentage, and Waist-to-Height ratios for assessing metabolic health and longevity.',
    category: 'Health',
    categorySlug: 'health-calculators',
    readTime: '5 min read',
    date: 'August 10, 2026',
    author: {
      name: 'Dr. Elena Rostova, MD',
      role: 'Physician & Sports Nutritionist',
      avatar: 'https://images.unsplash.com/photo-1594824813506-44458f27663e?w=150&auto=format&fit=crop&q=80',
    },
    featuredImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=80',
    relatedCalculators: ['bmi-calculator', 'body-fat-calculator', 'ideal-weight-calculator'],
    tags: ['BMI', 'Health', 'Weight Loss', 'Fitness'],
    content: `
### What is Body Mass Index (BMI)?

Body Mass Index is a convenient screening tool developed by Belgian mathematician Adolphe Quetelet in the 1830s. It measures body weight relative to height and is widely used by the World Health Organization (WHO) and CDC.

### The Metric & Imperial Formulas
* **Metric Formula:** $\\text{BMI} = \\frac{\\text{Weight (kg)}}{\\text{Height (m)}^2}$
* **Imperial Formula:** $\\text{BMI} = 703 \\times \\frac{\\text{Weight (lbs)}}{\\text{Height (inches)}^2}$

### World Health Organization (WHO) Categories:
* **Underweight:** BMI < 18.5
* **Normal weight:** BMI 18.5 – 24.9
* **Overweight:** BMI 25.0 – 29.9
* **Obesity Class I:** BMI 30.0 – 34.9
* **Obesity Class II:** BMI 35.0 – 39.9
* **Obesity Class III:** BMI ≥ 40.0

### Limitations of BMI & Better Alternatives

While BMI is valuable for population-level epidemiology, it does not distinguish between muscle mass and fat tissue. For athletes and bodybuilders, BMI may indicate "overweight" or "obese" despite extremely low body fat levels.

For a comprehensive evaluation, combine your BMI score with:
1. **US Navy Body Fat Percentage:** Uses neck and waist circumferences.
2. **Waist-to-Hip / Waist-to-Height Ratio:** Visceral abdominal fat carries the highest cardiovascular risk.
    `,
  },
  {
    id: 'compound-interest-explained',
    slug: 'compound-interest-explained',
    title: 'Compound Interest Explained: The Mathematical Engine of Long-Term Wealth',
    excerpt: 'Albert Einstein reportedly called compound interest the eighth wonder of the world. Here is how exponential growth turns modest monthly savings into millions.',
    category: 'Finance',
    categorySlug: 'financial-calculators',
    readTime: '7 min read',
    date: 'August 05, 2026',
    author: {
      name: 'Julian Vance, CFA',
      role: 'Senior Financial Modeler',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    featuredImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80',
    relatedCalculators: ['compound-interest-calculator', 'investment-calculator', 'retirement-calculator'],
    tags: ['Compound Interest', 'Investing', 'Wealth', 'Retirement'],
    content: `
### Simple Interest vs. Compound Interest

* **Simple Interest** is earned only on the initial principal balance. If you invest $1,000 at 10% simple interest, you earn $100 every year indefinitely.
* **Compound Interest** earns "interest on interest." At the end of Year 1, your balance is $1,100. In Year 2, you earn 10% on $1,100 ($110), bringing your balance to $1,210. Over decades, this exponential curve hockey-sticks.

### The Compound Interest Formula

$$\\text{A} = \\text{P} \\left(1 + \\frac{r}{n}\\right)^{nt}$$

With monthly recurring contributions:

$$\\text{A} = \\text{P}\\left(1 + \\frac{r}{n}\\right)^{nt} + \\text{PMT} \\times \\frac{\\left(1 + \\frac{r}{n}\\right)^{nt} - 1}{\\frac{r}{n}}$$

### The Rule of 72

To quickly approximate how many years it will take an investment to double at a given annual interest rate, divide 72 by the rate:
* At 6% return: $72 / 6 = 12$ years to double.
* At 8% return: $72 / 8 = 9$ years to double.
* At 10% return: $72 / 10 = 7.2$ years to double.
    `,
  },
  {
    id: 'retirement-planning-guide',
    slug: 'retirement-planning-guide',
    title: 'Retirement Planning 101: Safe Withdrawal Rates & The 4% Rule',
    excerpt: 'How much money do you really need to retire comfortably? A deep dive into the Trinity Study, sequence of returns risk, and FIRE milestones.',
    category: 'Finance',
    categorySlug: 'financial-calculators',
    readTime: '8 min read',
    date: 'July 28, 2026',
    author: {
      name: 'Julian Vance, CFA',
      role: 'Senior Financial Modeler',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    featuredImage: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&auto=format&fit=crop&q=80',
    relatedCalculators: ['retirement-calculator', 'savings-calculator', 'inflation-calculator'],
    tags: ['Retirement', 'FIRE', '401k', 'Financial Independence'],
    content: `
### Determining Your "FIRE" Number

To calculate how much money you need invested before you can retire, standard financial planning utilizes the **25x Rule**:

$$\\text{Target Nest Egg} = \\text{Annual Desired Spending} \\times 25$$

For instance, if you plan to spend $60,000 annually in retirement, you need a portfolio of:
$$\\$60,000 \\times 25 = \\$1,500,000$$

### The 4% Rule (Trinity Study)

The famous 1998 Trinity Study established that a retiree with a 50/50 or 75/25 stock-to-bond portfolio could withdraw 4% in year one, adjust for inflation every subsequent year, and have a >95% probability of not running out of money over a 30-year retirement horizon.
    `,
  },
  {
    id: 'unit-conversion-basics',
    slug: 'unit-conversion-basics',
    title: 'Unit Conversion Basics: Everyday Formulas for Length, Weight & Temperature',
    excerpt: 'A handy guide for travelers, culinary enthusiasts, and engineers to quickly translate between metric and US customary units.',
    category: 'Conversion',
    categorySlug: 'conversion-calculators',
    readTime: '4 min read',
    date: 'July 22, 2026',
    author: {
      name: 'Maya Lin, M.Sc.',
      role: 'Educational Content Specialist',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    },
    featuredImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
    relatedCalculators: ['length-converter', 'weight-converter', 'temperature-converter'],
    tags: ['Conversions', 'Metric', 'Imperial', 'Units'],
    content: `
### The Universal Metric System Advantage

The metric system (SI) is based on decimal powers of 10 with standardized prefixes:
* **Kilo (k):** $10^3$ (1,000)
* **Centi (c):** $10^{-2}$ (0.01)
* **Milli (m):** $10^{-3}$ (0.001)
* **Micro (μ):** $10^{-6}$ (0.000001)

### Quick Mental Math Conversions

1. **Miles to Kilometers:** Multiply miles by 1.6 (e.g., $60\\text{ mph} \\approx 96.5\\text{ km/h}$).
2. **Kilograms to Pounds:** Multiply kg by 2.2 (e.g., $70\\text{ kg} \\approx 154\\text{ lbs}$).
3. **Celsius to Fahrenheit:** Double the °C value, subtract 10%, and add 32.
   * Example: $20^\\circ\\text{C} \\rightarrow (20 \\times 2 = 40) - 4 + 32 = 68^\\circ\\text{F}$.
    `,
  },
  {
    id: 'debt-snowball-vs-avalanche',
    slug: 'debt-snowball-vs-avalanche',
    title: 'Debt Snowball vs. Debt Avalanche: Which Payoff Strategy Saves You More?',
    excerpt: 'Compare psychological momentum versus mathematical efficiency when eliminating credit cards, student loans, and personal loans.',
    category: 'Finance',
    categorySlug: 'financial-calculators',
    readTime: '6 min read',
    date: 'July 15, 2026',
    author: {
      name: 'Julian Vance, CFA',
      role: 'Senior Financial Modeler',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    featuredImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=80',
    relatedCalculators: ['debt-payoff-calculator', 'credit-card-calculator', 'loan-calculator'],
    tags: ['Debt Free', 'Credit Cards', 'Financial Freedom', 'Budgeting'],
    content: `
### The Two Golden Strategies for Becoming Debt-Free

1. **Debt Avalanche (Mathematical Optimization):**
   * Make minimum payments on all accounts.
   * Direct all extra cash toward the balance with the **highest interest rate (APR)**.
   * *Benefit:* Saves the maximum amount of money in total interest charges and shortens mathematical payoff time.

2. **Debt Snowball (Behavioral Psychology):**
   * Make minimum payments on all accounts.
   * Direct all extra cash toward the balance with the **smallest outstanding dollar amount**, regardless of interest rate.
   * *Benefit:* Delivers quick emotional wins as accounts hit $0 balance, building momentum and consistency.
    `,
  },
];
