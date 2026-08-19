import React, { useState } from 'react';
import { BookOpen, Clock, Calendar, ArrowRight, ChevronRight, User, Sparkles, Share2 } from 'lucide-react';
import { AdBanner } from '../layout/AdBanner';

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  content: string[];
  calculatorSlug?: string;
  calculatorName?: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'how-mortgage-amortization-works',
    title: 'The Math Behind Your Mortgage: Understanding Amortization Schedules',
    excerpt: 'Discover why the bulk of your initial monthly payments go toward interest rather than equity, and how small bi-weekly or principal prepayments save tens of thousands.',
    category: 'Finance',
    readTime: '6 min read',
    date: 'March 2025',
    author: 'Financial Analytics Team',
    calculatorSlug: 'financial-calculators/mortgage-calculator',
    calculatorName: 'Mortgage Calculator',
    content: [
      'When you sign for a fixed-rate 30-year home mortgage, your total monthly payment (Principal + Interest) stays constant, but the underlying distribution shifts drastically over time. This financial process is known as amortization.',
      'In the first 5 to 7 years of a standard mortgage, up to 70-80% of every dollar you pay is absorbed by interest expense. The lender calculates monthly interest based on your remaining unpaid loan balance.',
      'By making an extra $100 or $200 monthly principal contribution from day one, you bypass interest compounding on that portion for the remaining life of the mortgage, effectively trimming 4 to 6 years off your total payoff timeline.',
      'Use our interactive Mortgage Calculator with Amortization Schedules to see exact year-by-year principal equity build-up curves.'
    ],
  },
  {
    id: '2',
    slug: 'the-power-of-compound-interest',
    title: 'Albert Einstein’s "Eighth Wonder": Visualizing Compound Growth',
    excerpt: 'Learn the exponential mathematics of compounding interest, the Rule of 72, and how annual frequency multipliers dramatically accelerate retirement wealth.',
    category: 'Finance',
    readTime: '5 min read',
    date: 'March 2025',
    author: 'Wealth Strategy Group',
    calculatorSlug: 'financial-calculators/compound-interest-calculator',
    calculatorName: 'Compound Interest Calculator',
    content: [
      'Compound interest is interest calculated on the initial principal, which also includes all of the accumulated interest from previous periods on a deposit or loan.',
      'The standard mathematical formula is A = P(1 + r/n)^(nt), where P is principal, r is annual interest rate, n is the compounding frequency per year, and t is the time in years.',
      'The Rule of 72 provides a quick mental estimation: divide 72 by your expected annual rate of return to determine how many years it will take to double your initial capital. At an 8% return, money doubles approximately every 9 years.',
      'Experiment with our Compound Interest Simulator to test varying monthly deposit amounts and compounding intervals.'
    ],
  },
  {
    id: '3',
    slug: 'understanding-bmi-and-body-fat-percentage',
    title: 'Beyond BMI: Why Body Composition & TDEE Matter for Health',
    excerpt: 'Why BMI is a population screening metric rather than an individual diagnostic, and how combining it with Body Fat %, BMR, and TDEE gives the complete wellness picture.',
    category: 'Health',
    readTime: '7 min read',
    date: 'March 2025',
    author: 'Biometrics Research Group',
    calculatorSlug: 'health-calculators/bmi-calculator',
    calculatorName: 'BMI & Body Fat Calculator',
    content: [
      'Body Mass Index (BMI) was created in the 1830s by Belgian polymath Adolphe Quetelet. It measures body mass relative to the square of height (kg/m²).',
      'While BMI serves as a fast, accessible public health screening tool, it does not distinguish between lean skeletal muscle mass, bone density, and visceral fat. Athletes with high muscle mass often score in the "overweight" range despite having low body fat percentages.',
      'To build a sustainable nutritional and fitness plan, calculate your Basal Metabolic Rate (BMR) using the Mifflin-St Jeor formula, then multiply by your physical activity factor to determine Total Daily Energy Expenditure (TDEE).',
      'Check both your BMI and personalized Calorie/TDEE targets with our comprehensive health calculation suite.'
    ],
  },
  {
    id: '4',
    slug: 'metric-vs-imperial-guide',
    title: 'Metric vs Imperial: The Global Standardization of Measurement',
    excerpt: 'A history of SI decimal units versus traditional imperial units, with handy mental conversion shortcuts for travel, cooking, and engineering.',
    category: 'Conversion',
    readTime: '4 min read',
    date: 'February 2025',
    author: 'Engineering Standards Lab',
    calculatorSlug: 'conversion-calculators/length-converter',
    calculatorName: 'Unit Conversion Suite',
    content: [
      'The International System of Units (SI Metric) is based on base-10 multiples, making scale transitions effortless (1 km = 1,000 m = 100,000 cm).',
      'In contrast, the US Customary and British Imperial systems originated from historical trade definitions: 1 mile = 5,280 feet = 1,760 yards, and 1 pound = 16 ounces.',
      'Quick mental conversions: 1 kilogram is roughly 2.2 pounds; 1 mile is approximately 1.6 kilometers; 100 kilometers per hour is roughly 62 miles per hour.',
      'Utilize our live dual-direction converters for instant precision across length, temperature, speed, volume, and data sizes.'
    ],
  },
];

interface BlogPageProps {
  currentPath: string;
  adFreeMode: boolean;
  onNavigate: (path: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ currentPath, adFreeMode, onNavigate }) => {
  const [selectedPostSlug, setSelectedPostSlug] = useState<string | null>(null);

  // If path is `/blog/some-slug`, determine the post
  const activePost = selectedPostSlug
    ? BLOG_POSTS.find((p) => p.slug === selectedPostSlug)
    : null;

  if (activePost) {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
            <button onClick={() => onNavigate('/')} className="hover:text-slate-900 dark:hover:text-white">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <button onClick={() => setSelectedPostSlug(null)} className="hover:text-slate-900 dark:hover:text-white">
              Blog
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-slate-900 dark:text-white truncate">
              {activePost.title}
            </span>
          </nav>

          <article className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-xs space-y-6">
            <div className="flex items-center gap-3 text-xs">
              <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold rounded-md">
                {activePost.category}
              </span>
              <span className="text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {activePost.readTime}
              </span>
              <span className="text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {activePost.date}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              {activePost.title}
            </h1>

            <div className="flex items-center gap-3 py-3 border-y border-slate-100 dark:border-slate-800 text-xs text-slate-500">
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300">
                <User className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">{activePost.author}</div>
                <div>Verified Calculation & Mathematical Standards</div>
              </div>
            </div>

            <div className="space-y-4 text-slate-700 dark:text-slate-300 text-base leading-relaxed pt-2">
              {activePost.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* In-article CTA to relevant calculator */}
            {activePost.calculatorSlug && (
              <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/30 border border-emerald-500/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Interactive Companion Tool
                  </div>
                  <div className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                    Try the {activePost.calculatorName}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Apply these formulas in real-time with your custom numbers.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate(`/${activePost.calculatorSlug}`)}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shrink-0 flex items-center gap-1.5 shadow-md"
                >
                  Open Tool <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </article>

          <div className="mt-8 text-center">
            <button
              onClick={() => setSelectedPostSlug(null)}
              className="px-5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-50"
            >
              ← Back to All Articles
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5" /> Educational Knowledge Base
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Calculation Guides & Mathematical Insights
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
            Master the mathematical equations, financial models, and scientific algorithms that power your daily calculations.
          </p>
        </div>

        <AdBanner position="top" adFreeMode={adFreeMode} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPostSlug(post.slug)}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs hover:shadow-lg hover:border-emerald-500/40 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                  {post.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
